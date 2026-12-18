import { expect, test } from "@playwright/test";

const LEG_NAMES = ["front-left", "front-right", "hind-left", "hind-right"];

async function loadCat(page) {
  await page.goto("/v3?e2e=1#home", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => {
    const state = window.__V3_TEST__?.snapshot();
    return state?.catRig?.facing != null &&
      typeof state.catRig.animation?.walkTime === "number" &&
      Object.values(state.catRig.legs).length === 4 &&
      Object.values(state.catRig.legs).every(Boolean);
  }, undefined, { timeout: 20_000 });
  await expect(page.locator(".v3-loading-screen")).toHaveCount(0, { timeout: 15_000 });
}

async function pose(page) {
  return page.evaluate(() => window.__V3_TEST__.snapshot());
}

function distance(a, b) {
  return Math.hypot(
    a.rotationX - b.rotationX,
    a.rotationY - b.rotationY,
    a.rotationZ - b.rotationZ,
    a.positionX - b.positionX,
    a.positionY - b.positionY,
    a.positionZ - b.positionZ,
  );
}

test("the cat holds a planted idle, animates every leg with its native walk, and settles again", async ({ page }) => {
  await loadCat(page);
  const idleA = await pose(page);
  await page.waitForTimeout(250);
  const idleB = await pose(page);

  expect(idleB.moving).toBe(false);
  expect(idleB.catRig.animation.state).toBe("standing");
  expect(idleB.catRig.animation.walkWeight).toBeLessThan(0.01);
  for (const leg of LEG_NAMES) {
    expect(distance(idleA.catRig.legs[leg], idleB.catRig.legs[leg])).toBeLessThan(0.001);
  }

  await page.keyboard.down("d");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().catRig.animation.walkWeight > 0.95);
  const walkingPoses = [];
  for (let index = 0; index < 16; index += 1) {
    walkingPoses.push(await pose(page));
    await page.waitForTimeout(45);
  }
  await page.keyboard.up("d");

  expect(walkingPoses.every((sample) => sample.catRig.animation.state === "walking")).toBe(true);
  expect(walkingPoses[0].catRig.animation.duration).toBeGreaterThan(0.5);
  const clipTimes = walkingPoses.map((sample) => sample.catRig.animation.walkTime);
  expect(Math.max(...clipTimes) - Math.min(...clipTimes)).toBeGreaterThan(0.2);
  for (const leg of LEG_NAMES) {
    const spread = Math.max(...walkingPoses.map((sample) => distance(
      sample.catRig.legs[leg], walkingPoses[0].catRig.legs[leg],
    )));
    expect(spread, `${leg} must take part in the authored walk cycle`).toBeGreaterThan(0.05);
  }

  await page.waitForFunction(() => {
    const state = window.__V3_TEST__.snapshot();
    return !state.moving && state.catRig.animation.walkWeight === 0;
  });
  const stoppedA = await pose(page);
  await page.waitForTimeout(250);
  const stoppedB = await pose(page);
  for (const leg of LEG_NAMES) {
    expect(distance(stoppedA.catRig.legs[leg], stoppedB.catRig.legs[leg])).toBeLessThan(0.003);
    expect(distance(stoppedB.catRig.legs[leg], idleA.catRig.legs[leg])).toBeLessThan(0.003);
  }
});

test("turning interpolates the cat's rotation with positive scale and a stable screen anchor", async ({ page }) => {
  await loadCat(page);
  const initial = await pose(page);
  await page.keyboard.down("d");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().velocity >= 5);
  expect((await pose(page)).catRig.facing).toBe(1);
  await page.keyboard.up("d");
  await page.keyboard.down("a");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().catRig.facing === -1);
  const frames = await page.evaluate(async () => {
    const samples = [];
    for (let index = 0; index < 18; index += 1) {
      await new Promise((resolve) => requestAnimationFrame(resolve));
      samples.push(window.__V3_TEST__.snapshot().catRig);
    }
    return samples;
  });
  await page.keyboard.up("a");
  expect(frames.every((sample) => sample.scaleX > 0 && sample.facing === -1)).toBe(true);
  const angles = frames.map((sample) => sample.rotationY);
  expect(Math.max(...angles) - Math.min(...angles)).toBeGreaterThan(0.05);
  for (let index = 1; index < angles.length; index += 1) {
    expect(Math.abs(angles[index] - angles[index - 1])).toBeLessThan(0.8);
  }
  await page.waitForTimeout(900);
  const settled = await pose(page);
  expect(settled.catRig.facing).toBe(-1);
  expect(Math.abs(settled.catScreenX - initial.catScreenX)).toBeLessThan(35);
  expect(Math.abs(settled.catScreenY - initial.catScreenY)).toBeLessThan(3);
});

test("reduced motion keeps the gait still while keyboard travel remains available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await loadCat(page);
  const idle = await pose(page);
  await page.keyboard.down("d");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().playerX > 0.2);
  await page.waitForTimeout(220);
  const walking = await pose(page);
  await page.keyboard.up("d");

  expect(walking.playerX).toBeGreaterThan(idle.playerX + 0.2);
  expect(walking.catRig.animation.walkWeight).toBe(0);
  expect(walking.catRig.animation.walkTime).toBe(idle.catRig.animation.walkTime);
  for (const leg of LEG_NAMES) {
    expect(distance(idle.catRig.legs[leg], walking.catRig.legs[leg])).toBeLessThan(0.001);
  }
});

test("a missing cat model exposes the readable portfolio fallback", async ({ page }) => {
  await page.route("**/toon-cat.glb*", (route) => route.abort("failed"));
  await page.goto("/v3?e2e=1#home", { waitUntil: "domcontentloaded" });
  const fallback = page.locator(".v3-fallback");
  await expect(fallback).toBeVisible({ timeout: 20_000 });
  for (const name of ["Home", "Awards", "Projects", "Experience"]) {
    await expect(fallback.getByRole("heading", { name, exact: true })).toBeAttached();
  }
  await expect(page.locator(".v3-loading-screen")).toHaveCount(0);
});

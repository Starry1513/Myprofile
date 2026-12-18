import { expect, test } from "@playwright/test";

test.setTimeout(45_000);

async function loadGallery(page, section = "home") {
  await page.goto(`/v3?e2e=1#${section}`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction((expected) => {
    const state = window.__V3_TEST__?.snapshot();
    return state?.activeSection === expected && state.catRig?.facing != null;
  }, section, { timeout: 25_000 });
  await expect(page.locator(".v3-loading-screen")).toHaveCount(0, { timeout: 25_000 });
}

async function approachLightSwitch(page) {
  const startX = await page.evaluate(() => window.__V3_TEST__.snapshot().playerX);
  const targetX = 24 + 288 * Math.round(startX / 288);
  await page.keyboard.down("d");
  try {
    await page.waitForFunction((target) => window.__V3_TEST__.snapshot().playerX >= target - 1, targetX, { timeout: 20_000 });
  } finally {
    await page.keyboard.up("d");
  }
  await page.waitForFunction(() => Math.abs(window.__V3_TEST__.snapshot().velocity) < 0.05);
  await expect(page.getByRole("button", { name: "Flip gallery light switch", exact: true })).toBeVisible();
  const x = await page.evaluate(() => window.__V3_TEST__.snapshot().playerX);
  expect(x).toBeGreaterThanOrEqual(targetX - 3);
  expect(x).toBeLessThan(targetX + 3);
}

test("physical lighting interaction persists across every section and returns to day", async ({ page }) => {
  test.setTimeout(75_000);
  await loadGallery(page);
  const shell = page.locator(".v3-portfolio");
  await expect(shell).toHaveAttribute("data-phase", "day");
  await approachLightSwitch(page);
  await page.keyboard.press("e");
  await expect(shell).toHaveAttribute("data-phase", "night");
  await expect(page.getByRole("button", { name: "Toggle gallery lighting" })).toHaveAttribute("aria-pressed", "true");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().clearColor === "#3d3d3d");

  for (const section of ["awards", "projects", "experience", "home"]) {
    await page.getByRole("navigation", { name: "Portfolio sections" }).getByRole("button", { name: new RegExp(`^${section}$`, "i") }).click();
    await page.waitForFunction((expected) => {
      const state = window.__V3_TEST__.snapshot();
      return state.activeSection === expected && state.autopilot === null;
    }, section, { timeout: 25_000 });
    await expect(shell).toHaveAttribute("data-phase", "night");
    expect(await page.evaluate(() => window.__V3_TEST__.snapshot().phase)).toBe("night");
  }
  await approachLightSwitch(page);
  await page.getByRole("button", { name: "Flip gallery light switch", exact: true }).click();
  await expect(shell).toHaveAttribute("data-phase", "day");
});

test("the nearest award alone exposes E interaction and opens its real details", async ({ page }) => {
  await loadGallery(page, "awards");
  const prompt = page.locator(".v3-proximity button");
  await expect(prompt).toHaveCount(1);
  await expect(prompt).toHaveAccessibleName("Open ByteDance & Milian AI Pioneer Future Talent Competition details");
  await page.keyboard.press("e");
  const dialog = page.getByRole("dialog", { name: "ByteDance & Milian AI Pioneer Future Talent Competition", exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("real-time backend pipeline");
  await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await expect(page.locator(".v3-scene-layer")).toHaveAttribute("inert", "");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(prompt).toHaveCount(1);
});

test("local project media loads, changes slides, and opens an accessible native lightbox", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await loadGallery(page, "projects");
  const exhibit = page.locator(".v3-world-project-media").getByRole("figure", { name: "Uslike previews" });
  await expect(exhibit).toBeVisible();
  const firstImage = exhibit.locator(".is-current img");
  await expect(firstImage).toHaveAttribute("src", /uslike-conversation\.webp/);
  await expect.poll(() => firstImage.evaluate((img) => img.complete && img.naturalWidth)).toBe(1440);
  await exhibit.getByRole("button", { name: "Next preview" }).click();
  await expect(exhibit.locator(".is-current img")).toHaveAttribute("src", /uslike-landing\.webp/);
  await expect(exhibit.getByRole("button", { name: "Show preview 2 of 2" })).toHaveAttribute("aria-pressed", "true");
  await expect(exhibit.getByRole("button", { name: /automatic slideshow/ })).toHaveCount(0);

  const opener = page.getByRole("button", { name: /Explore project/ }).first();
  await opener.click();
  const projectDialog = page.locator(".v3-modal");
  await expect(projectDialog).toBeVisible();
  const expand = projectDialog.getByRole("button", { name: "View Uslike preview full size" });
  await expand.click();
  const lightbox = page.locator("dialog.v3-media-lightbox");
  await expect(lightbox).toBeVisible();
  expect(await lightbox.evaluate((dialog) => dialog instanceof HTMLDialogElement && dialog.matches(":modal"))).toBe(true);
  await expect(lightbox.getByRole("button", { name: "Close full-size preview" })).toBeFocused();
  await expect.poll(() => lightbox.locator("img").evaluate((img) => img.complete && img.naturalWidth)).toBe(1440);
  await page.keyboard.press("Escape");
  await expect(lightbox).toHaveCount(0);
  await expect(projectDialog).toBeVisible();
  await expect(expand).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(projectDialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("the semantic heading complements a framed 3D hero on desktop and mobile without shader errors", async ({ page }, testInfo) => {
  const failures = [];
  page.on("pageerror", (error) => failures.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && /shader|WebGL|THREE|program|GL_INVALID/i.test(message.text())) failures.push(message.text());
  });
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await loadGallery(page);
    await expect(page.getByRole("heading", { name: "Zhuolin Li", level: 1 })).toHaveClass(/v3-sr-only/);
    await expect(page.locator(".v3-world-hero-greeting")).toContainText("Hi, I'm");
    await expect(page.locator(".v3-world-hero-copy")).toContainText("Suzuran555");
    const framing = await page.locator(".v3-world-hero-copy").boundingBox();
    expect(framing.x).toBeGreaterThanOrEqual(-1);
    expect(framing.x + framing.width).toBeLessThanOrEqual(viewport.width + 1);
    expect(framing.y + framing.height).toBeLessThan(viewport.height - 70);
    const png = await page.screenshot({ path: testInfo.outputPath(`home-${viewport.width}.png`) });
    expect(png.readUInt32BE(16)).toBe(viewport.width);
    expect(png.readUInt32BE(20)).toBe(viewport.height);
  }
  expect(failures).toEqual([]);
});

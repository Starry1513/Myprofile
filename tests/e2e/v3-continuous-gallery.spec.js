import { expect, test } from "@playwright/test";

test.setTimeout(45_000);

const SECTION_ORDER = ["home", "awards", "projects", "experience"];
const SECTION_LABELS = {
  home: "Home",
  awards: "Awards",
  projects: "Projects",
  experience: "Experience",
};
const SECTION_ANCHOR_BY_ID = {
  home: 0,
  awards: 42,
  projects: 72,
  experience: 144,
};
const SECTION_ANCHORS = Object.values(SECTION_ANCHOR_BY_ID);

async function snapshot(page) {
  return page.evaluate(() => window.__V3_TEST__.snapshot());
}

async function loadGallery(page, section = "home") {
  await page.goto(`/v3?e2e=1#${section}`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    (expectedSection) => (
      typeof window.__V3_TEST__?.snapshot === "function" &&
      window.__V3_TEST__.snapshot().activeSection === expectedSection
    ),
    section,
    { timeout: 25_000 },
  );
  await expect(page.locator(".v3-loading-screen")).toHaveCount(0, { timeout: 25_000 });
  await page.waitForTimeout(80);
}

async function assertCircularFooter(page, activeSection) {
  const activeIndex = SECTION_ORDER.indexOf(activeSection);
  const expectedLabels = [
    SECTION_ORDER[(activeIndex - 1 + SECTION_ORDER.length) % SECTION_ORDER.length],
    activeSection,
    SECTION_ORDER[(activeIndex + 1) % SECTION_ORDER.length],
  ].map((id) => SECTION_LABELS[id]);
  const buttons = page.locator(".v3-footer-nav button");

  await expect(buttons).toHaveCount(3);
  await expect(buttons).toHaveText(expectedLabels);
  await expect(buttons.nth(1)).toHaveAttribute("aria-current", "page");
  await expect(buttons.nth(0)).not.toHaveAttribute("aria-current", "page");
  await expect(buttons.nth(2)).not.toHaveAttribute("aria-current", "page");

  const alignment = await page.locator(".v3-footer-nav").evaluate((nav) => {
    const active = nav.querySelector('[aria-current="page"]');
    const rect = active.getBoundingClientRect();
    return {
      activeCenter: rect.left + rect.width / 2,
      viewportCenter: window.innerWidth / 2,
    };
  });
  expect(Math.abs(alignment.activeCenter - alignment.viewportCenter)).toBeLessThan(2);
}

for (const section of SECTION_ORDER) {
  test(`direct #${section} load selects its continuous-world anchor and footer`, async ({ page }) => {
    await loadGallery(page, section);

    await expect(page).toHaveURL(new RegExp(`#${section}$`));
    await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-active-section", section);
    await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-phase", "day");
    const state = await snapshot(page);
    expect(state.activeSection).toBe(section);
    expect(state.playerX).toBeCloseTo(SECTION_ANCHOR_BY_ID[section], 1);
    expect(state.phase).toBe("day");
    expect(state.catColor).toMatch(/^#[0-9a-f]{6}$/i);
    expect(Math.abs(state.cameraYaw)).toBeLessThan(0.0001);
    await assertCircularFooter(page, section);
  });
}

test("wheel input travels continuously, then coasts instead of snapping to a section", async ({ page }) => {
  await loadGallery(page);
  const start = await snapshot(page);

  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 240);
  await page.waitForFunction(
    (startX) => window.__V3_TEST__.snapshot().playerX > startX + 0.15,
    start.playerX,
  );
  const duringImpulse = await snapshot(page);
  await page.waitForTimeout(140);
  const duringInertia = await snapshot(page);

  expect(duringImpulse.moving).toBe(true);
  expect(duringInertia.playerX).toBeGreaterThan(duringImpulse.playerX + 0.05);
  expect(Math.abs(duringInertia.velocity)).toBeLessThan(Math.abs(duringImpulse.velocity));

  await page.waitForTimeout(700);
  const settled = await snapshot(page);
  const nearestAnchorDistance = Math.min(
    ...SECTION_ANCHORS.map((anchor) => Math.abs(settled.playerX - anchor)),
  );
  expect(nearestAnchorDistance).toBeGreaterThan(0.25);
  expect(settled.activeSection).toBe("home");
  await assertCircularFooter(page, "home");
});

test("holding D starts at walking speed, accelerates, and resets after release", async ({ page }) => {
  await loadGallery(page);
  const start = await snapshot(page);

  await page.keyboard.down("d");
  await page.waitForFunction(
    (startX) => window.__V3_TEST__.snapshot().playerX > startX + 0.2,
    start.playerX,
  );
  const firstStep = await snapshot(page);
  await page.waitForFunction(
    (firstVelocity) => window.__V3_TEST__.snapshot().velocity > firstVelocity + 2.5,
    firstStep.velocity,
  );
  const secondStep = await snapshot(page);
  await page.keyboard.up("d");

  expect(firstStep.playerX).toBeGreaterThan(start.playerX);
  expect(firstStep.velocity).toBeGreaterThanOrEqual(5);
  expect(secondStep.playerX).toBeGreaterThan(firstStep.playerX + 0.15);
  expect(secondStep.velocity).toBeGreaterThan(firstStep.velocity + 2.5);
  expect(secondStep.velocity).toBeLessThanOrEqual(22.05);

  await page.waitForTimeout(120);
  const stopped = await snapshot(page);
  expect(Math.abs(stopped.velocity)).toBeLessThan(0.05);
  // One capped render frame (up to 22 units/s × 50ms) may land after keyup in SwiftShader.
  expect(Math.abs(stopped.playerX - secondStep.playerX)).toBeLessThanOrEqual(1.1);

  await page.keyboard.down("ArrowRight");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().velocity >= 5);
  const restarted = await snapshot(page);
  await page.keyboard.up("ArrowRight");
  expect(restarted.velocity).toBeGreaterThanOrEqual(5);
  expect(restarted.velocity).toBeLessThan(6.5);
});

test("in-world details, contact, award, and project controls use opaque reference-style fills", async ({ page }) => {
  const assertOpaqueControls = async (section, selector) => {
    await loadGallery(page, section);
    const controls = page.locator(selector).filter({ visible: true });
    await expect(controls.first()).toBeVisible();

    const styles = await controls.evaluateAll((elements) => elements.map((element) => {
      const style = getComputedStyle(element);
      return {
        backgroundColor: style.backgroundColor,
        backgroundImage: style.backgroundImage,
        borderTopWidth: style.borderTopWidth,
        color: style.color,
      };
    }));

    expect(styles.length).toBeGreaterThan(0);
    for (const style of styles) {
      expect(style.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
      expect(style.backgroundImage).toBe("none");
      expect(style.color).not.toBe(style.backgroundColor);
      expect(Number.parseFloat(style.borderTopWidth)).toBeGreaterThanOrEqual(1);
    }
  };

  await assertOpaqueControls("home", ".v3-world-contact a");
  await assertOpaqueControls("awards", ".v3-proximity button");
  await assertOpaqueControls("projects", ".v3-world-project-actions a, .v3-world-project-actions button");
  await assertOpaqueControls("experience", ".v3-world-experience button");

  await loadGallery(page, "awards");
  const awardSize = await page.locator(".v3-proximity button").filter({ visible: true }).first().evaluate((button) => {
    const rect = button.getBoundingClientRect();
    return { width: rect.width, height: rect.height };
  });
  expect(awardSize.width).toBeGreaterThan(130);
  expect(awardSize.height).toBeGreaterThan(72);
});

test("touch drag moves incrementally and release keeps fling momentum", async ({ page }) => {
  await loadGallery(page);
  const client = await page.context().newCDPSession(page);
  const start = await snapshot(page);

  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ id: 1, x: 760, y: 440, radiusX: 1, radiusY: 1, force: 1 }],
  });
  await client.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ id: 1, x: 690, y: 440, radiusX: 1, radiusY: 1, force: 1 }],
  });
  await page.waitForFunction(
    (startX) => window.__V3_TEST__.snapshot().playerX > startX + 0.1,
    start.playerX,
  );
  const dragging = await snapshot(page);
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(120);
  const coasting = await snapshot(page);

  expect(dragging.moving).toBe(true);
  expect(coasting.playerX).toBeGreaterThan(dragging.playerX);
});

test("two-finger gestures remain reserved for browser pinch zoom", async ({ page }) => {
  await loadGallery(page);
  const client = await page.context().newCDPSession(page);
  const start = await snapshot(page);

  await expect(page.locator(".v3-portfolio")).toHaveCSS("touch-action", "pinch-zoom");
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [
      { id: 7, x: 620, y: 430, radiusX: 1, radiusY: 1, force: 1 },
      { id: 8, x: 820, y: 430, radiusX: 1, radiusY: 1, force: 1 },
    ],
  });
  await client.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [
      { id: 7, x: 560, y: 430, radiusX: 1, radiusY: 1, force: 1 },
      { id: 8, x: 880, y: 430, radiusX: 1, radiusY: 1, force: 1 },
    ],
  });
  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(120);

  expect(Math.abs((await snapshot(page)).playerX - start.playerX)).toBeLessThan(0.05);
});

test("holding the left touch edge walks continuously and release stops", async ({ page }) => {
  await loadGallery(page);
  const client = await page.context().newCDPSession(page);
  const start = await snapshot(page);

  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ id: 2, x: 10, y: 440, radiusX: 1, radiusY: 1, force: 1 }],
  });
  await page.waitForFunction(
    (startX) => window.__V3_TEST__.snapshot().playerX < startX - 0.2,
    start.playerX,
  );
  const walking = await snapshot(page);
  expect(walking.velocity).toBeLessThan(-4.8);

  await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForFunction(() => Math.abs(window.__V3_TEST__.snapshot().velocity) < 0.05);
  expect(Math.abs((await snapshot(page)).velocity)).toBeLessThan(0.05);
});

test("footer navigation starts directional autopilot before changing section and hash", async ({ page }) => {
  await loadGallery(page);
  const awardsButton = page.locator(".v3-footer-nav button", { hasText: "Awards" });

  await awardsButton.focus();
  await awardsButton.click();
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().autopilot !== null);
  const travelling = await snapshot(page);
  expect(travelling.autopilot.direction).toBe(1);
  expect(travelling.autopilot.targetX).toBe(42);
  expect(travelling.playerX).toBeGreaterThan(0);

  await page.waitForFunction(() => (
    window.__V3_TEST__.snapshot().activeSection === "awards" &&
    window.location.hash === "#awards"
  ), undefined, { timeout: 20_000 });
  await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-phase", "day");
  await expect(page.locator(".v3-footer-nav button", { hasText: "Awards" })).toBeFocused();
  await assertCircularFooter(page, "awards");
});

test("manual input cancels the target while reference-style residual velocity coasts", async ({ page }) => {
  await loadGallery(page);
  await page.locator(".v3-footer-nav button", { hasText: "Awards" }).click();
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().autopilot !== null);
  const automatic = await snapshot(page);

  await page.keyboard.down("a");
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().autopilot === null);
  const manual = await snapshot(page);
  await page.keyboard.up("a");

  expect(manual.autopilot).toBeNull();
  expect(manual.velocity).toBeLessThan(automatic.velocity);
  expect(manual.activeSection).toBe("home");
});

test("the fixed gallery shell never creates horizontal DOM overflow", async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await loadGallery(page);

    const measurements = await page.evaluate(() => ({
      documentClientWidth: document.documentElement.clientWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
      documentClientHeight: document.documentElement.clientHeight,
      bodyClientWidth: document.body.clientWidth,
      bodyScrollWidth: document.body.scrollWidth,
      shell: document.querySelector(".v3-portfolio").getBoundingClientRect().toJSON(),
    }));

    expect(measurements.documentScrollWidth).toBeLessThanOrEqual(measurements.documentClientWidth + 1);
    expect(measurements.bodyScrollWidth).toBeLessThanOrEqual(measurements.bodyClientWidth + 1);
    expect(measurements.shell.width).toBeLessThanOrEqual(viewport.width + 1);
    expect(Math.abs(measurements.shell.height - measurements.documentClientHeight)).toBeLessThanOrEqual(1);
  }
});

test("path deep links canonicalize to the same continuous-world anchor", async ({ page }) => {
  await page.goto("/v3/experience?e2e=1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__V3_TEST__?.snapshot().activeSection === "experience");
  await expect(page).toHaveURL(/\/v3\?e2e=1#experience$/);
  expect((await snapshot(page)).playerX).toBeCloseTo(SECTION_ANCHOR_BY_ID.experience, 1);
});

test("project exhibits retain DOM-accessible details and Escape closes the dialog", async ({ page }) => {
  await loadGallery(page, "projects");
  const opener = page.getByRole("button", { name: /Explore project/ }).first();
  await opener.click();

  const dialog = page.getByRole("dialog", { name: "Uslike" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /View landing page/i })).toHaveAttribute(
    "href",
    "https://uslike-landing-public.vercel.app/",
  );
  await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await expect(page.locator(".v3-scene-layer")).toHaveAttribute("inert", "");

  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: /View source/i })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close dialog" })).toBeFocused();

  const dialogIsTopmost = await page.evaluate(() => {
    const dialogElement = document.querySelector(".v3-modal");
    const rect = dialogElement.getBoundingClientRect();
    return document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)?.closest(".v3-modal") === dialogElement;
  });
  expect(dialogIsTopmost).toBe(true);

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
});

test("mobile Home keeps the centered hero fully inside the viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await loadGallery(page, "home");

  const bounds = await page.locator(".v3-world-hero-copy").evaluate((hero) => {
    const rect = hero.getBoundingClientRect();
    return {
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
      width: rect.width,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    };
  });

  expect(bounds.width).toBeGreaterThan(80);
  expect(bounds.left).toBeGreaterThanOrEqual(-1);
  expect(bounds.right).toBeLessThanOrEqual(bounds.viewportWidth + 1);
  expect(bounds.top).toBeGreaterThanOrEqual(7);
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.viewportHeight - 70);
});

test("off-screen exhibits leave the mobile keyboard order", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await loadGallery(page, "home");
  await page.waitForFunction(() => (
    [...document.querySelectorAll(".v3-world-html")]
      .filter((element) => element.getBoundingClientRect().right < 0 || element.getBoundingClientRect().left > window.innerWidth)
      .every((element) => element.inert)
  ));

  for (let index = 0; index < 8; index += 1) {
    await page.keyboard.press("Tab");
    expect(await page.evaluate(() => Boolean(document.activeElement?.closest('[inert], [aria-hidden="true"]')))).toBe(false);
  }
});

test("short landscape view keeps the cat clear of navigation", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await loadGallery(page, "home");

  await expect(page.locator(".v3-controls-hint")).toBeHidden();
  const state = await snapshot(page);
  const footerTop = await page.locator(".v3-footer-nav").evaluate(
    (footer) => footer.getBoundingClientRect().top,
  );
  expect(state.catScreenY).toBeLessThan(footerTop - 20);
  expect(await page.evaluate(() => document.documentElement.clientHeight)).toBe(390);
  expect(await page.locator(".v3-portfolio").evaluate((shell) => shell.getBoundingClientRect().height)).toBe(390);
});

test("the document runs in standards mode with an English language root", async ({ page }) => {
  await loadGallery(page);
  const documentState = await page.evaluate(() => ({
    compatMode: document.compatMode,
    language: document.documentElement.lang,
  }));

  expect(documentState).toEqual({ compatMode: "CSS1Compat", language: "en" });
});

test("reduced motion makes footer navigation immediate and leaves the cat idle", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await loadGallery(page);
  await page.locator(".v3-footer-nav button", { hasText: "Awards" }).click();
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().activeSection === "awards");

  const state = await snapshot(page);
  expect(state.playerX).toBeCloseTo(SECTION_ANCHOR_BY_ID.awards, 1);
  expect(state.moving).toBe(false);
  await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-phase", "day");
  expect(state.phase).toBe("day");
});

test("enabling reduced motion during autopilot lands immediately and stops", async ({ page }) => {
  await loadGallery(page);
  await page.locator(".v3-footer-nav button", { hasText: "Awards" }).click();
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().autopilot !== null);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => (
    window.__V3_TEST__.snapshot().autopilot === null &&
    window.__V3_TEST__.snapshot().activeSection === "awards"
  ));

  const state = await snapshot(page);
  expect(state.playerX).toBeCloseTo(SECTION_ANCHOR_BY_ID.awards, 1);
  expect(state.moving).toBe(false);
  expect(Math.abs(state.velocity)).toBeLessThan(0.05);
});

test("forced WebGL failure exposes the complete DOM fallback", async ({ page }) => {
  await page.goto("/v3?forceFallback=1#experience", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".v3-fallback")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Zhuolin Li" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Awards" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Projects" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Email" })).toHaveAttribute(
    "href",
    "mailto:lizhuolin0516@outlook.com",
  );

  await expect.poll(() => page.locator(".v3-fallback").evaluate((main) => main.scrollTop)).toBeGreaterThan(0);
  await expect(page.locator("#experience")).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.v3-footer-nav button[aria-current="page"]')).toHaveText("Experience");
  await expect.poll(() => page.locator(".v3-fallback").evaluate((main) => (
    main.scrollHeight - main.clientHeight - main.scrollTop
  ))).toBeLessThanOrEqual(1);
  const experienceIsReadable = await page.locator("#experience").evaluate((section) => {
    const footerTop = document.querySelector(".v3-footer-nav").getBoundingClientRect().top;
    return [...section.querySelectorAll("h2, button")].every((element) => {
      const rect = element.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom < footerTop;
    });
  });
  expect(experienceIsReadable).toBe(true);

  await page.locator(".v3-footer-nav button", { hasText: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.v3-footer-nav button[aria-current="page"]')).toHaveText("Projects");
});

test("legacy and v2 routes remain mounted without v3 page-state leakage", async ({ page }) => {
  await loadGallery(page);

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".page-shell")).toBeVisible();
  await expect(page.getByRole("heading", { name: "about me?" })).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/v3-document/);
  await expect(page.locator("body")).not.toHaveClass(/v3-page/);

  await page.goto("/projects", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".page-shell")).toBeVisible();
  await expect(page.getByRole("heading", { name: "my projects" })).toBeVisible();

  await page.goto("/v2", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".eclipse-gallery")).toBeVisible();
  await expect(page.getByRole("heading", { name: /Zhuolin Li/ })).toBeVisible();
});

import { expect, test } from "@playwright/test";

test.setTimeout(60_000);

const CASES = [
  ["home", ".v3-world-contact a"],
  ["awards", ".v3-proximity button"],
  ["projects", ".v3-world-project-actions a, .v3-world-project-actions button"],
  ["experience", ".v3-world-experience button"],
];

async function loadSection(page, section) {
  await page.goto(`/v3?e2e=1#${section}`, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    (expected) => (
      typeof window.__V3_TEST__?.snapshot === "function" &&
      window.__V3_TEST__.snapshot().activeSection === expected
    ),
    section,
    { timeout: 25_000 },
  );
  await expect(page.locator(".v3-loading-screen")).toHaveCount(0, { timeout: 25_000 });
}

test("Firefox paints every transformed in-world control with an opaque, contrasting fill", async ({ page }) => {
  for (const [section, selector] of CASES) {
    await loadSection(page, section);
    const controls = page.locator(selector).filter({ visible: true });
    await expect(controls.first()).toBeVisible();

    const paints = await controls.evaluateAll((elements) => elements.map((element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return {
        backgroundColor: style.backgroundColor,
        backgroundImage: style.backgroundImage,
        borderWidth: Number.parseFloat(style.borderTopWidth),
        color: style.color,
        height: rect.height,
        label: element.textContent?.trim(),
        width: rect.width,
      };
    }));

    expect(paints.length).toBeGreaterThan(0);
    for (const paint of paints) {
      expect(paint.label).toBeTruthy();
      expect(paint.width).toBeGreaterThan(20);
      expect(paint.height).toBeGreaterThan(12);
      expect(paint.backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
      expect(paint.backgroundImage).toBe("none");
      expect(paint.color).not.toBe(paint.backgroundColor);
      expect(paint.borderWidth).toBeGreaterThanOrEqual(1);
    }
  }
});

test("Firefox nearest-exhibit prompt retains its legible opaque frame", async ({ page }) => {
  await loadSection(page, "awards");
  const size = await page.locator(".v3-proximity button").filter({ visible: true }).first().evaluate((button) => {
    const rect = button.getBoundingClientRect();
    return { height: rect.height, width: rect.width };
  });

  expect(size.width).toBeGreaterThan(130);
  expect(size.height).toBeGreaterThan(72);
});

test("Firefox uses the physical light switch and keeps its theme during navigation", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" && /shader|WebGL|THREE|GL_INVALID/i.test(message.text())) errors.push(message.text());
  });
  await loadSection(page, "home");
  await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-phase", "day");
  await page.keyboard.down("d");
  try {
    await page.waitForFunction(() => window.__V3_TEST__.snapshot().playerX >= 23, undefined, { timeout: 20_000 });
  } finally {
    await page.keyboard.up("d");
  }
  await page.waitForFunction(() => Math.abs(window.__V3_TEST__.snapshot().velocity) < 0.05);
  const prompt = page.getByRole("button", { name: "Flip gallery light switch", exact: true });
  await expect(prompt).toBeVisible();
  await prompt.click();
  await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-phase", "night");
  await page.locator(".v3-footer-nav button", { hasText: "Awards" }).click();
  await page.waitForFunction(() => window.__V3_TEST__.snapshot().activeSection === "awards");
  await expect(page.locator(".v3-portfolio")).toHaveAttribute("data-phase", "night");
  expect(errors).toEqual([]);
});

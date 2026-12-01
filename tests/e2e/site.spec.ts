import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const paths = [
  "/",
  "/about",
  "/school-skill-development",
  "/mentorship",
  "/skillup-circle",
  "/skill-economy",
  "/activities",
  "/contact",
  "/become-a-mentor",
  "/join",
  "/privacy",
];

for (const path of paths) {
  for (const width of [360, 768, 1280]) {
    test(`${path} at ${width}px`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: "networkidle" });
      expect(await page.locator("h1").count()).toBe(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
      const levels = await page
        .locator("main :is(h1,h2,h3,h4)")
        .evaluateAll((els) =>
          els
            .filter((e) => (e as HTMLElement).offsetParent)
            .map((e) => Number(e.tagName[1])),
        );
      levels.forEach(
        (l, i) =>
          i &&
          expect(l - (levels[i - 1] ?? l), `heading ${i}`).toBeLessThanOrEqual(
            1,
          ),
      );
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        axe.violations.map(
          (v) =>
            `${v.id}: ${v.nodes
              .map((n) => n.target.join(" "))
              .slice(0, 3)
              .join(" | ")}`,
        ),
      ).toEqual([]);
      expect(errors).toEqual([]);
      if (process.env.SHOTS)
        await page.screenshot({
          path: `${process.env.SHOTS}/${path.slice(1) || "home"}-${width}.png`,
          fullPage: true,
        });
    });
  }
}

test("internal links resolve, including anchors", async ({ page, request }) => {
  test.setTimeout(90_000);
  const seen = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    for (const href of await page
      .locator("a[href]")
      .evaluateAll((els) => els.map((e) => e.getAttribute("href") ?? ""))) {
      if (href.startsWith("#"))
        expect(
          await page.locator(`[id="${href.slice(1)}"]`).count(),
          `${path} ${href}`,
        ).toBe(1);
      else if (href.startsWith("/")) seen.add(href);
    }
  }
  for (const href of seen)
    expect((await request.get(href)).status(), href).toBe(200);
});

test("query strings pre-select, and consent is never pre-ticked", async ({
  page,
}) => {
  await page.goto("/contact?interest=corporate");
  await expect(page.locator("#enq-interest-corporate")).toBeChecked();
  await expect(page.locator("#enq-consent")).not.toBeChecked();
  await page.goto("/join?type=mentor");
  await expect(page.locator('input[value="mentor"]')).toBeChecked();
});

test("empty enquiry shows linked errors and moves focus", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "networkidle" });
  await page
    .getByRole("button", { name: "Submit Your Enquiry" })
    .first()
    .click();
  await expect(page.locator("#enq-name")).toBeFocused();
  await expect(page.locator("#enq-name-error")).toBeVisible();
  await expect(
    page.getByRole("alert").filter({ hasText: "attention" }),
  ).toBeVisible();
});

const fill = async (page: import("@playwright/test").Page) => {
  await page.goto("/contact?interest=school", { waitUntil: "networkidle" });
  await page.fill("#enq-name", "Test Person");
  await page.fill("#enq-email", "test@example.com");
  await page.fill("#enq-phone", "98480 12345");
  await page.fill("#enq-role", "Teacher");
  await page.fill("#enq-message", "This is a test of the enquiry form.");
  await page.check("#enq-consent");
};

test("a filled honeypot gets a fake success", async ({ page }) => {
  await fill(page);
  await page
    .locator("[name=company_website]")
    .first()
    .evaluate((el: HTMLInputElement) => {
      el.value = "bot";
    });
  await page
    .getByRole("button", { name: "Submit Your Enquiry" })
    .first()
    .click();
  await expect(page.getByText("Thank you", { exact: true })).toBeVisible();
});

test("without a database the form fails honestly and keeps the answers", async ({
  page,
}) => {
  test.skip(
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    "database connected",
  );
  await fill(page);
  await page.waitForTimeout(3200);
  await page
    .getByRole("button", { name: "Submit Your Enquiry" })
    .first()
    .click();
  await expect(page.getByText("Something went wrong")).toBeVisible();
  await expect(page.locator("#enq-name")).toHaveValue("Test Person");
});

test("mobile menu opens, closes with Escape and navigates", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Mentorship" })
    .click();
  await expect(page).toHaveURL(/mentorship/);
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
});

test("skill tabs use arrow keys; lightbox uses arrows and Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/school-skill-development", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page
    .getByRole("navigation", { name: "Chapters" })
    .getByRole("link", { name: "Programs" })
    .click();
  await expect(page.locator("#area-tab-0")).toBeVisible();
  await page.locator("#area-tab-0").focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("#area-tab-1")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.goto("/activities", { waitUntil: "networkidle" });
  await page
    .getByRole("button", { name: /Open photo/ })
    .first()
    .click();
  const viewer = page.getByRole("dialog", { name: "Photo viewer" });
  await expect(viewer).toContainText("1 /");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toContainText("2 /");
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
});

test("the site is flat: no canvas, no 3D transforms", async ({ page }) => {
  for (const path of paths) {
    await page.goto(path, { waitUntil: "load" });
    expect(await page.locator("canvas").count(), path).toBe(0);
    const tilted = await page.evaluate(
      () =>
        [...document.querySelectorAll("main *")].filter((e) =>
          getComputedStyle(e).transform.startsWith("matrix3d"),
        ).length,
    );
    expect(tilted, path).toBe(0);
  }
});

test("no sideways scroll on a phone with motion on", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of paths) {
    await page.goto(path, { waitUntil: "networkidle" });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
      path,
    ).toBeLessThanOrEqual(0);
  }
});

test("chapters show one at a time and deep links open the right one", async ({
  page,
}) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/school-skill-development", { waitUntil: "load" });
    await page.waitForTimeout(800);
    await expect(page.locator("[data-chapter]:visible")).toHaveCount(1);
    const bar = page.getByRole("navigation", { name: "Chapters" });
    await bar.getByRole("link", { name: "How It Works" }).click();
    await expect(page.locator("#how-it-works")).toBeInViewport();
    await expect(page.locator("[data-chapter]:visible")).toHaveCount(1);
    await page.goBack();
    await page.goto("/skillup-circle#membership-model", { waitUntil: "load" });
    await expect(page.locator("#membership-model")).toBeInViewport();
    await page.goto("/mentorship", { waitUntil: "load" });
    await page.waitForTimeout(800);
    await page.getByRole("link", { name: "Explore Mentorship" }).click();
    await expect(page.locator("#offers")).toBeInViewport();
  }
});

test("without JavaScript every chapter is readable", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  // Sections per chapter, from MD/UI_PLAN.md: nothing may go missing.
  const plan = {
    "/about": [2, 2, 1, 2],
    "/school-skill-development": [2, 2, 3, 2],
    "/mentorship": [2, 2, 2, 3],
    "/skillup-circle": [3, 2, 2, 2],
    "/skill-economy": [1, 1, 1, 2],
  };
  for (const [path, counts] of Object.entries(plan)) {
    await page.goto(path);
    const panels = await page.locator("[data-chapter]").all();
    expect(panels.length, path).toBe(counts.length);
    for (const [i, panel] of panels.entries()) {
      await expect(panel).toBeVisible();
      await expect(panel.locator("section")).toHaveCount(counts[i] ?? 0);
    }
  }
  await context.close();
});

test("every chapter passes the accessibility check in both themes", async ({
  page,
}) => {
  test.setTimeout(180_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const theme of ["light", "dark"]) {
    await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
    for (const path of paths.slice(1, 6)) {
      await page.goto(path, { waitUntil: "load" });
      await page.waitForTimeout(600);
      for (const link of await page
        .getByRole("navigation", { name: "Chapters" })
        .getByRole("link")
        .all()) {
        await link.click();
        await expect(link).toHaveAttribute("aria-current", "true");
        await expect(link).toHaveCSS(
          "color",
          path === "/mentorship" ? "rgb(11, 23, 48)" : "rgb(248, 250, 252)",
        );
        const axe = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        expect(
          axe.violations.map(
            (v) =>
              `${path} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`,
          ),
        ).toEqual([]);
      }
    }
  }
});

test("Bharat 2047 names the whole community", async ({ page }) => {
  await page.goto("/", { waitUntil: "load" });
  const section = page.locator("#bharat-2047");
  await expect(
    section.getByRole("heading", { level: 2, name: "Bharat 2047" }),
  ).toBeVisible();
  await expect(section.getByRole("listitem")).toHaveCount(8);
});

for (const path of paths) {
  test(`${path} in dark mode has no contrast problems`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path, { waitUntil: "load" });
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        axe.violations.map(
          (v) =>
            `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`,
        ),
      ).toEqual([]);
      const white = await page.evaluate(() =>
        [...document.querySelectorAll("body, body *")]
          .filter(
            (e) => getComputedStyle(e).backgroundColor === "rgb(255, 255, 255)",
          )
          .map((e) => e.outerHTML.slice(0, 90)),
      );
      expect(white).toEqual([]);
    }
  });
}

test("dark mode starts off, switches on, and is remembered", async ({
  page,
}) => {
  for (const width of [360, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "load" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(800);
    const toggle = page.getByRole("button", { name: "Dark mode" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(11, 18, 32)",
    );
    await page.goto("/contact", { waitUntil: "load" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  }
});

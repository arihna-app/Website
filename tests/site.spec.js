import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const BETA_FORM = "https://forms.gle/Pi5w1Kf6HLFuKyq36";
const INSTAGRAM = "https://www.instagram.com/arihna.app/";

test("a visitor can reach the beta form and Instagram", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const beta = page.getByRole("link", { name: "Join the beta" });
  expect(await beta.count()).toBeGreaterThan(0);
  for (const link of await beta.all()) {
    await expect(link).toHaveAttribute("href", BETA_FORM);
  }
  await expect(page.getByRole("link", { name: /arihna\.app/ }).first()).toHaveAttribute(
    "href",
    INSTAGRAM,
  );
});

test("every link inside the page leads to a real section", async ({ page }) => {
  await page.goto("/");
  const targets = await page
    .locator('a[href^="#"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(targets.length).toBeGreaterThan(0);
  for (const target of targets) await expect(page.locator(target)).toHaveCount(1);
});

test("the page keeps its privacy promise", async ({ page, context, baseURL }) => {
  const outside = [];
  page.on("request", (r) => {
    if (!r.url().startsWith(baseURL)) outside.push(r.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(outside).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(await page.locator("script").count()).toBe(0);
});

test("the four brand fonts load", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((f) => f.status === "loaded")
      .map((f) => f.family.replaceAll('"', ""));
  });
  for (const family of ["Cormorant Garamond", "Manrope Variable", "Marcellus", "Amiri"]) {
    expect(loaded).toContain(family);
  }
});

test("nothing scrolls sideways", async ({ page }) => {
  await page.goto("/");
  const extra = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(extra).toBe(0);
});

test("the page passes the WCAG 2.1 AA checks", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(violations).toEqual([]);
});

test("the text follows the writing rules", async ({ page }) => {
  await page.goto("/");
  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/[-\u2013\u2014]/);
  expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
});

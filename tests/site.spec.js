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

test("the email field opens the beta form with the address filled in", async ({ page }) => {
  let opened;
  await page.route("https://docs.google.com/**", (route) => {
    opened = new URL(route.request().url());
    return route.fulfill({ body: "ok" });
  });
  await page.goto("/#beta");
  const email = page.getByLabel("Your Gmail address");
  await expect(email).toBeInViewport();

  await email.fill("someone@example.com");
  await email.press("Enter");
  expect(opened).toBeUndefined();

  await email.fill("someone@gmail.com");
  await email.press("Enter");
  await expect.poll(() => opened?.searchParams.get("entry.1475625274")).toBe("someone@gmail.com");
  expect(opened.pathname).toContain("/viewform");
});

test("scrolling down moves the promises sideways until the last one shows", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const last = page.getByRole("heading", { name: "Nothing leaves your phone" });
  const scrollTo = (end) =>
    page.locator(".arcade").evaluate((el, end) => {
      const top = el.getBoundingClientRect().top + scrollY;
      scrollTo({ top: end ? top + el.offsetHeight - innerHeight : top, behavior: "instant" });
    }, end);
  await scrollTo(false);
  await expect(last).not.toBeInViewport();
  await scrollTo(true);
  await expect(last).toBeInViewport({ ratio: 1 });
});

test("the grid lights up around the mouse", async ({ page }) => {
  await page.goto("/");
  await page.mouse.move(120, 300);
  await page.mouse.move(140, 320);
  await expect(page.locator(".threshold")).toHaveClass(/lit/);
  await expect(page.locator(".grid-lit")).toHaveCSS("mask-image", /140px 320px/);
});

test("with reduced motion everything is shown and nothing is pinned", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/motion/);
  await expect(page.locator(".beta-text")).toHaveCSS("opacity", "1");
  expect(
    await page
      .locator(".stage")
      .first()
      .evaluate((el) => getComputedStyle(el).position),
  ).toBe("relative");
});

test("the faded button in the doorway cannot be pressed, and comes back", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.locator(".threshold .button");
  await page.evaluate(() => scrollTo({ top: innerHeight * 0.6, behavior: "instant" }));
  await expect(button).toBeHidden();
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await expect(button).toBeVisible();
});

test("the phone is still dark when it first comes into view", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const progress = await page.locator(".phone").evaluate(async (phone) => {
    const top = phone.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top - innerHeight, behavior: "instant" });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    return Number(phone.closest(".beta").style.getPropertyValue("--p"));
  });
  expect(progress).toBe(0);
});

test("a resize that changes nothing does not move the page", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const moved = await page.evaluate(async () => {
    scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    const before = scrollY;
    dispatchEvent(new Event("resize"));
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    return scrollY - before;
  });
  expect(moved).toBe(0);
});

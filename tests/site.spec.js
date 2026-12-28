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
  await expect(page.getByRole("link", { name: "Follow us on Instagram" })).toHaveAttribute(
    "href",
    INSTAGRAM,
  );
  await expect(page.getByRole("link", { name: /^GitHub Org(anization|\.)$/ })).toHaveAttribute(
    "href",
    "https://github.com/arihna-app",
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

test("the email field opens the beta form with the address filled in", async ({
  page,
  context,
}) => {
  let opened;
  await context.route("https://docs.google.com/**", (route) => {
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

test("the road draws itself and opens each star as it is reached", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const reached = page.locator(".stop.reached");
  await expect(reached).toHaveCount(0);
  for (const [i, stop] of (await page.locator(".stop").all()).entries()) {
    await stop.evaluate((el) => {
      const box = el.getBoundingClientRect();
      scrollTo({
        top: box.top + scrollY + box.height / 2 - innerHeight * 0.5,
        behavior: "instant",
      });
    });
    await expect(reached).toHaveCount(i + 1);
    await expect(stop.locator(".stop-card")).toHaveCSS("opacity", "1");
  }
});

test("the privacy title stays right under the header while the stops pass", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const title = page.getByRole("heading", { name: "We care about your privacy." });
  const header = await page.locator(".top").boundingBox();
  for (const index of [1, 2, 3]) {
    await page
      .locator(".stop")
      .nth(index)
      .evaluate((el) => {
        const box = el.getBoundingClientRect();
        scrollTo({ top: box.top + scrollY - innerHeight * 0.4, behavior: "instant" });
      });
    await expect
      .poll(async () => {
        const box = await title.boundingBox();
        return box.y - header.height >= 0 && box.y + box.height - header.height <= 60;
      })
      .toBe(true);
  }
});

test("the header stays on top, and blurs what passes under it", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const header = page.locator(".top");
  await expect(header).not.toHaveClass(/covering/);
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (const part of [0.1, 0.3, 0.5, 0.7, 1]) {
    await page.evaluate((top) => scrollTo({ top, behavior: "instant" }), height * part);
    await expect(header).toHaveClass(/covering/);
    const state = await header.evaluate((el) => ({
      top: el.getBoundingClientRect().top,
      onTop: [0.05, 0.5, 0.95].every((x) =>
        el.contains(document.elementFromPoint(innerWidth * x, el.offsetHeight / 2)),
      ),
      blur: getComputedStyle(el, "::before").backdropFilter,
    }));
    expect(state).toEqual({ top: 0, onTop: true, blur: "blur(6px)" });
  }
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
  await expect(page.locator(".stop-card").last()).toHaveCSS("opacity", "1");
  expect(
    await page
      .locator(".stage")
      .first()
      .evaluate((el) => getComputedStyle(el).position),
  ).toBe("relative");
});

test("the faded button cannot be tapped, but the keyboard brings it back", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.locator(".threshold .button");
  await page.evaluate(() => scrollTo({ top: innerHeight * 0.6, behavior: "instant" }));
  await expect(button).toHaveCSS("pointer-events", "none");
  await button.focus();
  await expect(page.locator(".threshold .arch-body")).toHaveCSS("opacity", "1");
  await expect(button).toHaveCSS("pointer-events", "auto");
});

test("a link to the beta lands on the form even when the fonts are slow", async ({ page }) => {
  await page.route("**/*.woff2", async (route) => {
    await new Promise((done) => setTimeout(done, 800));
    await route.continue();
  });
  await page.goto("/#beta", { waitUntil: "networkidle" });
  await expect(page.getByLabel("Your Gmail address")).toBeInViewport({ ratio: 1 });
});

test("a shorter window is measured again, so no scene is cut off", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const { width } = page.viewportSize();
  for (const height of [420, 380, 300]) {
    await page.setViewportSize({ width, height });
    const cutOff = () =>
      page.evaluate(() => {
        // Sliding text and pictures are put in place first, because only their real size matters.
        document.documentElement.classList.add("measuring");
        const cut = [...document.querySelectorAll("section:not(.flat) > .stage")].filter(
          (stage) => stage.scrollHeight > stage.clientHeight + 1,
        );
        document.documentElement.classList.remove("measuring");
        return cut.map((stage) => stage.parentElement.className);
      });
    await expect.poll(cutOff).toEqual([]);
  }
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

test("the menu stays on one line", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  for (const link of await page.locator(".top nav a").all()) {
    expect((await link.boundingBox()).height).toBeLessThan(56);
  }
  const brand = await page.locator(".brand").boundingBox();
  const menu = await page.locator(".top nav").boundingBox();
  expect(menu.x - (brand.x + brand.width)).toBeGreaterThanOrEqual(8);
});

test("coming back to the tab does not jump to the top", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const moved = await page.evaluate(async () => {
    const button = document.querySelector(".threshold .button");
    button.focus();
    scrollTo({ top: innerHeight * 2, behavior: "instant" });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const before = scrollY;
    // What a browser sends when the visitor leaves the tab and returns.
    dispatchEvent(new Event("blur"));
    button.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    dispatchEvent(new Event("focus"));
    return scrollY - before;
  });
  expect(moved).toBe(0);
});

test("everything that leaves the site opens in a new tab", async ({ page }) => {
  await page.goto("/");
  const leaving = page.locator('a[href^="http"], form[action^="http"]');
  expect(await leaving.count()).toBe(4);
  for (const element of await leaving.all())
    await expect(element).toHaveAttribute("target", "_blank");
});

test("the big name at the bottom fits, and writes itself on every visit", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const name = page.locator(".wordmark");
  const letters = name.locator("text");
  const scrollTo = (top) =>
    page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), top);
  for (let visit = 0; visit < 2; visit++) {
    await expect(letters).toHaveCSS("stroke-dashoffset", "1600px");
    await scrollTo(1e6);
    await expect(letters).toHaveCSS("stroke-dashoffset", "0px", { timeout: 6000 });
    const box = await name.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize().width);
    await scrollTo(0);
  }
});

test("both footer links share one line, with a shorter name on phones", async ({ page }) => {
  const phone = page.viewportSize().width < 480;
  for (const width of phone ? [320, 360, 430] : [768, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });
    const github = page.getByRole("link", {
      name: phone ? "GitHub Org." : "GitHub Organization",
      exact: true,
    });
    const first = await github.boundingBox();
    const second = await page.getByRole("link", { name: "Follow us on Instagram" }).boundingBox();
    expect(second.y).toBe(first.y);
    expect(second.x + second.width).toBeLessThanOrEqual(width);
  }
});

test("a sharp edge passing under the header really looks blurred", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  // Black and white stripes under everything: blurred, neighbouring pixels are almost the same.
  await page.evaluate(() => {
    const stripes = document.createElement("div");
    stripes.style.cssText =
      "position:absolute;inset:0 0 auto;height:3000px;z-index:2;background:repeating-linear-gradient(90deg,#000 0 6px,#fff 6px 12px)";
    document.body.append(stripes);
    scrollTo({ top: 600, behavior: "instant" });
  });
  await page.waitForTimeout(500);
  const contrastAt = async (y) => {
    const clip = { x: Math.round(page.viewportSize().width * 0.36), y, width: 24, height: 1 };
    const image = (await page.screenshot({ clip })).toString("base64");
    return page.evaluate(async (image) => {
      const bitmap = await createImageBitmap(
        new Blob([Uint8Array.from(atob(image), (c) => c.charCodeAt(0))]),
      );
      const canvas = new OffscreenCanvas(bitmap.width, 1).getContext("2d");
      canvas.drawImage(bitmap, 0, 0);
      const reds = canvas.getImageData(0, 0, bitmap.width, 1).data.filter((_, i) => i % 4 === 0);
      return Math.max(...reds) - Math.min(...reds);
    }, image);
  };
  expect(await contrastAt(300)).toBeGreaterThan(200);
  expect(await contrastAt(8)).toBeLessThan(30);
});

test("the saying slides in from both sides, rests, and slides back out", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const width = page.viewportSize().width;
  const at = (part) =>
    page.locator(".saying").evaluate(async (el, part) => {
      const top = el.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + (el.offsetHeight - innerHeight) * part, behavior: "instant" });
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const box = (name) => el.querySelector(name).getBoundingClientRect();
      const [text, picture] = [box(".saying-text"), box(".saying-picture")];
      return {
        text: Math.round(text.left),
        picture: Math.round(picture.left),
        y: Math.round(picture.top),
      };
    }, part);

  const before = await at(0);
  expect(before.text).toBeLessThan(0);
  expect(before.picture).toBeGreaterThanOrEqual(width);

  const resting = await at(0.55);
  expect(resting.text).toBeGreaterThan(0);
  expect(resting.picture).toBeLessThan(width / 2);
  expect(await at(0.95)).toEqual(resting);

  expect(await at(0)).toEqual(before);
});

test("a link to the saying lands where it can be read", async ({ page }) => {
  await page.goto("/#name", { waitUntil: "networkidle" });
  await expect(page.getByText("“Give us rest through it.”")).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".saying-text")).toHaveCSS("opacity", "1");
});

test("the picture has the same space on both of its sides", async ({ page }) => {
  await page.goto("/#name", { waitUntil: "networkidle" });
  const spaces = await page.locator(".saying-picture").evaluate((picture) => {
    const box = picture.getBoundingClientRect();
    const text = picture.previousElementSibling.getBoundingClientRect();
    const beside = text.right <= box.left;
    return [box.left - (beside ? text.right : 0), document.documentElement.clientWidth - box.right];
  });
  expect(Math.abs(spaces[0] - spaces[1])).toBeLessThan(1);
  expect(spaces[1]).toBeGreaterThan(10);
});

test("the big name never covers the footer links", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => scrollTo({ top: 1e6, behavior: "instant" }));
  for (const link of await page.locator("footer a").all()) {
    const covered = await link.evaluate((el) => {
      const box = el.getBoundingClientRect();
      const heights = [0.1, 0.5, 0.75, 0.95];
      return heights.filter((part) => {
        const top = document.elementFromPoint(
          box.left + box.width / 2,
          box.top + box.height * part,
        );
        return !el.contains(top);
      });
    });
    expect(covered).toEqual([]);
  }
});

test("the Arabic name draws itself, fills with gold, and does it again on the way back", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const word = page.locator(".name text");
  const scrollTo = (top) =>
    page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), top);
  for (let visit = 0; visit < 2; visit++) {
    await expect(word).toHaveCSS("stroke-dashoffset", "0px", { timeout: 6000 });
    await expect(word).toHaveCSS("fill", "rgb(216, 188, 130)");
    await scrollTo(1e6);
    await expect(word).not.toHaveCSS("stroke-dashoffset", "0px");
    await expect(word).toHaveCSS("fill", "rgb(22, 37, 31)");
    await scrollTo(0);
  }
});

test("the Arabic name is simply there with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const word = page.locator(".name text");
  await expect(word).toHaveCSS("fill", "rgb(216, 188, 130)");
  await expect(word).toHaveCSS("stroke", "none");
});

test("the Arabic name never flashes before it draws itself", async ({ page }) => {
  let sawPaint = 0;
  await page.route("**/*.js", async (route) => {
    await new Promise((done) => setTimeout(done, 700));
    sawPaint = await page.evaluate(() => performance.getEntriesByType("paint").length);
    await route.continue();
  });
  await page.goto("/");
  await expect(page.locator(".name.seen")).toBeVisible();
  expect(sawPaint).toBe(0);
});

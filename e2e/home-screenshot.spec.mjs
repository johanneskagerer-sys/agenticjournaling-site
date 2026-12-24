// E2E for lp-twebaudit04-i1: the product screenshot welcomes people on the home page.
// One test per acceptance criterion, run on the phone (390×844) and desktop (1440×900)
// projects against the built site. The screenshot is placed as delivered: these checks
// turn green once public/screenshot-room.{webp,png,jpg} is committed.
// "Sample words only" (AC3) is a look at the image itself, kept as Johannes' check.
import { test, expect } from "@playwright/test";

const HOMES = {
  "/": "The Room in agenticjournaling",
  "/de": "Der Room in agenticjournaling",
  // zh/th carry the English line until a native speaker has read theirs (lib/chrome.ts)
  "/zh": "The Room in agenticjournaling",
  "/th": "The Room in agenticjournaling",
};

async function appJsonLd(page) {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  for (const raw of blocks) {
    const graph = JSON.parse(raw)["@graph"] || [];
    const app = graph.find((n) => n["@type"] === "SoftwareApplication");
    if (app) return app;
  }
  return null;
}

test.describe("AC1: the screenshot sits within the first screen, with alt text in its language, and step-in stays visible", () => {
  for (const [path, altStart] of Object.entries(HOMES)) {
    test(`home ${path}`, async ({ page }) => {
      await page.goto(path);
      const shot = page.locator(".hero-shot img");
      await expect(shot, "the delivered screenshot is in public/").toHaveCount(1);
      await expect(shot).toHaveAttribute("alt", new RegExp("^" + altStart));
      await expect(shot).toBeInViewport();
      const loaded = await shot.evaluate((img) => img.complete && img.naturalWidth > 0);
      expect(loaded, "the screenshot loads").toBeTruthy();

      const vh = page.viewportSize().height;
      const box = await page.locator(".hero-shot").boundingBox();
      expect(box.y, "the screenshot starts within the first screen").toBeGreaterThanOrEqual(0);
      expect(box.y + box.height, "the screenshot ends within the first screen").toBeLessThanOrEqual(vh);

      const cta = page.locator(".hero-container .cta-button");
      await expect(cta).toBeInViewport({ ratio: 1 });
      const ctaBox = await cta.boundingBox();
      const overlaps =
        ctaBox.x < box.x + box.width && box.x < ctaBox.x + ctaBox.width &&
        ctaBox.y < box.y + box.height && box.y < ctaBox.y + ctaBox.height;
      expect(overlaps, "step-in and the screenshot sit side by side, never on top of each other").toBe(false);
    });
  }
});

test.describe("AC2: the home JSON-LD names the screenshot as the app's screenshot", () => {
  for (const [path, altStart] of Object.entries(HOMES)) {
    test(`home ${path}`, async ({ page, request }) => {
      await page.goto(path);
      const app = await appJsonLd(page);
      expect(app, "SoftwareApplication is present").toBeTruthy();
      expect(app.screenshot, "SoftwareApplication carries a screenshot").toBeTruthy();
      expect(app.screenshot["@type"]).toBe("ImageObject");
      expect(app.screenshot.caption).toMatch(new RegExp("^" + altStart));
      const url = new URL(app.screenshot.contentUrl);
      expect(url.origin).toBe("https://agenticjournaling.com");
      expect(url.pathname).toMatch(/^\/screenshot-room\.(webp|png|jpg)$/);
      const res = await request.get(url.pathname);
      expect(res.ok(), "the JSON-LD screenshot URL serves the image").toBeTruthy();
      expect(res.headers()["content-type"]).toMatch(/^image\//);
    });
  }
});

test.describe("AC3: the screenshot adds no outbound call; every request stays on the site's own origin", () => {
  for (const path of Object.keys(HOMES)) {
    test(`home ${path}`, async ({ page, baseURL }) => {
      const origin = new URL(baseURL).origin;
      const outbound = [];
      page.on("request", (req) => {
        const u = req.url();
        if (u.startsWith("data:") || u.startsWith("blob:")) return;
        if (new URL(u).origin !== origin) outbound.push(u);
      });
      await page.goto(path, { waitUntil: "networkidle" });
      await expect(page.locator(".hero-shot img")).toHaveCount(1);
      const src = await page.locator(".hero-shot img").getAttribute("src");
      expect(src.startsWith("/"), "the screenshot is served by the site itself").toBe(true);
      expect(outbound, "requests to other origins").toEqual([]);
    });
  }
});

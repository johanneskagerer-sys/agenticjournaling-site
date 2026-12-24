// E2E, one test group per acceptance criterion of lp-twebaudit07-i4, at phone 390 and desktop 1440.
import { test, expect } from "@playwright/test";
import { SITES, CURRENT, FAMILY, familyFor } from "../lib/siteFamily.mjs";

const HOMES = [
  { path: "/", lang: "en" },
  { path: "/de", lang: "de" },
  { path: "/zh", lang: "zh" },
  { path: "/th", lang: "th" },
];
// Every page that uses the one Footer component, in English.
const OTHER_PAGES = [
  { path: "/step-in", lang: "en" },
  { path: "/what-is-agentic-journaling", lang: "en" },
];
const FAMILY_HOSTS = /johanneskagerer\.de|learningtoarrive\.com|authenticarriving\.com|agenticjournaling\.com/;

test.describe("AC1: in EN, DE, ZH and TH the footer shows the four places in that language, Agentic Journaling as the current place", () => {
  for (const { path, lang } of [...HOMES, ...OTHER_PAGES]) {
    test(path, async ({ page }) => {
      await page.goto(path);
      const family = familyFor(lang);
      const footer = page.locator("footer");
      await footer.scrollIntoViewIfNeeded();
      const nav = footer.getByRole("navigation", { name: family.label });
      await expect(nav).toBeVisible();
      const entries = nav.locator("li");
      await expect(entries).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        await expect(entries.nth(i).locator(".family-name")).toHaveText(SITES[i].name);
        await expect(entries.nth(i).locator(".family-line")).toHaveText(family.lines[i]);
      }
      // The site's own entry is quiet text, marked as the current place.
      const current = entries.nth(CURRENT);
      await expect(current.locator('[aria-current="true"]')).toBeVisible();
      await expect(current.locator("a")).toHaveCount(0);
      for (let i = 0; i < 4; i++) {
        if (i === CURRENT) continue;
        const link = entries.nth(i).getByRole("link");
        await expect(link).toHaveAttribute("href", SITES[i].url);
        await expect(link).not.toHaveAttribute("target", /.+/);
        await expect(link).toBeVisible();
        // Easy to tap on the phone, calm on the desktop.
        expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(44);
      }
      // The origin line stays above the four places, the copyright below.
      await expect(footer.locator(".footer-links")).toContainText("Learning to Arrive");
      await expect(footer.getByText(/© 2026/)).toBeVisible();
      const tops = await entries.evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      if (page.viewportSize().width >= 1024) expect(new Set(tops).size).toBe(1);
      else expect(new Set(tops).size).toBe(4);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("signed-off languages read fully in their own words", async ({ page }) => {
    await page.goto("/de");
    const nav = page.locator("footer").getByRole("navigation", { name: FAMILY.de.label });
    for (const english of FAMILY.en.lines) await expect(nav).not.toContainText(english);
  });
});

test.describe("AC2: when the page loads, the footer sends no new request", () => {
  for (const { path } of HOMES) {
    test(path, async ({ page }) => {
      const outside = [];
      page.on("request", (r) => {
        const u = new URL(r.url());
        if (u.hostname !== "localhost" && u.hostname !== "127.0.0.1") outside.push(r.url());
      });
      await page.goto(path, { waitUntil: "networkidle" });
      await page.locator("footer").scrollIntoViewIfNeeded();
      await page.waitForLoadState("networkidle");
      // Nothing goes to the four places until a visitor chooses one.
      expect(outside.filter((u) => FAMILY_HOSTS.test(u))).toEqual([]);
      // The footer brings no image, script, frame or prefetch with it.
      const nav = page.locator("footer .site-family");
      await expect(nav.locator("img, script, iframe, link, object, embed")).toHaveCount(0);
      const hints = await page.locator('link[rel="prefetch"], link[rel="preconnect"], link[rel="dns-prefetch"]').evaluateAll((ls) => ls.map((l) => l.href));
      expect(hints.filter((h) => FAMILY_HOSTS.test(h) && !h.startsWith(page.url().split("/").slice(0, 3).join("/")))).toEqual([]);
    });
  }
});

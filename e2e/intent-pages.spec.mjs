// E2E for the search-intent pages (lp-twebaudit04-i2), one group per acceptance
// criterion, at phone 390 and desktop 1440. Run from e2e/ after `npm run build`.
import { test, expect } from "@playwright/test";
import { INTENT_KEYS, INTENT_COPY, intentPath } from "../lib/intentPages.mjs";

const LOCALES = ["en", "de", "zh", "th"];
const BASE = "https://agenticjournaling.com";
const prefix = (locale) => (locale === "en" ? "" : `/${locale}`);

test.describe("AC1: a search-intent page in any language answers its question warmly, links the essay and ends with one step-in button", () => {
  for (const key of INTENT_KEYS) {
    for (const locale of LOCALES) {
      test(intentPath(locale, key), async ({ page }) => {
        const t = INTENT_COPY[key][locale];
        await page.goto(intentPath(locale, key));
        await expect(page).toHaveURL(new RegExp(`${intentPath(locale, key)}$`));
        const main = page.locator("main");
        await expect(main.getByRole("heading", { level: 1 })).toHaveText(t.h1);
        await expect(main).toContainText(t.tagline);
        const essay = main.getByRole("link", { name: /agentic journaling/i });
        await expect(essay).toHaveAttribute("href", `${prefix(locale)}/what-is-agentic-journaling`);
        const buttons = main.locator(".cta-button");
        await expect(buttons).toHaveCount(1);
        const button = buttons.first();
        await expect(button).toHaveAttribute("href", `${prefix(locale)}/step-in`);
        await button.scrollIntoViewIfNeeded();
        await expect(button).toBeVisible();
        // The button reads as a button: light text on the dark ground, easy to tap.
        const look = await button.evaluate((el) => {
          const s = getComputedStyle(el);
          return { color: s.color, bg: s.backgroundColor, h: el.getBoundingClientRect().height };
        });
        expect(look.color).not.toBe(look.bg);
        expect(look.h).toBeGreaterThanOrEqual(44);
        // It is the last thing the page says before the footer.
        const lastIsButton = await main.evaluate((m) => {
          const all = [...m.querySelectorAll("p, h1, h2, a")];
          return all[all.length - 1].classList.contains("cta-button");
        });
        expect(lastIsButton).toBe(true);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });
    }
  }

  test("the English addresses open without a prefix", async ({ page }) => {
    await page.context().clearCookies();
    await page.setExtraHTTPHeaders({ "accept-language": "en" });
    await page.goto("/journaling-with-inner-parts");
    await expect(page).toHaveURL(/\/journaling-with-inner-parts$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});

test.describe("AC2: sitemap.xml and llms.txt list each new page in all four languages", () => {
  test("sitemap.xml and llms.txt", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const llms = await (await request.get("/llms.txt")).text();
    for (const key of INTENT_KEYS) {
      for (const locale of LOCALES) {
        const url = `${BASE}${intentPath(locale, key)}`;
        expect(sitemap).toContain(`<loc>${url}</loc>`);
        expect(llms).toContain(`(${url})`);
      }
    }
  });
});

test.describe("AC3: each new page's structured data is a valid WebPage with author Johannes", () => {
  for (const key of INTENT_KEYS) {
    for (const locale of LOCALES) {
      test(intentPath(locale, key), async ({ page }) => {
        await page.goto(intentPath(locale, key));
        const raw = await page.locator('script[type="application/ld+json"]').allTextContents();
        expect(raw).toHaveLength(1);
        const ld = JSON.parse(raw[0]);
        expect(ld["@context"]).toBe("https://schema.org");
        expect(ld["@type"]).toBe("WebPage");
        expect(ld.author).toEqual({ "@type": "Person", name: "Johannes Kagerer", url: "https://johanneskagerer.de" });
        expect(ld.url).toBe(`${BASE}${intentPath(locale, key)}`);
        expect(ld.inLanguage).toBe(locale);
        expect(ld.name).toBe(INTENT_COPY[key][locale].h1);
      });
    }
  }
});

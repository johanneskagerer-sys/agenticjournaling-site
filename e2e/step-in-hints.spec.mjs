// The step-in form answers open fields in the site's own words, never with the browser's bubble.
// The invitation route is always intercepted here: no mail leaves this test.
import { test, expect } from "@playwright/test";
import { STEP_IN } from "../lib/stepIn.ts";

const PAGES = [
  { path: "/step-in", lang: "en" },
  { path: "/de/step-in", lang: "de" },
  { path: "/zh/step-in", lang: "zh" },
  { path: "/th/step-in", lang: "th" },
];
const KEYS = ["firstName", "lastName", "timeZone", "email"];

for (const { path, lang } of PAGES) {
  test(`${path}: every open field has its own hint, and each rests on writing`, async ({ page }) => {
    const sent = [];
    await page.route("**/api/first-movers", async (route) => {
      sent.push(route.request().postDataJSON());
      await route.fulfill({ json: { ok: true, message: STEP_IN[lang].form.confirm } });
    });
    const t = STEP_IN[lang].form;
    await page.goto(path);
    const field = (key) => page.locator(`#fm-${key}`);
    const hint = (key) => page.locator(`#fm-${key}-hint`);
    const send = page.locator(".fm-submit");

    // The time zone fills itself once the page is alive; empty it to meet its hint too.
    await expect(field("timeZone")).not.toHaveValue("");
    await field("timeZone").fill("");
    expect(await page.locator(".fm-form").evaluate((f) => f.noValidate)).toBe(true);

    await send.click();
    for (const key of KEYS) {
      await expect(hint(key)).toHaveText(t.hints[key]);
      await expect(field(key)).toHaveAttribute("aria-invalid", "true");
      await expect(field(key)).toHaveAccessibleDescription(t.hints[key]);
    }
    await expect(field("firstName")).toBeFocused();
    // No hint pushes the page sideways.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (process.env.SHOTS) {
      await page.waitForTimeout(600);
      await page.locator(".fm-form").screenshot({ path: `${process.env.SHOTS}/${lang}-${test.info().project.name}.png` });
    }

    const values = { firstName: "Mira", lastName: "Lind", timeZone: "Asia/Bangkok", email: "mira@example" };
    for (const key of KEYS) {
      await field(key).fill(values[key]);
      await expect(hint(key)).toHaveCount(0);
      await expect(field(key)).not.toHaveAttribute("aria-invalid");
    }
    await send.click();
    await expect(hint("email")).toHaveText(t.nudge);
    await expect(field("email")).toBeFocused();
    expect(sent).toHaveLength(0);

    await field("email").fill("mira@example.com");
    await send.click();
    await expect(page.locator(".fm-confirm")).toContainText(t.confirm);
    expect(sent).toEqual([{ ...values, email: "mira@example.com", locale: lang }]);
  });
}

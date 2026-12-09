// E2E for lp-r20261125ajogimg1: the link-preview image welcomes people on every locale.
// AC1 is checked here against the built site; AC2-AC4 (LinkedIn Post Inspector, phone
// comment thumbnail, desktop post card) live on LinkedIn and are checked by eye there.
import { test, expect } from "@playwright/test";

const HOMES = ["/", "/de", "/zh", "/th"];
const INK = [0x2f, 0x2f, 0x2f]; // --ink, the dark tile
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// The tags carry the production origin; read them through the local server.
const local = (url) => new URL(url).pathname + new URL(url).search;

async function previewTags(page, path) {
  await page.goto(path);
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  const tw = await page.locator('meta[name="twitter:image"]').getAttribute("content");
  return { og, tw };
}

test.describe("AC1: og:image and twitter:image on /, /de, /zh and /th point to the same PNG with the dark tile", () => {
  test("every locale offers one shared image for both tags", async ({ page }) => {
    const versions = new Set();
    for (const path of HOMES) {
      const { og, tw } = await previewTags(page, path);
      expect(og, `${path} og:image`).toMatch(/^https:\/\/agenticjournaling\.com\/.+\/opengraph-image/);
      expect(tw, `${path} twitter:image matches og:image`).toBe(og);
      versions.add(new URL(og).search);
    }
    expect([...versions], "one image version across all four locales").toHaveLength(1);
  });

  test("the image loads as the same 1200×630 PNG on every locale", async ({ page, request }) => {
    let first;
    for (const path of HOMES) {
      const { og } = await previewTags(page, path);
      const res = await request.get(local(og));
      expect(res.ok(), `${path} image loads`).toBeTruthy();
      expect(res.headers()["content-type"]).toContain("image/png");
      const bytes = await res.body();
      expect([...bytes.subarray(0, 8)]).toEqual(PNG_SIGNATURE);
      expect(bytes.readUInt32BE(16), "width").toBe(1200);
      expect(bytes.readUInt32BE(20), "height").toBe(630);
      if (!first) first = bytes;
      else expect(bytes.equals(first), `${path} serves the same image as /`).toBeTruthy();
    }
  });

  test("the tile is dark with the light mark inside the central square", async ({ page }) => {
    const { og } = await previewTags(page, "/");
    await page.goto(local(og));
    const px = await page.evaluate(async () => {
      const img = document.querySelector("img");
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const at = (x, y) => [...ctx.getImageData(x, y, 1, 1).data.slice(0, 3)];
      // Light pixels only inside the central 630×630 square (x 285..915): the side bands stay ground.
      const data = ctx.getImageData(0, 0, c.width, c.height).data;
      let lightInside = 0, lightOutside = 0;
      for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) {
        const i = (y * c.width + x) * 4;
        if (data[i] > 200) (x >= 285 && x < 915 ? lightInside++ : lightOutside++);
      }
      return { corners: [at(2, 2), at(1197, 2), at(2, 627), at(1197, 627)], lightInside, lightOutside };
    });
    for (const c of px.corners) expect(c).toEqual(INK);
    expect(px.lightInside, "mark and wordmark drawn in light ink").toBeGreaterThan(1000);
    expect(px.lightOutside, "side bands stay calm ground").toBe(0);
  });
});

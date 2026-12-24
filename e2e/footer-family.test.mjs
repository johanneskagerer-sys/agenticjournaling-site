// Unit checks for the shared footer data (lp-twebaudit07-i4). Run: node --test footer-family.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { SITES, CURRENT, FAMILY, familyFor } from "../lib/siteFamily.mjs";

test("the four places keep the canonical order and URLs", () => {
  assert.deepEqual(SITES.map((s) => s.name), ["Johannes Kagerer", "Learning to Arrive", "Authentic Arriving", "Agentic Journaling"]);
  assert.deepEqual(SITES.map((s) => s.url), ["https://johanneskagerer.de/", "https://learningtoarrive.com/", "https://authenticarriving.com/", "https://agenticjournaling.com/"]);
  assert.equal(SITES[CURRENT].name, "Agentic Journaling");
});

test("EN and DE carry the signed-off lines from the canonical block", () => {
  assert.deepEqual(FAMILY.en.lines, ["person and author", "the memoir", "coaching signature", "the app"]);
  assert.equal(FAMILY.en.label, "Four places, one thread");
  assert.deepEqual(FAMILY.de.lines, ["Person und Autor", "das Memoir", "Coaching mit Handschrift", "die App"]);
  assert.equal(FAMILY.de.label, "Vier Orte, ein Faden");
});

test("every language has a label and four lines", () => {
  for (const [lang, f] of Object.entries(FAMILY)) {
    assert.ok(f.label, `${lang} label`);
    assert.equal(f.lines.length, 4, `${lang} lines`);
    for (const line of f.lines) assert.ok(line.trim(), `${lang} line`);
  }
});

test("a language shows its own lines once approved, and the English lines until then", () => {
  assert.equal(familyFor("de"), FAMILY.de);
  for (const lang of ["zh", "th"]) assert.equal(familyFor(lang), FAMILY[lang].approved ? FAMILY[lang] : FAMILY.en);
  assert.equal(familyFor("xx"), FAMILY.en);
});

// Checks for the search-intent pages (lp-twebaudit04-i2), one block per
// acceptance criterion, on the BUILT HTML (run `npm run build` first), like
// check-essay-verbatim.mjs. No framework; exit 0 = all criteria hold.
//
// Usage: node scripts/check-intent-pages.mjs

import fs from "node:fs";
import path from "node:path";
import { INTENT_KEYS, INTENT_COPY, INTENT_LOCALES, intentPath } from "../lib/intentPages.mjs";

const LOCALES = INTENT_LOCALES;
const WAITING = ["en", "de", "zh", "th"].filter((l) => !LOCALES.includes(l));
const BASE = "https://agenticjournaling.com";
const APP = path.join(process.cwd(), ".next/server/app");
const STEPIN = { en: "/step-in", de: "/de/step-in", zh: "/zh/step-in", th: "/th/step-in" };
const ESSAY = {
  en: "/what-is-agentic-journaling",
  de: "/de/what-is-agentic-journaling",
  zh: "/zh/what-is-agentic-journaling",
  th: "/th/what-is-agentic-journaling",
};
// The schema.org properties a WebPage may carry that this site uses.
const WEBPAGE_PROPS = new Set([
  "@context", "@type", "@id", "url", "name", "headline", "description",
  "inLanguage", "author", "isPartOf", "about",
]);

let failures = 0;
const ok = (cond, msg) => {
  if (!cond) {
    failures++;
    console.error(`  ✗ ${msg}`);
  }
};
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const text = (html) => decode(html.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

function builtHtml(locale, key) {
  const slug = intentPath("de", key).split("/")[2];
  const file = path.join(APP, locale, `${slug}.html`);
  return fs.readFileSync(fs.existsSync(file) ? file : path.join(APP, `${slug}.html`), "utf8");
}

function mainOf(html) {
  const m = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  return m ? m[1] : "";
}

console.log("AC1: each page answers its question warmly, links the essay and ends with one step-in button");
for (const key of INTENT_KEYS) {
  for (const locale of LOCALES) {
    const t = INTENT_COPY[key][locale];
    const html = builtHtml(locale, key);
    const main = mainOf(html);
    const where = `${key}/${locale}`;
    ok(new RegExp(`<html[^>]*lang="${locale}"`).test(html), `${where}: html lang is ${locale}`);
    ok(text(main).includes(t.h1), `${where}: the h1 names the question`);
    ok((main.match(/<h1\b/g) || []).length === 1, `${where}: exactly one h1`);
    const body = text(main);
    for (const s of t.sections) for (const p of s.paras) {
      const line = typeof p === "string" ? p : `${p[0]} ${p[1]}`;
      ok(body.includes(line), `${where}: renders "${line.slice(0, 40)}…"`);
    }
    ok(new RegExp(`<a[^>]*href="${ESSAY[locale]}"`).test(main), `${where}: links the essay in its language`);
    const ctas = [...main.matchAll(/<a[^>]*class="cta-button"[^>]*>/g)];
    ok(ctas.length === 1, `${where}: exactly one step-in button (found ${ctas.length})`);
    ok(ctas[0] && ctas[0][0].includes(`href="${STEPIN[locale]}"`), `${where}: the button goes to step-in in its language`);
    // The button is the last thing on the page before the footer.
    const afterButton = main.slice(main.lastIndexOf("cta-button"));
    ok(!/<(p|h2|section|a)\b/.test(afterButton.slice(afterButton.indexOf("</a>"))), `${where}: the page ends with the button`);
    // Warm, affirmative copy: the IFS page says "inspired", never a clinical claim.
    if (key === "ifsApp") ok(/IFS/.test(t.h1) && /(inspired|inspiriert|启发|แรงบันดาลใจ)/.test(t.h1), `${where}: IFS stays "inspired by"`);
    // One list per language, so the check reads every locale, not just English.
    const CLINICAL = {
      en: /\b(cure[sd]?|heal(s|ing)?|treatment|diagnos\w*|certified)\b/i,
      de: /(heil(t|ung|en)\b|Behandlung|Diagnose|zertifiziert)/i,
      zh: /(治愈|疗愈|治疗方法|诊断|认证)/,
      th: /(รักษาให้หาย|เยียวยา|วินิจฉัย|ได้รับการรับรอง)/,
    };
    ok(!CLINICAL[locale].test(body), `${where}: no clinical promises`);
    ok(new RegExp(`<link rel="canonical" href="${BASE}${intentPath(locale, key)}"`).test(html), `${where}: canonical URL`);
    for (const l of LOCALES)
      ok(html.includes(`hrefLang="${l}" href="${BASE}${intentPath(l, key)}"`), `${where}: hreflang ${l}`);
  }
}

console.log("AC2: sitemap.xml and llms.txt list each new page in every live language, and only those");
const sitemap = fs.readFileSync(path.join(APP, "sitemap.xml.body"), "utf8");
const llms = fs.readFileSync(path.join(process.cwd(), "public/llms.txt"), "utf8");
for (const key of INTENT_KEYS) {
  for (const locale of LOCALES) {
    const url = `${BASE}${intentPath(locale, key)}`;
    ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap lists ${url}`);
    ok(llms.includes(`(${url})`), `llms.txt lists ${url}`);
  }
  for (const locale of WAITING) {
    const url = `${BASE}${intentPath(locale, key)}`;
    ok(!sitemap.includes(url) && !llms.includes(url), `${url} waits for its native read`);
  }
}

console.log("AC3: each page's structured data is a valid WebPage with author Johannes");
for (const key of INTENT_KEYS) {
  for (const locale of LOCALES) {
    const where = `${key}/${locale}`;
    const html = builtHtml(locale, key);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    ok(blocks.length === 1, `${where}: one JSON-LD block`);
    let ld = {};
    try {
      ld = JSON.parse(blocks[0][1]);
    } catch {
      ok(false, `${where}: JSON-LD parses`);
      continue;
    }
    ok(ld["@context"] === "https://schema.org", `${where}: @context schema.org`);
    ok(ld["@type"] === "WebPage", `${where}: @type WebPage`);
    ok(ld.author && ld.author["@type"] === "Person" && ld.author.name === "Johannes Kagerer", `${where}: author is Johannes Kagerer`);
    ok(ld.author && ld.author.url === "https://johanneskagerer.de", `${where}: author url`);
    ok(ld.url === `${BASE}${intentPath(locale, key)}`, `${where}: url matches the page`);
    ok(ld.inLanguage === locale, `${where}: inLanguage ${locale}`);
    ok(ld.name === INTENT_COPY[key][locale].h1 && !!ld.description, `${where}: name and description`);
    for (const prop of Object.keys(ld)) ok(WEBPAGE_PROPS.has(prop), `${where}: ${prop} is a WebPage property`);
  }
}

if (failures) {
  console.error(`\n${failures} check(s) need a look.`);
  process.exit(1);
}
console.log(`\nAll search-intent checks hold: 2 pages × ${LOCALES.length} languages.`);

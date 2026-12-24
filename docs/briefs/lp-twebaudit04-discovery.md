# Discovery: search-intent pages, product screenshot, structured data, llms.txt

Board task `lp-twebaudit04` · site agenticjournaling.com · discovery run 9 Dec 2026 · branch off `dev`, PR into `dev`, Johannes promotes to `master`.

## 1. What exists today (read on `origin/dev` = `origin/master` = `06693ba`)

Good news first: half of this card is already live.

| Part of the card | State | Where |
|---|---|---|
| `llms.txt` | **Live on Prod.** PR #11 merged into dev on 14 Nov and has since been promoted; `dev` and `master` point to the same commit. | `public/llms.txt` |
| Structured data | **Live on Prod**, home page only: `WebSite` + `SoftwareApplication`, author Johannes, built from each locale's meta description. | `lib/chrome.ts:159-191`, rendered at `app/(locale)/[locale]/page.tsx:79-82` |
| Product screenshot | Open. The home page is text only: triad headline, lead, essay link, step-in button, the weeks list. No image anywhere in `public/`. | `app/(locale)/[locale]/page.tsx:36-77` |
| Search-intent pages | Open. Three routes per locale today: home, the essay (`what-is-agentic-journaling`), step-in. The essay is the only page that answers a "what is" search. | `lib/locale.ts:50-59`, `app/sitemap.ts` |
| Sitemap / robots | Sitemap lists home, step-in, essay in four locales; robots allows all. `/for-ai` is a plain-text page with `noindex` and sits in neither the sitemap nor `llms.txt`. | `app/sitemap.ts`, `app/robots.ts`, `app/for-ai/route.ts:31` |
| Outbound calls | Vercel Analytics is already in the layout; nothing new is planned. | `app/(locale)/[locale]/layout.tsx:56` |

**Tests today:** no unit tests, no Playwright, no GitHub Actions workflow. The one check is `scripts/check-essay-verbatim.mjs` (essay text stays verbatim). Vercel's preview build is the only automatic gate; previews are SSO-gated, so verification renders the same commit locally (`npm run build`, read `.next/server/app/<route>.html`).

## 2. User story

As a person searching for a gentle way to journal with my inner parts, I want to land on a page that answers my question and shows me what the app looks like, so that I understand on the first screen what agenticjournaling is and take the one clear next step: step in.

### Acceptance criteria (checkable on dev)

1. **Given** the home page on dev at 390 and 1440 px in EN, DE, ZH and TH, **when** it loads, **then** a real product screenshot sits within the first screen with alt text in that language, and the step-in button stays visible beside or below it.
2. **Given** a search-intent page on dev in any of the four languages, **when** I open it, **then** it answers its question in warm, affirmative words, links to the essay and ends with one step-in button.
3. **Given** `sitemap.xml` and `llms.txt` on dev, **when** I read them, **then** every new page appears there in all four languages.
4. **Given** the HTML of the home page and of each new page, **when** its structured data is validated, **then** it carries a valid schema.org type (home: `SoftwareApplication` with the screenshot as `screenshot`; new pages: `WebPage` with author Johannes).
5. **Given** dev before and after, **when** I compare the requests a page makes, **then** no new outbound call or tracking appears, and the screenshot shows sample words only.

## 3. COSMIC size: 16 CFP (M)

| Functional process | Data movements | CFP |
|---|---|---|
| Show the home page with the screenshot | E page request · R locale copy incl. alt text · R screenshot asset · X page with image | 4 |
| Describe the app with its screenshot (JSON-LD) | R screenshot URL · X structured data | 2 |
| Show a search-intent page (one template, all intents) | E page request · R page copy for the locale · X page · X structured data | 4 |
| List pages in the sitemap | E request · R route list (new slugs) · X sitemap | 3 |
| List pages in llms.txt | E request · R page list · X llms.txt | 3 |
| **Total** | | **16** |

Estimate for the whole requirement: about 4 active hours and 350k tokens (two build runs plus Johannes' copy read).

## 4. Risks

- **Real journal words in a screenshot.** A screenshot of the app could carry someone's own lines. It must show sample words only.
- **IFS wording.** A page aimed at "IFS journaling" searches can read as a therapy or certification claim. The site already says "IFS-inspired"; each intent page keeps that wording and stays in coaching and journaling language.
- **zh/th copy** needs a native read before it counts as done (AGENTS.md).
- **Images are placed as delivered.** The screenshot comes from Johannes; the run only resizes it.
- **Thin pages.** Several near-identical intent pages read as filler to search engines and to people. One or two pages with real substance serve better than many.
- **Shared stylesheet.** A layout change for the screenshot touches `globals.css`; every page that imports it gets a look at 390 and 1440.

## 5. Open questions for Johannes

1. **product** · llms.txt and the home structured data are already live on Prod (PR #11, promoted). Shall this card shrink to the two open parts, screenshot and search-intent pages? Draft: yes, and the card title follows.
2. **design** · Which app screen shall the screenshot show, and will you deliver it with sample words? Draft: the Room with a short sample conversation, phone frame, one image for all four languages with localized alt text.
3. **copy** · Which searches shall the new pages answer? Draft: two pages, "Journaling with your inner parts" and "An IFS-inspired journaling app", in your voice, zh/th with a native read.
4. **test** · The site has no Playwright and no CI workflow. Shall the checks per criterion be small node scripts on the built HTML (like the essay check), run in each build PR? Draft: yes, no new framework.

## 6. Split into work items

| Key | Title | AC | CFP | Deps | Agent | Standalone | Surfaces |
|---|---|---|---|---|---|---|---|
| i1 | Product screenshot on the home page | Screenshot in the first screen at 390/1440 in four languages with localized alt text · home JSON-LD names it as `screenshot` · no new outbound call, sample words only | 6 | none | cloud · Sonnet 5.5 · medium | yes | phone, desktop |
| i2 | Search-intent pages in four languages, listed in sitemap and llms.txt | Each page answers its question warmly, links the essay, ends with step-in · listed in sitemap and llms.txt in four languages · `WebPage` JSON-LD with author | 10 | none | cloud · Fable 5.2 · high | yes | phone, desktop |

## 7. Definition of Done scope

Risk **normal** (new pages and copy in four languages, no stored data).

- **on:** `privacy`: the screenshot shows sample words only, and no new outbound call joins the pages.
- **na:** `unit`: static pages and lists, no new logic; the per-criterion HTML checks cover them.

Everything else from normal stays: e2e (as node checks on the built HTML), ci (Vercel preview build green), review, integration, regression, surfaces, visual (390 and 1440), copy (four languages), a11y (alt text, contrast, touch size), tried, smoke.

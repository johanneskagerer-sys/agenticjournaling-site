# Discovery: agenticjournaling.com link-preview image

Board task `lp-r20261125ajogimg1` · discovery run 9 Dec 2026 · read on `dev` = `master` = `06693ba`.
Source brief: [`docs/BRIEFING-OG-IMAGE-THUMBNAIL.md`](../BRIEFING-OG-IMAGE-THUMBNAIL.md) (25 Nov). No product code changes in this PR.

## The main finding: the image is already built and live

The brief's whole build landed in PR #12 (`fix/og-image-thumbnail`, merged into `dev` 25 Nov, commit `1fc707b`) and went to `master` with a later promote. `dev` and `master` are the same commit today (`06693ba`), so the new image is what agenticjournaling.com serves in code.

What is still open is the brief's last acceptance criterion, the one that happens after the promote: one look that Prod serves the new PNG, a re-scrape in LinkedIn Post Inspector so new shares pick it up, and Johannes' own look at a real comment thumbnail. Nothing on the card or in the PR says that step was done.

## What exists today (file:line)

| Piece | Where | State |
|---|---|---|
| Image | `lib/opengraph-image.tsx:30-79` | Dark tile `#2F2F2F`, three 56 px dots (gap 28, logo × 7), wordmark "agenticjournaling" 64 px Newsreader in `#FAFAF8`, all inside the central 630×630 square |
| Exports | `lib/opengraph-image.tsx:7-9` | `alt` "agenticjournaling — Journal · Relate · Integrate", 1200×630, PNG (unchanged, as the brief asks) |
| Font | `lib/fonts/newsreader-og.ttf` (3.4 KB subset, OFL in `lib/fonts/OFL.txt`) | Read at build time, no runtime fetch (decision 5) |
| Route | `app/(locale)/[locale]/opengraph-image.tsx:3,6` | Re-export, `force-static`; all four locales and their child pages (`step-in`, `what-is-agentic-journaling`) share the one image |
| Metadata | `app/(locale)/[locale]/layout.tsx:25-35` | `metadataBase` agenticjournaling.com, title carries the triad, `openGraph.siteName`; no hard-coded `og:image`, no `twitter-image.*` anywhere |
| Evidence | `docs/evidence/og-image-thumbnail/` | Full render, 1.5:1 crop at 280 px, 1:1 crop at 190 px (from PR #12); contrast 12.81:1 |
| Old branch | `fix/opengraph-image-orphaned-by-root-split` (`dbbc86d`) | Already contained in `dev` and `master`, nothing to merge |

## Tests today

- No unit or E2E framework in this repo (`package.json` has `dev`, `build`, `start`, `lint` only) and no `.github/workflows`, so no CI runs on PRs here. Vercel builds each push.
- `scripts/check-essay-verbatim.mjs` guards the essay text; it does not touch the image.
- PR #12 measured the image by hand in a local build (bounding box, contrast, same sha256 on `/`, `/de`, `/zh`, `/th`).
- Previews are SSO-gated and the cloud cannot reach agenticjournaling.com (checked in this run: no response), so the Prod check runs on Johannes' Mac or browser.

## User story

As someone who first meets agenticjournaling through a shared link, I want the preview to show the three-dot mark and the name clearly, even as a small thumbnail, so that I recognise the app and feel welcome to take a look.

### Acceptance criteria (checked on Prod, since link previews need the public address; the local build in PR #12 was the dev check)

1. Given agenticjournaling.com on Prod, when its `og:image` and `twitter:image` are read on `/`, `/de`, `/zh` and `/th`, then all four point to the same image and it loads as a PNG with the dark tile.
2. Given LinkedIn Post Inspector, when agenticjournaling.com is re-scraped, then the inspector shows the dark tile with the three dots and "agenticjournaling".
3. Given a new LinkedIn comment carrying the link, when the small thumbnail shows on a phone, then the full mark and the full wordmark are visible and easy to read.
4. Given the link shared in a post on desktop, when the wide card shows, then the image sits calmly next to the title "Journal · Relate · Integrate" with every part of the mark in view.

## COSMIC size

| Functional process | Moves | CFP |
|---|---|---|
| Render the link-preview image | E image request · R font subset · X PNG | 3 |
| Offer preview tags on every locale page | E page request · R image route · X `og:image`/`twitter:image` tags | 3 |
| Refresh a platform's preview cache | E URL into Post Inspector · R tags from the site · X refreshed preview | 3 |

Total **9 CFP, S**. The first two (6 CFP) are delivered in PR #12; the third (3 CFP) is the remaining work.

## Risks

- **Built is not yet seen.** The value reaches people only once LinkedIn re-reads the page; until then old shares may keep the old pale preview. Comments already posted can keep it, which is expected.
- **Prod-only check.** The cloud cannot reach the live site, so the tag check and the re-scrape run from Johannes' side (Mac or browser). Post Inspector needs his LinkedIn sign-in.
- **Font subset is wordmark-only.** Any new text in the image needs a rebuilt subset (commands in PR #12).

## Open questions for Johannes

1. *(release)* The image is live in code since the November promote. Shall this card close once the Prod look and the LinkedIn re-scrape are done, with no new build?
2. *(test)* Will you re-scrape agenticjournaling.com in LinkedIn Post Inspector (it needs your sign-in) and look at one new comment thumbnail on your phone? A yes or a screenshot settles criteria 2 and 3.
3. *(design)* The brief left one door open: keep the dark ground `#2F2F2F`, or try the accent `#b47a5a` as ground? Dark is live today and reads at 12.81:1.

## Split into work items

| Key | Title | AC | CFP | Deps | Agent | Standalone | Surfaces |
|---|---|---|---|---|---|---|---|
| i1 | Prod look and LinkedIn re-scrape for the new preview | 1–4 above | 3 | none | Codex on the Mac, Sonnet 5.5, effort low (tag check by curl); re-scrape and phone look by Johannes | yes | phone, desktop |

One item is enough: no code changes. Owner of the manual step is Johannes (Post Inspector sign-in), written here so Prod does not look done before people see the new preview.

## Definition of Done scope

Risk **light**. Checks: surfaces (preview seen on phone and desktop), tried (Johannes' look at a real share), smoke (Prod serves the new PNG and the re-scrape shows it).
Not applicable: ci (no code change, and this repo has no CI; PR #12 built green), review (reviewed in PR #12 on 25 Nov), integration (already on `dev` and `master`, same commit).

## Estimate

Whole requirement: about 0.75 h (0.5 h built in PR #12, 0.25 h for the Prod look and re-scrape), small tokens for the remaining step.

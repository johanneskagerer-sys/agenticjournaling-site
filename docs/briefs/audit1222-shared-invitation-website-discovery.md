# Discovery: Step in says warmly that you bring your own AI key

Board task `audit1222-shared-invitation-website` · site agenticjournaling.com · 22 Dec 2026 · read on `origin/dev` = `d347b2b` · PR into `dev`, Johannes promotes to `master`. Wording only. Goes live together with the app card `audit1222-shared-invitation`.

> **Amendment 1, 22 Dec 2026, 08:20 UTC (Johannes): the app stays free at least until the end of March.** "Wir lassen die App free till end of March. Wir wollen ja noch mehr User zum Testen haben." And at 08:20: "At least till end of March." So no text names an end date. He carries the costs during that time.
>
> - **While the app is free, the site stays as it is.** "I carry the costs for now" and "A key of your own, or mine for now" are both true, on the page, in the mail and on the home page. Question 1 is answered by this: the sentence stays.
> - **The words in section 3 rest** until mid-March. They fit once the free time ends and people bring a key of their own; Johannes decides in mid-March whether and when.
> - **The site's other waiting work on `dev` is free to go live** at any promote. Question 2 falls away.
> - **To check for the free time:** the invitation token was planned with `--days 200` in July (`docs/DEPLOY-FIRSTMOVERS-AUTOSEND.md:16`, committed 7 July). Unless it was minted again since, it ends around late January 2027, before the end of March. The real date can only be read from `FIRST_MOVERS_TOKEN` in Vercel. A fresh token covers new mails; links already sent carry the old one.

## 1. What exists today

| Place | Today | Where |
|---|---|---|
| Step-in page, "What's inside" | "A key of your own, or mine for now – your choice, in settings." and its DE/ZH/TH siblings | `lib/stepIn.ts:65, 120, 175, 227`, rendered at `app/(locale)/[locale]/step-in/page.tsx:52-56` |
| Step-in page, intro | "I carry the costs for now and I am curious what it does for people – for people like you." | `lib/stepIn.ts:59, 114, 169, 221` |
| Invitation mail, "What's next?" | The same cost sentence. The mail does not mention a key. | `lib/stepIn.ts:100, 155, 208, 260`, rendered by `app/api/first-movers/invitation.ts` |
| Home page, "What I'd love to hear" | The same cost sentence, as its own copy | `lib/chrome.ts:44, 74, 104, 134`, rendered at `app/(locale)/[locale]/page.tsx:75` |

**Main finding: the promise stands in more places than the card names.** Beside the key line, "I carry the costs for now" appears on the step-in page, in the mail and on the home page, in four languages (12 strings). Next to "bring your own key" it reads as a second, different answer. It is Johannes's own sentence (`docs/BRIEFING-STEP-IN.md`, Amendment 1, 8 Nov), so the change is his call: question 1.

**What the app already does** (app repo, `origin/dev`): the guided key step greets a new person by default, on production too (`next.config.ts:84`, `src/components/KeySetup.tsx`). It walks through three steps and names Anthropic, OpenAI and Google (`src/lib/provider.ts:43`). So "you are shown how when you arrive" is already true. The key can also be added later in Settings, "Your AI key".

**Two words to keep honest.** The app tells people that the key lives in their browser and travels with their words to the service it came from (`keysetup.s4.helper`). So the new lines do not say that the key only ever stays on the device. "Miriam" is not introduced anywhere on the site, so the lines speak of the room.

**Tests today:** `e2e/` holds Playwright specs (390 and 1440 px) and one Node unit test; none covers the step-in page's words or the mail. The repo has no GitHub workflow; the checks are run by hand (`npm run build`, `npm run lint`, `e2e/`).

## 2. Story

As a person who asks to step in, I want to know warmly and early that I bring an AI key of my own, and where to get one, so that I arrive prepared and can begin at my own pace.

1. **Given** the step-in page in EN, DE, ZH or TH, **when** I read "What's inside", **then** it says that I bring an AI key of my own and am shown how on arrival, and no line offers Johannes's key.
2. **Given** I ask for an invitation in any of the four languages, **when** the mail arrives, **then** one warm line above the button says what to have ready and names where to create it (Anthropic, OpenAI, Google).
3. **Given** the step-in page, the mail and the home page, **when** I read them in any language, **then** none says that Johannes carries the costs, and "I am curious what it does for people" stays. *(rides on question 1)*
4. **Given** the new words, **when** I read them, **then** they are affirmative and name no amount, price or limit.
5. **Given** 390 px, 390 px with a notch (safe area) and 1440 px, **when** the page and the mail show the new lines, **then** each wraps cleanly with no new sideways scrolling, and the essay, the intent pages, the form and the footer stay as they are.

## 3. Proposed words

EN leads. ZH and TH are Claude's drafts and wait for a native read, as `AGENTS.md` asks.

**"What's inside" line** (replaces the key line)

| | |
|---|---|
| EN | An AI key of your own, which brings the room to life – you're shown how, step by step, when you arrive. |
| DE | Ein eigener KI-Schlüssel, der den Raum lebendig macht – wie das geht, erfährst du beim Ankommen, Schritt für Schritt. |
| ZH | 一把属于你自己的 AI 密钥，让房间有了生命——走进来时，会一步一步带你完成。 |
| TH | กุญแจ AI ของคุณเอง ที่ทำให้ห้องมีชีวิต — เมื่อคุณมาถึง จะมีคำแนะนำให้ทีละขั้น |

**Mail line** (new string `mail.key`, its own paragraph between `body2` and the button)

| | |
|---|---|
| EN | One thing to have ready: an AI key of your own. You create it with Anthropic, OpenAI or Google, and agenticjournaling shows you how, step by step, when you arrive. |
| DE | Eines kannst du schon bereithalten: deinen eigenen KI-Schlüssel. Du erstellst ihn bei Anthropic, OpenAI oder Google – und agenticjournaling zeigt dir beim Ankommen Schritt für Schritt, wie das geht. |
| ZH | 有一样东西可以先准备好：一把你自己的 AI 密钥。你可以在 Anthropic、OpenAI 或 Google 创建它——走进来时，agenticjournaling 会一步一步带你完成。 |
| TH | สิ่งหนึ่งที่เตรียมไว้ได้: กุญแจ AI ของคุณเอง คุณสร้างได้ที่ Anthropic, OpenAI หรือ Google — และเมื่อคุณมาถึง agenticjournaling จะพาคุณทำทีละขั้น |

**Cost sentence** (step-in intro, mail, home page; the text around it stays word for word)

| | Becomes |
|---|---|
| EN | I am curious what it does for people – for people like you. |
| DE | Ich bin neugierig, was es bei Menschen bewegt. Bei Menschen wie dir. |
| ZH | 我很好奇它会为人们带来什么。为像你这样的人。 |
| TH | ฉันอยากรู้ว่ามันทำอะไรให้ผู้คนบ้าง สำหรับคนอย่างคุณ |

## 4. Size: 9 CFP (S)

| Functional process | Data movements | CFP |
|---|---|---|
| Show the step-in page | E page request · R locale copy · X page | 3 |
| Send the invitation mail | E form details · R locale copy · X mail | 3 |
| Show the home page | E page request · R locale copy · X page | 3 |

Estimate: 0.5 h, 120k tokens.

## 5. Risks

- **Timing.** From the merge on, every promote of the site's `dev` carries these words. `dev` already holds five unpromoted feature merges (intent pages, Room screenshot, link preview, footer), so they travel together: question 2.
- **Invitations already sent** offer Johannes's key. The app card covers those people with its gentle key step; nothing on the site can change a sent mail.
- **Personal invitations** use Johannes's key and are sent by him, not by this form. The new mail line reaches only people with the shared invitation.
- **ZH and TH** wait for a native read.

## 6. Open questions

| # | Question | Category | Default reading | Window | Gate |
|---|---|---|---|---|---|
| 1 | May "I carry the costs for now" leave the step-in page, the mail and the home page along with the key line? | copy | Yes, in all three places and four languages; "I am curious what it does for people – for people like you" stays. | 22 Dec 12:30 UTC | no |
| 2 | Should the site's waiting work on `dev` (intent pages, Room screenshot, link preview, footer) go live together with this wording, right after app v1.77? | release | Yes: one site promote, by hand, right after v1.77 is live. This PR merges into `dev` for the look there. | 22 Dec 12:30 UTC | no |

The map, split and Definition of Done scope below are written on these defaults.

## 7. Split: one item

| Key | Title | CFP | Waits for | Agent | Standalone | Surfaces | Board file | Touches |
|---|---|---|---|---|---|---|---|---|
| i1 | Your own AI key, said warmly on the page and in the mail | 9 | – | Claude cloud, Sonnet 5.5, low | no (goes live with the app card) | phone, desktop | no: site copy and its tests only | `lib/stepIn.ts`, `lib/chrome.ts`, `app/api/first-movers/invitation.ts`, `e2e/step-in-key.spec.mjs`, `docs/BRIEFING-STEP-IN.md` |

Acceptance criteria of i1: the five in section 2.

Build notes:
- Add `key: string` to `StepInStrings["mail"]` and render it with `esc()` in the paragraph style of `body2`.
- Test the mail through the real route: start the site with a dummy `RESEND_API_KEY` and `FIRST_MOVERS_TOKEN`, and point `RESEND_BASE_URL` (read by the Resend SDK 6.17) at a local stand-in that captures the HTML. No real mail leaves.
- Record the change as Amendment 2 in `docs/BRIEFING-STEP-IN.md`, since Amendment 1 set the cost sentence.

## 8. Definition of Done scope

Risk **light** (copy only): ci, review, integration, surfaces, tried, smoke. Added: **e2e** (the words sit in a page and a mail that no test covers today), **visual** (longer lines at 390 and 1440 px), **copy** (four languages). Nothing taken out. Johannes reads the page and the mail on `dev` before the promote.

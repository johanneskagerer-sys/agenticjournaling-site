// The shared footer: four places, one thread (board lp-twebaudit07).
// Canonical block: johanneskagerer.de repo, docs/briefs/lp-twebaudit07-discovery.md §8.
// When a label or URL changes, it changes there first, then here.
// Plain .mjs so the e2e checks read the very same data the page renders.

/** Order and URLs, the same on every site. Names stay as they are in every language. */
export const SITES = [
  { name: "Johannes Kagerer", url: "https://johanneskagerer.de/" },
  { name: "Learning to Arrive", url: "https://learningtoarrive.com/" },
  { name: "Authentic Arriving", url: "https://authenticarriving.com/" },
  { name: "Agentic Journaling", url: "https://agenticjournaling.com/" },
];

/** On this site, Agentic Journaling is the current place. */
export const CURRENT = 3;

/**
 * Short lines and footer label per language. EN and DE are signed off (board, 9 Dec 2026).
 * ZH and TH are drafts with the same meaning, waiting for a native speaker's read
 * (AGENTS.md: zh/th strings need a native read before they count as done).
 * Until `approved` is true, those pages show the English lines, warm and complete.
 */
export const FAMILY = {
  en: { approved: true, label: "Four places, one thread", lines: ["person and author", "the memoir", "coaching signature", "the app"] },
  de: { approved: true, label: "Vier Orte, ein Faden", lines: ["Person und Autor", "das Memoir", "Coaching mit Handschrift", "die App"] },
  zh: { approved: false, label: "四个地方，一条线", lines: ["个人与作者", "回忆录", "教练对话", "应用"] },
  th: { approved: false, label: "สี่ที่ หนึ่งเส้นทาง", lines: ["บุคคลและผู้เขียน", "บันทึกความทรงจำ", "บทสนทนาโค้ชชิ่ง", "แอป"] },
};

/** The label and lines a page in this locale shows today. */
export function familyFor(locale) {
  const entry = FAMILY[locale];
  return entry && entry.approved ? entry : FAMILY.en;
}

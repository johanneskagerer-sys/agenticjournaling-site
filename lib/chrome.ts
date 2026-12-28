import type { Metadata } from "next";
import { localePath, hreflangAlternates, type Locale } from "@/lib/locale";

// Site chrome strings — homepage, nav, footer — in all four locales.
// DE copy is author-approved verbatim (docs/BRIEFING-SITE-CHROME-FOUR-LANGUAGES.md).
// ZH/TH are AI-drafted from the shipped essay's register and the app's zh/th
// dictionaries for shared terms, same practice as the app's own locales
// (agenticjournaling-app/src/lib/i18n/locale.ts) — first-run copy, native
// review still to come. "agenticjournaling" and "Learning to Arrive" are proper
// names and stay unmodified in every locale. Since 2026-11-08 the site speaks
// of a live product: no cohort, beta or First Movers (docs/BRIEFING-STEP-IN.md).

type Station = { title: string; body: string };

export type ChromeStrings = {
  metaTitle: string;
  metaDescription: string;
  triad: [string, string, string];
  lead: string;
  subline: string;
  essayLink: string;
  screenshotAlt: string;
  cta: string;
  openApp: string;
  invited: string;
  weeksHeading: string;
  weeksSub: string;
  stations: [Station, Station, Station];
  footerBornFrom: string;
};

const SCREENSHOT_ALT_EN =
  "The Room in agenticjournaling on a phone: a short sample conversation in which a person writes and one of their inner parts answers in its own voice.";

export const CHROME: Record<Locale, ChromeStrings> = {
  en: {
    metaTitle: "agenticjournaling — Journal · Relate · Integrate",
    metaDescription:
      "An AI-supported journaling practice where your inner parts speak in their own voice — helping you see, value, and integrate what lives inside you.",
    triad: ["Journal", "Relate", "Integrate"],
    lead: "Where your inner parts have agency — they meet what you journal, speak in their own voice, and come into relationship with you — helping you see, value and integrate what lives inside you.",
    subline: "Built to be inhabited, not subscribed to.",
    essayLink: "What is agentic journaling?",
    screenshotAlt: SCREENSHOT_ALT_EN,
    cta: "Step in",
    openApp: "Open app",
    invited: "Already invited?",
    weeksHeading: "What I’d love to hear",
    weeksSub:
      "agenticjournaling is young, and it’s yours to use – in your language, at your own pace. I carry the costs for now and I am curious what it does for people – for people like you.",
    stations: [
      {
        title: "First impressions",
        body: "What do you sense it’s about, and how it works? Where could it feel easier or clearer?",
      },
      {
        title: "Going deeper",
        body: "What are you starting to see in yourself? What do you find yourself wishing for? And how do the translations feel?",
      },
      {
        title: "Into real life",
        body: "Where did it meet a real decision? What shifted for you? Where should the method go next?",
      },
    ],
    footerBornFrom: "Born from",
  },
  de: {
    metaTitle: "agenticjournaling — Schreiben · Begegnen · Integrieren",
    metaDescription:
      "Eine KI-gestützte Journaling-Praxis, in der deine inneren Anteile mit eigener Stimme sprechen – und dir helfen zu sehen, zu würdigen und zu integrieren, was in dir lebt.",
    triad: ["Schreiben", "Begegnen", "Integrieren"],
    lead: "Wo deine inneren Anteile Handlungsraum haben — sie begegnen dem, was du schreibst, sprechen mit eigener Stimme und treten in Beziehung zu dir — damit du sehen, würdigen und integrieren kannst, was in dir lebt.",
    subline: "Gebaut, um bewohnt zu werden – ein Zuhause statt eines Abos.",
    essayLink: "Was ist agentic journaling?",
    screenshotAlt:
      "Der Room in agenticjournaling auf dem Handy: ein kurzes Beispielgespräch, in dem eine Person schreibt und einer ihrer inneren Anteile mit eigener Stimme antwortet.",
    cta: "Tritt ein",
    openApp: "App öffnen",
    invited: "Schon eingeladen?",
    weeksHeading: "Was ich gern von dir hören würde",
    weeksSub:
      "agenticjournaling ist jung – und es gehört dir: in deiner Sprache, in deinem Tempo. Die Kosten trage vorerst ich – und ich bin neugierig, was es bei Menschen bewegt. Bei Menschen wie dir.",
    stations: [
      {
        title: "Erster Eindruck",
        body: "Worum geht es deinem Gefühl nach – und wie funktioniert es? Wo könnte es sich leichter oder klarer anfühlen?",
      },
      {
        title: "Tiefer gehen",
        body: "Was beginnst du in dir zu sehen? Was wünschst du dir? Und wie fühlen sich die Übersetzungen an?",
      },
      {
        title: "Ins echte Leben",
        body: "Wo hat es eine echte Entscheidung berührt? Was hat sich für dich verändert? Wohin darf die Methode als Nächstes gehen?",
      },
    ],
    footerBornFrom: "Entstanden aus",
  },
  zh: {
    metaTitle: "agenticjournaling — 书写 · 相遇 · 整合",
    metaDescription:
      "一种由 AI 支持的书写练习，你的内在部分用自己的声音说话——帮助你看见、珍视并整合内心所拥有的一切。",
    triad: ["书写", "相遇", "整合"],
    lead: "你的内在部分在这里拥有能动性——它们回应你写下的文字，用自己的声音说话，并与你建立关系——帮助你看见、珍视并整合内心所拥有的一切。",
    subline: "生来是要被居住，而不是被订阅。",
    essayLink: "什么是 agentic journaling？",
    // Draft waiting for a native read, English until then: "手机上的 agenticjournaling 的 Room：一段简短的示例对话，一个人在书写，他内在的一个部分用自己的声音回应。"
    screenshotAlt: SCREENSHOT_ALT_EN,
    cta: "走进来",
    openApp: "打开应用",
    invited: "已经收到邀请？",
    weeksHeading: "我想听你说的",
    weeksSub:
      "agenticjournaling 还很年轻，而它属于你——用你的语言，按你的节奏。费用目前由我承担——我很好奇它会为人们带来什么。为像你这样的人。",
    stations: [
      {
        title: "第一印象",
        body: "你感觉它是关于什么、又是如何运作的？哪里可以变得更轻松或更清晰？",
      },
      {
        title: "深入一步",
        body: "你开始在自己身上看见什么？你发现自己在期望什么？这些“翻译”感觉如何？",
      },
      {
        title: "回到真实生活",
        body: "它在哪里触及了一个真实的决定？你身上发生了什么变化？这个方法接下来该走向哪里？",
      },
    ],
    footerBornFrom: "源自",
  },
  th: {
    metaTitle: "agenticjournaling — เขียน · พบกัน · หลอมรวม",
    metaDescription:
      "แนวปฏิบัติการเขียนบันทึกที่มี AI สนับสนุน ซึ่งส่วนต่าง ๆ ภายในตัวคุณพูดด้วยเสียงของตัวเอง — ช่วยให้คุณมองเห็น เห็นคุณค่า และหลอมรวมสิ่งที่มีชีวิตอยู่ภายในตัวคุณ",
    triad: ["เขียน", "พบกัน", "หลอมรวม"],
    lead: "ที่ซึ่งส่วนต่าง ๆ ภายในตัวคุณมีความเป็นผู้กระทำ — พวกเขาตอบรับสิ่งที่คุณเขียน พูดด้วยเสียงของตัวเอง และเข้าสู่ความสัมพันธ์กับคุณ — เพื่อช่วยให้คุณมองเห็น เห็นคุณค่า และหลอมรวมสิ่งที่มีชีวิตอยู่ภายในตัวคุณ",
    subline: "สร้างมาเพื่ออยู่อาศัย ไม่ใช่เพื่อสมัครสมาชิก",
    essayLink: "agentic journaling คืออะไร",
    // Draft waiting for a native read, English until then: "Room ของ agenticjournaling บนโทรศัพท์: บทสนทนาตัวอย่างสั้น ๆ ที่คนหนึ่งเขียน และส่วนหนึ่งในตัวเขาตอบด้วยเสียงของตัวเอง"
    screenshotAlt: SCREENSHOT_ALT_EN,
    cta: "ก้าวเข้ามา",
    openApp: "เปิดแอป",
    invited: "ได้รับคำเชิญแล้วใช่ไหม",
    weeksHeading: "สิ่งที่ฉันอยากฟังจากคุณ",
    weeksSub:
      "agenticjournaling ยังเยาว์วัย และมันเป็นของคุณ — ในภาษาของคุณ ตามจังหวะของคุณ ตอนนี้ฉันเป็นผู้รับผิดชอบค่าใช้จ่าย — และฉันอยากรู้ว่ามันทำอะไรให้ผู้คนบ้าง สำหรับคนอย่างคุณ",
    stations: [
      {
        title: "ความประทับใจแรก",
        body: "คุณรู้สึกว่ามันเกี่ยวกับอะไร และทำงานอย่างไร ตรงไหนที่อาจรู้สึกง่ายขึ้นหรือชัดเจนขึ้นได้บ้าง",
      },
      {
        title: "ลงลึกขึ้น",
        body: "คุณเริ่มเห็นอะไรในตัวเอง คุณพบว่าตัวเองปรารถนาอะไร แล้วการแปลความรู้สึกเหล่านั้นเป็นอย่างไรบ้าง",
      },
      {
        title: "สู่ชีวิตจริง",
        body: "มันไปแตะการตัดสินใจจริงตรงไหน อะไรเปลี่ยนไปสำหรับคุณ วิธีการนี้ควรไปทางไหนต่อ",
      },
    ],
    footerBornFrom: "ถือกำเนิดจาก",
  },
};

export function homeMetadata(locale: Locale): Metadata {
  const strings = CHROME[locale];
  return {
    title: strings.metaTitle,
    description: strings.metaDescription,
    alternates: {
      canonical: `https://agenticjournaling.com${localePath(locale, "home")}`,
      languages: hreflangAlternates("home"),
    },
  };
}

// Structured data for the homepage: the site and the app it presents. Uses the
// locale's own approved meta description — no new copy.
export function homeJsonLd(locale: Locale, shot?: { src: string } | null): string {
  const t = CHROME[locale];
  const base = "https://agenticjournaling.com";
  const url = `${base}${localePath(locale, "home")}`.replace(/\/$/, "") || base;
  const author = {
    "@type": "Person",
    name: "Johannes Kagerer",
    url: "https://johanneskagerer.de",
  };
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        name: "agenticjournaling",
        alternateName: "Agentic Journaling",
        url: base,
        inLanguage: locale,
        publisher: author,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${base}/#app`,
        name: "agenticjournaling",
        alternateName: "Agentic Journaling",
        applicationCategory: "LifestyleApplication",
        description: t.metaDescription,
        url,
        inLanguage: ["en", "de", "zh", "th"],
        author,
        ...(shot
          ? {
              screenshot: {
                "@type": "ImageObject",
                contentUrl: `${base}${shot.src}`,
                caption: t.screenshotAlt,
                inLanguage: locale,
              },
            }
          : {}),
      },
    ],
  });
}

import Link from "next/link";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { CHROME } from "@/lib/chrome";
import { localePath, hreflangAlternates, type Locale } from "@/lib/locale";
import { INTENT_COPY, intentJsonLd } from "@/lib/intentPages.mjs";

// One search-intent page (lp-twebaudit04-i2): answers its question in the
// essay's voice, links the essay, and ends with one step-in button.

export type IntentKey = "innerParts" | "ifsApp";

export function intentMetadata(locale: Locale, key: IntentKey): Metadata {
  const t = INTENT_COPY[key][locale];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `https://agenticjournaling.com${localePath(locale, key)}`,
      languages: hreflangAlternates(key),
    },
  };
}

export default function IntentPage({ locale, intent }: { locale: Locale; intent: IntentKey }) {
  const t = INTENT_COPY[intent][locale];
  const chrome = CHROME[locale];
  return (
    <>
      <main lang={locale} className="section-essay section-intent" data-intent={intent}>
        <article className="essay-container settle">
          <h1>{t.h1}</h1>
          <p>
            <em>{t.tagline}</em>
          </p>
          {t.sections.map((section, i) => (
            <section key={i}>
              {section.h2 ? <h2>{section.h2}</h2> : null}
              {section.paras.map((para, j) =>
                typeof para === "string" ? (
                  <p key={j}>{para}</p>
                ) : (
                  <p key={j}>
                    <strong>{para[0]}</strong> {para[1]}
                  </p>
                )
              )}
            </section>
          ))}
          <p className="intent-essay">
            {t.essayLead}{" "}
            <Link href={localePath(locale, "essay")}>{chrome.essayLink}</Link>
          </p>
          <div className="intent-cta">
            <p>{t.ctaLead}</p>
            <Link href={localePath(locale, "stepin")} className="cta-button">
              {chrome.cta}
            </Link>
          </div>
        </article>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: intentJsonLd(locale, intent) }}
      />
      <Footer locale={locale} />
    </>
  );
}

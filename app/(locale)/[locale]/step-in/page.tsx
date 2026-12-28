import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StepInForm from "@/components/StepInForm";
import Footer from "@/components/Footer";
import { CHROME } from "@/lib/chrome";
import { STEP_IN } from "@/lib/stepIn";
import { APP_URL, LOCALES, isLocale, localePath, hreflangAlternates, type Locale } from "@/lib/locale";

// The way in — one page, four locales (docs/BRIEFING-STEP-IN-FOUR-LANGUAGES.md).
// The form posts the locale along, so the invitation mail speaks it too.

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = STEP_IN[locale];
  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: `https://agenticjournaling.com${localePath(locale, "stepin")}`,
      languages: hreflangAlternates("stepin"),
    },
  };
}

export default async function StepIn({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = STEP_IN[locale];

  return (
    <>
      <main className="section-stepin">
        <div className="hero-light" aria-hidden="true" />
        <div className="stepin-stage">
          <header className="stepin-words settle">
            <h1 className="fm-heading">{t.heading}</h1>
            <p className="fm-intro">{t.intro}</p>
          </header>

          {/* The form comes right after the welcome, so on a phone it is one thumb away. */}
          <section className="stepin-form">
            <StepInForm locale={locale} lead={t.sub} />
            <p className="stepin-invited">
              {CHROME[locale].invited}{" "}
              <a href={APP_URL} className="quiet-link">
                {CHROME[locale].openApp}
              </a>
            </p>
          </section>

          <section className="stepin-inside">
            <h2 className="fm-inside-heading">{t.insideHeading}</h2>
            <ul className="fm-inside">
              {t.inside.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p className="fm-note">{t.note}</p>
            <p className="fm-sub">{t.formIntro}</p>
          </section>
        </div>
        <div className="hero-horizon" aria-hidden="true" />
      </main>

      <Footer locale={locale} />
    </>
  );
}

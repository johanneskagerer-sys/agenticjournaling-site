import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { CHROME, homeJsonLd, homeMetadata } from "@/lib/chrome";
import { LOCALES, isLocale, localePath, type Locale } from "@/lib/locale";
import { notFound } from "next/navigation";
import { roomShot } from "@/lib/screenshot";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return homeMetadata(locale);
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = CHROME[locale];
  const essayHref = localePath(locale, "essay");
  const shot = roomShot();

  return (
    <>
      <section className={`section-hero section-hero-aj${shot ? " has-shot" : ""}`}>
        {/* The family's one motif, warm light on a horizon (authenticarriving.com
            carries it as the arrival). In this room the app itself rises in it. */}
        <div className="hero-light" aria-hidden="true" />
        <div className="hero-stage">
          <div className="hero-container settle">
            <h1 className="heading-main">
              {t.triad[0]}
              <span className="dot"> · </span>
              {t.triad[1]}
              <span className="dot"> · </span>
              {t.triad[2]}
            </h1>
            <p className="paragraph-main">{t.lead}</p>
            <p className="paragraph-sub">{t.subline}</p>
            <div className="hero-actions">
              <Link href={localePath(locale, "stepin")} className="cta-button">
                {t.cta}
              </Link>
              <Link href={essayHref} className="quiet-link">
                {t.essayLink}
              </Link>
            </div>
          </div>
          {shot && (
            <figure className="hero-shot settle">
              <Image
                src={shot.src}
                alt={t.screenshotAlt}
                fill
                sizes="(min-width: 992px) 340px, 320px"
                fetchPriority="high"
                loading="eager"
                className="hero-shot-img"
              />
            </figure>
          )}
        </div>
        <div className="hero-horizon" aria-hidden="true" />
      </section>

      <section className="section-weeks">
        <div className="weeks-container">
          <h2 className="weeks-heading">{t.weeksHeading}</h2>
          <p className="weeks-sub">{t.weeksSub}</p>
          <ol className="weeks-list">
            {t.stations.map((station, i) => (
              <li className="weeks-item" key={station.title + i}>
                <span className="weeks-number">{i + 1}</span>
                <div className="weeks-body">
                  <h3 className="weeks-title">{station.title}</h3>
                  <p className="weeks-desc">{station.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="weeks-cta">
            <Link href={localePath(locale, "stepin")} className="cta-button">
              {t.cta}
            </Link>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeJsonLd(locale, shot) }}
      />
      <Footer locale={locale} />
    </>
  );
}

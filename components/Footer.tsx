import { CHROME } from "@/lib/chrome";
import type { Locale } from "@/lib/locale";
import { SITES, CURRENT, familyFor } from "@/lib/siteFamily.mjs";

export default function Footer({ locale = "en" }: { locale?: Locale }) {
  const family = familyFor(locale);
  return (
    <footer className="footer-simple">
      <div className="footer-links">
        <span>
          {CHROME[locale].footerBornFrom}{" "}
          <a
            href="https://learningtoarrive.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <em>Learning to Arrive</em>
          </a>
        </span>
      </div>
      {/* Shared footer: the four places (canonical block in the johanneskagerer.de brief lp-twebaudit07 §8).
          Plain links, same tab, no prefetch and no tracking: nothing loads until a visitor chooses. */}
      <nav className="site-family" aria-label={family.label}>
        <ul>
          {SITES.map((site, i) => (
            <li key={site.url}>
              {i === CURRENT ? (
                <span className="family-current" aria-current="true">
                  <span className="family-name">{site.name}</span>{" "}
                  <span className="family-line">{family.lines[i]}</span>
                </span>
              ) : (
                <a href={site.url}>
                  <span className="family-name">{site.name}</span>{" "}
                  <span className="family-line">{family.lines[i]}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <p>
        &copy; 2026{" "}
        <a href="https://johanneskagerer.de" target="_blank" rel="noopener">
          Johannes Kagerer
        </a>
      </p>
    </footer>
  );
}

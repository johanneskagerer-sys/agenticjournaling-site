import type { MetadataRoute } from "next";
import { LOCALES, localePath, routeLocales } from "@/lib/locale";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://agenticjournaling.com";
  const lastModified = new Date();

  const homeEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}${localePath(locale, "home")}`,
    lastModified,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
  }));

  const essayEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}${localePath(locale, "essay")}`,
    lastModified,
    changeFrequency: "yearly",
    priority: locale === "en" ? 0.7 : 0.6,
  }));

  const stepInEntries: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}${localePath(locale, "stepin")}`,
    lastModified,
    changeFrequency: "monthly",
    priority: locale === "en" ? 0.8 : 0.7,
  }));

  // Search-intent pages (lp-twebaudit04-i2), in every language that is live.
  const intentEntries: MetadataRoute.Sitemap = (["innerParts", "ifsApp"] as const).flatMap(
    (route) =>
      routeLocales(route).map((locale) => ({
        url: `${base}${localePath(locale, route)}`,
        lastModified,
        changeFrequency: "yearly" as const,
        priority: locale === "en" ? 0.7 : 0.6,
      }))
  );

  return [...homeEntries, ...stepInEntries, ...essayEntries, ...intentEntries];
}

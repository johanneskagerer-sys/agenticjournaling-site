import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  isLocale,
  acceptLanguageDefaultLocale,
  LOCALIZED_SLUGS,
  slugIsLive,
  type Locale,
} from "@/lib/locale";

// Locale routing for the homepage, the essay and /step-in (see
// docs/BRIEFING-SITE-CHROME-FOUR-LANGUAGES.md §4). Every locale, including
// en, is now served from app/(locale)/[locale]/ — there is no literal page
// at "/" or "/what-is-agentic-journaling" any more. This proxy (formerly
// "middleware" — renamed per Next.js 16 convention):
//  - resolves the visitor's locale (cookie, else Accept-Language, else en)
//  - for non-en: redirects "/" and "/what-is-agentic-journaling" to their
//    prefixed URL (a real, bookmarkable, crawlable address — the same pattern
//    /de /zh /th already use for the essay)
//  - for en: rewrites internally to /en... so the router resolves the page,
//    while the browser keeps the clean, unprefixed URL
//  - remembers the resolved locale in a cookie so it wins on return visits
//  - visiting a prefixed URL directly (switcher click or a shared link)
//    always refreshes the cookie to match — "direct links are always
//    respected as-is"

// The unprefixed slugs that live under app/(locale)/[locale]/ besides home.
const isLocalizedSlugPath = (pathname: string) =>
  LOCALIZED_SLUGS.some((slug) => pathname === `/${slug}`);
const isEnPrefixedPage = (pathname: string) =>
  pathname === "/en" || LOCALIZED_SLUGS.some((slug) => pathname === `/en/${slug}`);

function localeFromFirstSegment(pathname: string): Locale | null {
  const seg = pathname.split("/")[1];
  return isLocale(seg) ? seg : null;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // "/en" and "/en/<essay>" aren't canonical URLs — en lives unprefixed.
  // Redirect to the clean path and remember the explicit choice. Scoped to
  // just these two real pages (not a blanket "/en/" prefix strip): the
  // [locale] segment also generates its own per-locale metadata routes
  // (opengraph-image, twitter-image, ...) under "/en/...", and those must
  // resolve as-is — they have no unprefixed counterpart to redirect to.
  if (isEnPrefixedPage(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    const res = NextResponse.redirect(url, 307);
    res.cookies.set(LOCALE_COOKIE, "en", { path: "/", maxAge: LOCALE_COOKIE_MAX_AGE });
    return res;
  }

  const pathLocale = localeFromFirstSegment(pathname);

  // Explicit non-en visit (switcher click or a direct /de /zh /th link) —
  // always respected as-is; just remember it for next time.
  if (pathLocale) {
    // A page still waiting for its native read opens in English; the visitor's
    // language is remembered for every other page.
    const slug = pathname.split("/").slice(2).join("/");
    if (!slugIsLive(pathLocale, slug)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${slug}`;
      const res = NextResponse.redirect(url, 307);
      res.cookies.set(LOCALE_COOKIE, pathLocale, { path: "/", maxAge: LOCALE_COOKIE_MAX_AGE });
      return res;
    }
    const res = NextResponse.next();
    res.cookies.set(LOCALE_COOKIE, pathLocale, {
      path: "/",
      maxAge: LOCALE_COOKIE_MAX_AGE,
    });
    return res;
  }

  // Unprefixed request ("/" or "/what-is-agentic-journaling") — resolve from
  // the cookie, else Accept-Language.
  if (pathname === "/" || isLocalizedSlugPath(pathname)) {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const wanted: Locale = isLocale(cookieLocale)
      ? cookieLocale
      : acceptLanguageDefaultLocale(request.headers.get("accept-language"));
    const waiting = !slugIsLive(wanted, pathname.slice(1));
    const locale: Locale = waiting ? DEFAULT_LOCALE : wanted;

    if (locale !== DEFAULT_LOCALE) {
      const url = request.nextUrl.clone();
      url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
      const res = NextResponse.redirect(url, 307);
      res.cookies.set(LOCALE_COOKIE, locale, {
        path: "/",
        maxAge: LOCALE_COOKIE_MAX_AGE,
      });
      return res;
    }

    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    const res = NextResponse.rewrite(url);
    if (!isLocale(cookieLocale) && !waiting) {
      res.cookies.set(LOCALE_COOKIE, "en", { path: "/", maxAge: LOCALE_COOKIE_MAX_AGE });
    }
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};

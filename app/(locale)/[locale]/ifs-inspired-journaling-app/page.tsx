import { notFound } from "next/navigation";
import IntentPage, { intentMetadata } from "@/components/IntentPage";
import { isLocale, routeLocales } from "@/lib/locale";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routeLocales("ifsApp").map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || !routeLocales("ifsApp").includes(locale)) return {};
  return intentMetadata(locale, "ifsApp");
}

export default async function IfsInspiredJournalingApp({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || !routeLocales("ifsApp").includes(locale)) notFound();
  return <IntentPage locale={locale} intent="ifsApp" />;
}

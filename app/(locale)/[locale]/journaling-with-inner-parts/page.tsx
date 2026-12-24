import { notFound } from "next/navigation";
import IntentPage, { intentMetadata } from "@/components/IntentPage";
import { isLocale, routeLocales } from "@/lib/locale";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routeLocales("innerParts").map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || !routeLocales("innerParts").includes(locale)) return {};
  return intentMetadata(locale, "innerParts");
}

export default async function JournalingWithInnerParts({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || !routeLocales("innerParts").includes(locale)) notFound();
  return <IntentPage locale={locale} intent="innerParts" />;
}

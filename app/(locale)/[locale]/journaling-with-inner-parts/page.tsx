import { notFound } from "next/navigation";
import IntentPage, { intentMetadata } from "@/components/IntentPage";
import { LOCALES, isLocale } from "@/lib/locale";

export const dynamic = "force-static";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return intentMetadata(locale, "innerParts");
}

export default async function JournalingWithInnerParts({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <IntentPage locale={locale} intent="innerParts" />;
}

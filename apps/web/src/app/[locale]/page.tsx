import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ServiceCatalog } from "@/features/catalog/service-catalog";
import { routing } from "@/i18n/routing";

interface CatalogPageProps {
  params: Promise<{ locale: string }>;
}

export default async function CatalogPage({ params }: CatalogPageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return <ServiceCatalog />;
}

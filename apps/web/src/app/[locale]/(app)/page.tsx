import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ServiceCatalog } from "@/features/catalog/service-catalog";
import { ApiUnavailableError, serverApi } from "@/lib/api/server";

const CATALOG_PAGE_SIZE = 200;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: `${t("catalog.title")} — ${t("app.name")}` };
}

export default async function CatalogPage() {
  const api = await serverApi();
  const { data, response } = await api.GET("/services", {
    params: { query: { size: CATALOG_PAGE_SIZE } },
  });
  if (!data) {
    throw new ApiUnavailableError(response.status);
  }

  return <ServiceCatalog services={data.items} />;
}

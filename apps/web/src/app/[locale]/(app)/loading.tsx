import { getTranslations } from "next-intl/server";

export default async function CatalogLoading() {
  const t = await getTranslations("common");

  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">{t("loading")}</span>
      <div className="h-72 animate-pulse rounded-panel bg-border" />
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
        <div className="h-24 animate-pulse rounded-card bg-border" />
        <div className="h-24 animate-pulse rounded-card bg-border" />
        <div className="h-24 animate-pulse rounded-card bg-border" />
      </div>
    </div>
  );
}

import { useTranslations } from "next-intl";
import { serviceCodes } from "./service-codes";

export function ServiceCatalog() {
  const t = useTranslations("catalog");

  return (
    <section aria-labelledby="catalog-title">
      <h1 id="catalog-title" className="text-2xl font-semibold">
        {t("title")}
      </h1>
      <p className="mt-1 text-ink-muted">{t("subtitle")}</p>

      {serviceCodes.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed border-border bg-surface p-8 text-center text-ink-muted">
          {t("empty")}
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5">
          {serviceCodes.map((code) => (
            <li
              key={code}
              data-testid={`service-${code}`}
              className="flex flex-col rounded-lg border border-border bg-surface p-5"
            >
              <h2 className="text-base font-semibold">
                {t(`services.${code}.name`)}
              </h2>
              <p className="mt-2 flex-1 text-sm text-ink-muted">
                {t(`services.${code}.summary`)}
              </p>
              <span className="mt-4 text-sm font-medium text-brand">
                {t("open")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

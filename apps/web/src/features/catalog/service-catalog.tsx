"use client";

import { useTranslations } from "next-intl";
import type { Service } from "@/lib/api/types";
import { CatalogHero } from "./catalog-hero";
import { CatalogNotice } from "./catalog-notice";
import { CategoryFilter } from "./category-filter";
import { ServiceGroupSection } from "./service-group-section";
import { useCatalogFilter } from "./use-catalog-filter";

export function ServiceCatalog({ services }: { services: readonly Service[] }) {
  const t = useTranslations("catalog");
  const filter = useCatalogFilter(services);

  if (services.length === 0) {
    return (
      <CatalogNotice
        testId="catalog-no-access"
        title={t("noAccess.title")}
        hint={t("noAccess.hint")}
        headingLevel="h1"
      />
    );
  }

  return (
    <>
      <CatalogHero
        query={filter.query}
        onQueryChange={filter.setQuery}
        stats={{
          total: services.length,
          categories: filter.allGroups.length,
          available: services.filter((service) => service.available).length,
        }}
      />
      <div className="flex items-start gap-6">
        <CategoryFilter
          groups={filter.allGroups}
          total={services.length}
          selected={filter.categoryCode}
          onSelect={filter.setCategoryCode}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-7">
          <p
            aria-live="polite"
            data-testid="catalog-count"
            className="text-ink-muted"
          >
            {t("showing", { count: filter.visibleCount })}
          </p>
          {filter.visibleGroups.map((group) => (
            <ServiceGroupSection key={group.category.code} group={group} />
          ))}
          {filter.visibleCount === 0 && (
            <CatalogNotice
              testId="catalog-empty"
              title={t("empty.title")}
              hint={t("empty.hint")}
              headingLevel="p"
            >
              <button
                type="button"
                onClick={filter.reset}
                className="mt-4 h-target rounded-control border border-brand bg-surface px-4 font-semibold text-brand hover:bg-highlight"
              >
                {t("empty.reset")}
              </button>
            </CatalogNotice>
          )}
        </div>
      </div>
    </>
  );
}

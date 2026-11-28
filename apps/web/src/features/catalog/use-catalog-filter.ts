import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
import type { Service } from "@/lib/api/types";
import { groupByCategory, matchesQuery } from "./group-services";

export const ALL_CATEGORIES = "ALL";

export function useCatalogFilter(services: readonly Service[]) {
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [categoryCode, setCategoryCode] = useState(ALL_CATEGORIES);

  const allGroups = useMemo(() => groupByCategory(services), [services]);
  const visibleGroups = useMemo(
    () =>
      groupByCategory(
        services.filter(
          (service) =>
            (categoryCode === ALL_CATEGORIES ||
              service.category.code === categoryCode) &&
            matchesQuery(service, query, locale),
        ),
      ),
    [services, categoryCode, query, locale],
  );

  return {
    query,
    setQuery,
    categoryCode,
    setCategoryCode,
    allGroups,
    visibleGroups,
    visibleCount: visibleGroups.reduce(
      (count, group) => count + group.services.length,
      0,
    ),
    reset() {
      setQuery("");
      setCategoryCode(ALL_CATEGORIES);
    },
  };
}

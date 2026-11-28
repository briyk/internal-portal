import type { Locale } from "@/i18n/routing";
import type { Service, ServiceCategory } from "@/lib/api/types";
import { localize } from "@/lib/localized";

export interface ServiceGroup {
  category: ServiceCategory;
  services: Service[];
}

export function groupByCategory(services: readonly Service[]): ServiceGroup[] {
  const groups = new Map<string, ServiceGroup>();
  for (const service of services) {
    const existing = groups.get(service.category.code);
    if (existing) {
      existing.services.push(service);
    } else {
      groups.set(service.category.code, {
        category: service.category,
        services: [service],
      });
    }
  }
  return [...groups.values()];
}

export function matchesQuery(
  service: Service,
  query: string,
  locale: Locale,
): boolean {
  const needle = query.trim().toLocaleLowerCase(locale);
  if (!needle) {
    return true;
  }
  return [service.name, service.ownerDepartment, service.category.name].some(
    (text) => localize(text, locale).toLocaleLowerCase(locale).includes(needle),
  );
}

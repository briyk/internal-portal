import type { Service, ServicePage } from "@/lib/api/types";

const SORTS = ["category", "name", "-name"] as const;
type Sort = (typeof SORTS)[number];

export interface ServiceQuery {
  q: string;
  category: string | undefined;
  page: number;
  size: number;
  sort: Sort;
}

function readInteger(
  value: string | null,
  fallback: number,
  min: number,
  max: number,
): number | undefined {
  if (value === null) {
    return fallback;
  }
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= min && parsed <= max
    ? parsed
    : undefined;
}

function isSort(value: string): value is Sort {
  return SORTS.some((sort) => sort === value);
}

export function readServiceQuery(
  params: URLSearchParams,
): ServiceQuery | undefined {
  const q = params.get("q") ?? "";
  const category = params.get("category") ?? undefined;
  const page = readInteger(params.get("page"), 0, 0, Number.MAX_SAFE_INTEGER);
  const size = readInteger(params.get("size"), 50, 1, 200);
  const sort = params.get("sort") ?? "category";
  if (page === undefined || size === undefined || !isSort(sort)) {
    return undefined;
  }
  if (q.length > 100 || (category !== undefined && category.length > 50)) {
    return undefined;
  }
  return { q, category, page, size, sort };
}

function matches(service: Service, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) {
    return true;
  }
  return [service.name, service.category.name, service.ownerDepartment].some(
    (text) =>
      text.ar.toLowerCase().includes(needle) ||
      text.en.toLowerCase().includes(needle),
  );
}

function sorted(services: Service[], sort: Sort): Service[] {
  if (sort === "category") {
    return services;
  }
  const direction = sort === "name" ? 1 : -1;
  return [...services].sort(
    (first, second) => direction * first.name.en.localeCompare(second.name.en),
  );
}

export function pageOfServices(
  services: Service[],
  query: ServiceQuery,
): ServicePage {
  const filtered = sorted(
    services.filter(
      (service) =>
        (query.category === undefined ||
          service.category.code === query.category) &&
        matches(service, query.q),
    ),
    query.sort,
  );
  const start = query.page * query.size;
  return {
    items: filtered.slice(start, start + query.size),
    page: query.page,
    size: query.size,
    totalItems: filtered.length,
    totalPages: Math.ceil(filtered.length / query.size),
  };
}

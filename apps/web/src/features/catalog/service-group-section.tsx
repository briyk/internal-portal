import { useLocale } from "next-intl";
import { CalendarIcon } from "@/components/icons";
import { localize } from "@/lib/localized";
import type { ServiceGroup } from "./group-services";
import { ServiceCard } from "./service-card";

export function ServiceGroupSection({ group }: { group: ServiceGroup }) {
  const locale = useLocale();
  const headingId = `category-${group.category.code}`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3.5">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-item bg-night text-gold-200">
          <CalendarIcon />
        </span>
        <h2 id={headingId} className="text-xl font-bold">
          {localize(group.category.name, locale)}
        </h2>
        <span className="rounded-pill border border-border bg-surface px-2.5 font-latin text-label text-ink-muted">
          {group.services.length}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-3 3xl:grid-cols-4">
        {group.services.map((service) => (
          <ServiceCard key={service.code} service={service} />
        ))}
      </div>
    </section>
  );
}

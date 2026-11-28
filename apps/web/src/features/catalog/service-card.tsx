import { useLocale, useTranslations } from "next-intl";
import type { Service } from "@/lib/api/types";
import { localize } from "@/lib/localized";

export function ServiceCard({ service }: { service: Service }) {
  const t = useTranslations("catalog");
  const locale = useLocale();
  const name = localize(service.name, locale);

  return (
    <article
      data-testid={`service-${service.code}`}
      className="flex flex-col gap-2.5 rounded-card border border-border bg-surface px-4 py-3.5"
    >
      <h3 className="text-body font-bold">{name}</h3>
      <div className="mt-auto flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded-pill px-2.5 py-0.5 text-caption font-semibold ${
            service.available
              ? "bg-success-surface text-success"
              : "bg-pending-surface text-pending"
          }`}
        >
          {service.available ? t("available") : t("comingSoon")}
        </span>
        <span className="text-caption text-ink-muted">
          {localize(service.ownerDepartment, locale)}
        </span>
      </div>
    </article>
  );
}

import { useLocale, useTranslations } from "next-intl";
import { localize } from "@/lib/localized";
import type { ServiceGroup } from "./group-services";
import { ALL_CATEGORIES } from "./use-catalog-filter";

interface CategoryFilterProps {
  groups: readonly ServiceGroup[];
  total: number;
  selected: string;
  onSelect: (categoryCode: string) => void;
}

export function CategoryFilter({
  groups,
  total,
  selected,
  onSelect,
}: CategoryFilterProps) {
  const t = useTranslations("catalog");
  const locale = useLocale();
  const options = [
    { code: ALL_CATEGORIES, label: t("allCategories"), count: total },
    ...groups.map((group) => ({
      code: group.category.code,
      label: localize(group.category.name, locale),
      count: group.services.length,
    })),
  ];

  return (
    <div
      role="group"
      aria-label={t("categoriesLabel")}
      className="sticky top-0 flex w-category-filter shrink-0 flex-col gap-0.5 rounded-group border border-border bg-surface p-2.5"
    >
      <span className="px-3 py-1.5 text-caption font-semibold text-ink-muted">
        {t("categories")}
      </span>
      {options.map((option) => {
        const isPressed = option.code === selected;
        return (
          <button
            key={option.code}
            type="button"
            aria-pressed={isPressed}
            onClick={() => onSelect(option.code)}
            className={`flex min-h-target items-center gap-2 rounded-control px-3 text-sm ${
              isPressed
                ? "bg-highlight font-semibold text-brand"
                : "text-ink hover:bg-canvas"
            }`}
          >
            <span className="flex-1 text-start">{option.label}</span>
            <span className="font-latin text-caption text-ink-muted">
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

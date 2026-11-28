import { useTranslations } from "next-intl";
import { SearchIcon } from "@/components/icons";

interface CatalogHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  stats: { total: number; categories: number; available: number };
}

const statKeys = ["total", "categories", "available"] as const;

export function CatalogHero({ query, onQueryChange, stats }: CatalogHeroProps) {
  const t = useTranslations("catalog");

  return (
    <section className="relative overflow-hidden rounded-panel bg-night text-on-night">
      <div
        aria-hidden="true"
        className="hero-pattern absolute inset-y-0 end-0 w-2/5"
      />
      <div className="relative flex max-w-3xl flex-col gap-2.5 px-10 pt-9 pb-8">
        <span className="self-start rounded-pill bg-gold-400 px-3.5 py-0.5 text-label text-ink">
          {t("title")}
        </span>
        <h1 className="text-display">{t("headline")}</h1>
        <p className="text-base text-on-night-muted">{t("subtitle")}</p>
        <label
          htmlFor="service-search"
          className="mt-2 text-label text-on-night-muted"
        >
          {t("searchLabel")}
        </label>
        <div className="flex h-search items-center gap-2.5 rounded-item bg-surface px-4 text-ink-muted focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold-400">
          <SearchIcon />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t("searchPlaceholder")}
            className="min-w-0 flex-1 bg-transparent text-body text-ink outline-none"
          />
        </div>
      </div>
      <dl className="relative grid grid-cols-3 gap-6 bg-night-deep px-10 py-5">
        {statKeys.map((key, index) => (
          <div
            key={key}
            className={`flex flex-col-reverse gap-0.5 ${
              index > 0 ? "border-s border-night-line ps-6" : ""
            }`}
          >
            <dt className="text-label font-normal text-on-night-muted">
              {t(`stats.${key}`)}
            </dt>
            <dd
              data-testid={`stat-${key}`}
              className="font-latin text-stat text-gold-200"
            >
              {stats[key]}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

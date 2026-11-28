"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export function LocaleSwitcher() {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const target = locale === "ar" ? "en" : "ar";

  return (
    <Link
      href={pathname}
      locale={target}
      lang={target}
      aria-label={t("switchLabel")}
      className="flex h-target min-w-target items-center justify-center rounded-control border border-border bg-surface px-3 font-latin text-label text-ink hover:bg-canvas"
    >
      {t("switchTo")}
    </Link>
  );
}

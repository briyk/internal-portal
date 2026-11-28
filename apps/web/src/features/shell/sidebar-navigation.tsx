"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navigationItems } from "./navigation-items";

export function SidebarNavigation() {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("label")}
      className="border-e border-border bg-surface py-4"
    >
      <ul className="flex flex-col gap-1 px-2">
        {navigationItems.map(({ key, href }) => {
          const isActive = pathname === href;
          const label = t(key);
          return (
            <li key={key}>
              <Link
                href={href}
                title={label}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-target items-center gap-3 rounded-control px-3 text-sm font-medium ${
                  isActive
                    ? "bg-brand text-brand-ink"
                    : "text-ink-muted hover:bg-canvas hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="grid size-6 shrink-0 place-items-center rounded bg-canvas text-xs font-semibold text-ink"
                >
                  {label.charAt(0)}
                </span>
                <span className="hidden truncate xl:inline">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

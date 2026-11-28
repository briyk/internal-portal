"use client";

import { useTranslations } from "next-intl";
import { GridIcon } from "@/components/icons";
import { Link, usePathname } from "@/i18n/navigation";
import { navigationItems } from "./navigation-items";

const icons = { grid: GridIcon } as const;

export function SidebarNavigation({ collapsed }: { collapsed: boolean }) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("label")}
      className={`flex shrink-0 flex-col gap-0.5 overflow-y-auto border-e border-border bg-surface px-3 pt-4 pb-6 ${
        collapsed ? "w-sidebar-collapsed" : "w-sidebar"
      }`}
    >
      {!collapsed && (
        <span className="px-3 pb-1.5 text-caption font-semibold text-ink-muted">
          {t("myServices")}
        </span>
      )}
      {navigationItems.map(({ key, href, icon }) => {
        const isActive = pathname === href;
        const label = t(key);
        const ItemIcon = icons[icon];
        return (
          <Link
            key={key}
            href={href}
            title={label}
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
            className={`flex min-h-target items-center gap-3 rounded-control px-3 text-sm ${
              isActive
                ? "bg-highlight font-semibold text-brand"
                : "text-ink hover:bg-canvas"
            }`}
          >
            <ItemIcon />
            {!collapsed && <span className="truncate">{label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

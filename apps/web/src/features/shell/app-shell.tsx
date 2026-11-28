"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/brand-mark";
import { ChevronIcon } from "@/components/icons";
import { LogoutButton } from "@/features/auth/logout-button";
import { Link } from "@/i18n/navigation";
import type { User } from "@/lib/api/types";
import { LocaleSwitcher } from "./locale-switcher";
import { SidebarNavigation } from "./sidebar-navigation";
import { UserChip } from "./user-chip";

interface AppShellProps {
  user: User;
  children: ReactNode;
}

export function AppShell({ user, children }: AppShellProps) {
  const t = useTranslations();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-10 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-brand"
      >
        {t("common.skipToContent")}
      </a>
      <header className="border-b border-border bg-surface">
        <div className="h-1 bg-gold-500" />
        <div className="flex items-center gap-4 px-6 py-3">
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-expanded={!collapsed}
            aria-label={t("nav.toggle")}
            className="flex size-target items-center justify-center rounded-control border border-border-field bg-surface text-ink hover:bg-canvas"
          >
            <ChevronIcon
              className={`size-5 ${collapsed ? "rtl:-scale-x-100" : "ltr:-scale-x-100"}`}
            />
          </button>
          <Link href="/" className="flex items-center gap-3 text-ink">
            <BrandMark
              label={t("app.logoLabel")}
              className="flex size-target shrink-0 items-center justify-center rounded-control bg-night"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-bold">{t("app.name")}</span>
              <span className="font-latin text-caption text-ink-muted">
                {t("app.latinName")}
              </span>
            </span>
          </Link>
          <div className="ms-auto flex items-center gap-2">
            <LocaleSwitcher />
            <UserChip user={user} />
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <SidebarNavigation collapsed={collapsed} />
        <main
          id="main-content"
          className="min-w-0 flex-1 overflow-y-auto px-8 pt-7 pb-12"
        >
          <div className="mx-auto flex w-full max-w-content flex-col gap-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

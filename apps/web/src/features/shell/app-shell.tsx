import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./locale-switcher";
import { SidebarNavigation } from "./sidebar-navigation";

export function AppShell({ children }: { children: ReactNode }) {
  const t = useTranslations("app");

  return (
    <div className="grid min-h-screen grid-cols-[var(--spacing-sidebar-collapsed)_1fr] grid-rows-[var(--spacing-header)_1fr] xl:grid-cols-[var(--spacing-sidebar)_1fr]">
      <header className="col-span-2 flex items-center justify-between border-b border-border border-t-4 border-t-gold-500 bg-surface px-4 2xl:px-6">
        <span className="text-lg font-semibold text-brand">{t("name")}</span>
        <LocaleSwitcher />
      </header>
      <SidebarNavigation />
      <main className="min-w-0 overflow-x-hidden px-6 py-6 2xl:px-10 2xl:py-8">
        <div className="mx-auto w-full max-w-(--container-content)">
          {children}
        </div>
      </main>
    </div>
  );
}

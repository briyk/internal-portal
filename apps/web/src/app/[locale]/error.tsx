"use client";

import { useTranslations } from "next-intl";

export default function LocaleError({ reset }: { reset: () => void }) {
  const t = useTranslations("common.error");

  return (
    <main className="flex min-h-screen items-center justify-center p-8">
      <div
        role="alert"
        className="flex max-w-login-card flex-col items-center gap-2 rounded-card border border-border bg-surface p-8 text-center"
      >
        <h1 className="text-h2">{t("title")}</h1>
        <p className="text-ink-muted">{t("hint")}</p>
        <button
          type="button"
          onClick={reset}
          className="mt-3 h-target rounded-control bg-brand px-5 font-semibold text-brand-ink hover:bg-brand-pressed"
        >
          {t("retry")}
        </button>
      </div>
    </main>
  );
}

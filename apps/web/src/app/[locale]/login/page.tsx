import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getCurrentUser } from "@/features/auth/current-user";
import { LoginAside } from "@/features/auth/login-aside";
import { LoginForm } from "@/features/auth/login-form";
import { LocaleSwitcher } from "@/features/shell/locale-switcher";
import { redirect } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();
  return { title: `${t("login.title")} — ${t("app.name")}` };
}

export default async function LoginPage() {
  if (await getCurrentUser()) {
    return redirect({ href: "/", locale: await getLocale() });
  }
  const t = await getTranslations("login");

  return (
    <div className="flex min-h-screen flex-wrap">
      <LoginAside />
      <main className="flex flex-1 basis-login-main flex-col gap-6 px-12 py-8">
        <div className="flex justify-end">
          <LocaleSwitcher />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex w-full max-w-login-card flex-col gap-5 rounded-card border border-border bg-surface p-8">
            <div>
              <h2 className="text-title">{t("title")}</h2>
              <p className="mt-1 text-sm text-ink-muted">{t("subtitle")}</p>
            </div>
            <LoginForm />
          </div>
        </div>
        <p className="text-center text-label font-normal text-ink-muted">
          {t("copyright", { year: new Date().getFullYear() })}
        </p>
      </main>
    </div>
  );
}

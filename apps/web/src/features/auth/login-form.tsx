"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { browserApi } from "@/lib/api/browser";

const KNOWN_ERRORS = [
  "REQUIRED",
  "VALIDATION_FAILED",
  "INVALID_CREDENTIALS",
  "UNEXPECTED",
] as const;
type LoginError = (typeof KNOWN_ERRORS)[number];

const fieldClass =
  "h-field rounded-control border border-border-field bg-surface px-3.5 text-sm text-ink aria-invalid:border-danger";

function toLoginError(code: string | undefined): LoginError {
  return KNOWN_ERRORS.find((known) => known === code) ?? "UNEXPECTED";
}

async function requestLogin(
  username: string,
  password: string,
): Promise<LoginError | undefined> {
  try {
    const { error, response } = await browserApi.POST("/auth/login", {
      body: { username, password },
    });
    return response.ok ? undefined : toLoginError(error?.code);
  } catch {
    return "UNEXPECTED";
  }
}

export function LoginForm() {
  const t = useTranslations("login");
  const router = useRouter();
  const [error, setError] = useState<LoginError>();
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (!username || !password) {
      setError("REQUIRED");
      return;
    }

    setIsPending(true);
    setError(undefined);
    const failure = await requestLogin(username, password);
    if (failure) {
      setError(failure);
      setIsPending(false);
      return;
    }
    router.replace("/");
    router.refresh();
  }

  const describedBy = error ? "login-error" : undefined;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="username" className="text-sm font-semibold">
          {t("username")}
        </label>
        <input
          id="username"
          name="username"
          type="text"
          dir="ltr"
          required
          autoComplete="username"
          placeholder={t("usernamePlaceholder")}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${fieldClass} text-start`}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-semibold">
          {t("password")}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={fieldClass}
        />
      </div>
      {error && (
        <p
          id="login-error"
          role="alert"
          className="rounded-control border border-danger bg-danger-surface px-3.5 py-2.5 text-sm text-danger"
        >
          {t(`errors.${error}`)}
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="flex min-h-field items-center justify-center rounded-control bg-brand font-semibold text-brand-ink hover:bg-brand-pressed disabled:opacity-60"
      >
        {isPending ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}

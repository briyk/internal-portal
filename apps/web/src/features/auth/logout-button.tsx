"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { SignOutIcon } from "@/components/icons";
import { useRouter } from "@/i18n/navigation";
import { browserApi } from "@/lib/api/browser";

async function requestLogout(): Promise<boolean> {
  try {
    const { response } = await browserApi.POST("/auth/logout");
    return response.ok;
  } catch {
    return false;
  }
}

export function LogoutButton() {
  const t = useTranslations("auth");
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  async function handleLogout() {
    setIsPending(true);
    setHasFailed(false);
    if (!(await requestLogout())) {
      setHasFailed(true);
      setIsPending(false);
      return;
    }
    router.replace("/login");
    router.refresh();
  }

  return (
    <>
      {hasFailed && (
        <span role="alert" className="text-caption text-danger">
          {t("signOutFailed")}
        </span>
      )}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isPending}
        aria-label={t("signOut")}
        title={t("signOut")}
        className="flex size-target items-center justify-center rounded-control border border-border bg-surface text-ink hover:bg-canvas disabled:opacity-60 rtl:-scale-x-100"
      >
        <SignOutIcon />
      </button>
    </>
  );
}

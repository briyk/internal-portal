import type { ReactNode } from "react";
import { getLocale } from "next-intl/server";
import { getCurrentUser } from "@/features/auth/current-user";
import { AppShell } from "@/features/shell/app-shell";
import { redirect } from "@/i18n/navigation";

export default async function AuthenticatedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) {
    return redirect({ href: "/login", locale: await getLocale() });
  }
  return <AppShell user={user}>{children}</AppShell>;
}

import { useLocale } from "next-intl";
import type { User } from "@/lib/api/types";
import { initialsOf, localize } from "@/lib/localized";

export function UserChip({ user }: { user: User }) {
  const locale = useLocale();
  const name = localize(user.displayName, locale);

  return (
    <div
      data-testid="current-user"
      className="flex items-center gap-2.5 rounded-item border border-border py-1 ps-1 pe-3"
    >
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-ink"
      >
        {initialsOf(name)}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-label">{name}</span>
        <span className="text-micro text-ink-muted">
          {localize(user.jobTitle, locale)}
        </span>
      </span>
    </div>
  );
}

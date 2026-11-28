import type { ReactNode } from "react";

interface CatalogNoticeProps {
  testId: string;
  title: string;
  hint: string;
  headingLevel: "h1" | "p";
  role?: "alert";
  children?: ReactNode;
}

export function CatalogNotice({
  testId,
  title,
  hint,
  headingLevel: Heading,
  role,
  children,
}: CatalogNoticeProps) {
  return (
    <div
      data-testid={testId}
      role={role}
      className="rounded-group border border-dashed border-border-field bg-surface px-6 py-10 text-center"
    >
      <Heading className="text-lg font-bold">{title}</Heading>
      <p className="mt-1 text-ink-muted">{hint}</p>
      {children}
    </div>
  );
}

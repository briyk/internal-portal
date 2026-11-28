import type { Locale } from "@/i18n/routing";
import type { LocalizedText } from "@/lib/api/types";

export function localize(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join(" ");
}

"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LOCALE_TAGS, localeForPath, type Locale } from "@/lib/i18n/locale";

/** The locale of the page a client component renders on, read from the path. */
export function useLocale(): Locale {
  return localeForPath(usePathname() ?? "/");
}

/**
 * One root layout serves both languages, so <html lang> is chosen from the path. Every page is
 * prerendered with its own pathname, so the HTML for /jp/ already says lang="ja" before any script.
 */
export function LocaleHtml({ className, children }: { className?: string; children: ReactNode }) {
  const locale = useLocale();
  return (
    <html lang={LOCALE_TAGS[locale]} className={className} suppressHydrationWarning>
      {children}
    </html>
  );
}

/** Renders one of two subtrees by the path's locale. */
export function LocaleSlot({ en, ja }: { en: ReactNode; ja: ReactNode }) {
  return useLocale() === "ja" ? ja : en;
}

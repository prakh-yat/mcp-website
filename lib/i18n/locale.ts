/**
 * The site's two languages. English is served at the root, Japanese under /jp/.
 * The path prefix is "jp" (the Japanese keyword plan set it); the language tag is "ja",
 * which is what <html lang>, hreflang and Open Graph expect.
 */
export type Locale = "en" | "ja";

export const JA_PREFIX = "/jp";
export const LOCALE_TAGS: Record<Locale, string> = { en: "en", ja: "ja" };
export const OG_LOCALES: Record<Locale, string> = { en: "en_US", ja: "ja_JP" };

export function localeForPath(pathname: string | null | undefined): Locale {
  if (!pathname) return "en";
  return pathname === JA_PREFIX || pathname.startsWith(`${JA_PREFIX}/`) ? "ja" : "en";
}

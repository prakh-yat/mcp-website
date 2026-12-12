import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site";
import { localeForPath, OG_LOCALES, type Locale } from "./i18n/locale";
import { routePairFor } from "./i18n/routes";

export const abs = (p: string) => `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`;
export const organization = {
  "@type": "Organization", "@id": abs("/#organization"), name: "Awwtomation", url: SITE_URL,
  logo: { "@type": "ImageObject", url: abs("/favicon.png"), width: 512, height: 512 }
};

export const socialImage = {
  url: abs("/awwtomation-mcp.png"), width: 1200, height: 630, type: "image/png",
  alt: "Awwtomation hosted MCP servers for business tools"
};

/**
 * hreflang for a path: both pages of a language pair (English is x-default), or the Japanese page
 * alone when it has no English twin. English pages with no Japanese twin get none.
 */
export function languagesFor(path: string): Record<string, string> | undefined {
  const pair = routePairFor(path);
  if (pair) return { en: abs(pair.en), ja: abs(pair.ja), "x-default": abs(pair.en) };
  return localeForPath(path) === "ja" ? { ja: abs(path) } : undefined;
}

export function meta({ title, description, path, noTitleSuffix, keywords, article }: { title: string; description: string; path: string; noTitleSuffix?: boolean; keywords?: string[]; article?: { published: string; modified: string; section?: string } }): Metadata {
  // Keep the subject intact when adding a second brand mention would crowd it out.
  const subject = title.replace(/\s*[|·]\s*Awwtomation( MCP)?$/, "").trim();
  const branded = `${subject} | Awwtomation`;
  const full = noTitleSuffix || /\bAwwtomation\b/i.test(subject) || branded.length > 60 ? subject : branded;
  const t = { absolute: full };
  const locale: Locale = localeForPath(path);
  const languages = languagesFor(path);
  const loc = { locale: OG_LOCALES[locale], ...(routePairFor(path) ? { alternateLocale: [OG_LOCALES[locale === "ja" ? "en" : "ja"]] } : {}) };
  const og = article
    ? { title: full, description, url: abs(path), siteName: SITE_NAME, type: "article" as const, ...loc, publishedTime: article.published, modifiedTime: article.modified, ...(article.section ? { section: article.section } : {}) }
    : { title: full, description, url: abs(path), siteName: SITE_NAME, type: "website" as const, ...loc };
  return {
    title: t, description, ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical: abs(path), ...(languages ? { languages } : {}) },
    openGraph: { ...og, images: [socialImage] },
    twitter: { card: "summary_large_image", title: full, description, images: [socialImage] }
  };
}
/** Describe the directory and the editorial guide within it as separate entities. */
export function guideDirectoryLd(path: string, name: string, items: { name: string; path: string }[], headline: string, id: string) {
  const url = abs(path);
  const guide = `${url}#${id}`;
  return [
    {
      "@context": "https://schema.org", "@type": "CollectionPage", "@id": url, url, name,
      hasPart: { "@id": guide },
      mainEntity: {
        "@type": "ItemList", numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: abs(item.path) }))
      }
    },
    {
      "@context": "https://schema.org", "@type": "Article", "@id": guide, url: guide, headline,
      isPartOf: { "@id": url }, inLanguage: "en", image: socialImage.url,
      author: organization
    }
  ];
}

export const crumbsLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: abs(x.path) }))
});
export const faqLd = (faq: { q: string; a: string }[]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
});

/** HowTo for a setup page: one step per numbered step on the page. */
export const howToLd = ({ name, description, path, steps, lang }: { name: string; description: string; path: string; steps: { title: string; text: string }[]; lang?: string }) => ({
  "@context": "https://schema.org", "@type": "HowTo", name, description, url: abs(path), ...(lang ? { inLanguage: lang } : {}),
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text }))
});

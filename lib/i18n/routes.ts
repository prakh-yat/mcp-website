/**
 * Every English page that has a Japanese version, and where that version lives.
 * One list feeds hreflang (lib/seo.ts), the sitemap, the language switch and the link
 * rewriting in Japanese copy, so the two languages cannot disagree about which pages pair up.
 * The Japanese paths follow the Japanese keyword plan, so they do not mirror the English tree
 * (/mcp-servers/shopify/ pairs with /jp/shopify-mcp/). Paths are slashed, as the site serves them.
 */
export type RoutePair = { en: string; ja: string };

/** English connector slug -> the Japanese page's slug (without "-mcp"). */
export const JA_CONNECTORS = {
  shopify: "shopify",
  hubspot: "hubspot",
  "google-analytics-4": "ga4",
  "google-search-console": "search-console",
  "google-ads": "google-ads",
  "meta-ads": "meta-ads",
  klaviyo: "klaviyo",
  mixpanel: "mixpanel",
  gmail: "gmail",
  slack: "slack",
  notion: "notion",
  figma: "figma",
  github: "github",
  n8n: "n8n"
} as const;
export type JaConnectorSlug = keyof typeof JA_CONNECTORS;
export const jaConnectorPath = (enSlug: JaConnectorSlug) => `/jp/${JA_CONNECTORS[enSlug]}-mcp/`;
export const isJaConnector = (slug: string): slug is JaConnectorSlug => slug in JA_CONNECTORS;

/** English blog slug -> Japanese blog slug. */
export const JA_BLOG_SLUGS = {
  "what-is-mcp": "what-is-mcp",
  "what-is-an-mcp-server": "what-is-mcp-server",
  "model-context-protocol": "how-mcp-works",
  "mcp-vs-api": "mcp-vs-api",
  "best-mcp-servers": "best-mcp-servers",
  "mcp-security-best-practices": "mcp-security",
  "how-to-connect-claude-to-business-tools": "claude-mcp-setup",
  "how-to-connect-chatgpt-to-business-tools": "chatgpt-mcp-setup"
} as const;

/** AI client slug -> Japanese page. */
export const JA_CLIENTS = { "claude-desktop": "/jp/claude-mcp/", chatgpt: "/jp/chatgpt-mcp/" } as const;
export type JaClientSlug = keyof typeof JA_CLIENTS;

export const ROUTE_PAIRS: readonly RoutePair[] = [
  { en: "/", ja: "/jp/" },
  { en: "/pricing/", ja: "/jp/mcp-pricing/" },
  { en: "/mcp-servers/", ja: "/jp/mcp-integration/" },
  { en: "/blog/", ja: "/jp/blog/" },
  ...Object.entries(JA_CLIENTS).map(([en, ja]) => ({ en: `/ai-clients/${en}/`, ja })),
  ...(Object.keys(JA_CONNECTORS) as JaConnectorSlug[]).map((slug) => ({ en: `/mcp-servers/${slug}/`, ja: jaConnectorPath(slug) })),
  ...Object.entries(JA_BLOG_SLUGS).map(([en, ja]) => ({ en: `/blog/${en}/`, ja: `/jp/blog/${ja}/` }))
];

/** Japanese posts written for Japanese queries, with no English twin. */
export const JA_ONLY_BLOG_SLUGS = [
  "what-is-mcp-integration",
  "mcp-vs-rag",
  "mcp-ai-agents",
  "how-to-use-mcp",
  "claude-code-mcp",
  "codex-mcp-setup",
  "gemini-mcp",
  "dify-mcp",
  "mcp-remote",
  "how-to-build-mcp-server",
  "best-mcp-servers-for-claude",
  "freee-mcp",
  "backlog-mcp",
  "kintone-mcp-server",
  "money-forward-mcp",
  "sansan-mcp",
  "aws-mcp",
  "notebooklm-mcp"
] as const;

/** Japanese pages with no English twin: hreflang names only the Japanese page. */
export const JA_ONLY_PATHS: readonly string[] = ["/jp/mcp-server/", ...JA_ONLY_BLOG_SLUGS.map((s) => `/jp/blog/${s}/`)];

/** The order the Japanese blog hub and its menus list categories in. */
export const JA_BLOG_CATEGORIES = ["MCPの基本", "使い方", "ツール別ガイド", "比較・選び方", "セキュリティ"] as const;

function slashed(path: string) {
  const [pathname = "/"] = path.split(/[?#]/, 1);
  const lead = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return lead.endsWith("/") ? lead : `${lead}/`;
}

export const routePairFor = (path: string) => {
  const p = slashed(path);
  return ROUTE_PAIRS.find((x) => x.en === p || x.ja === p);
};
export const jaPathFor = (enPath: string) => ROUTE_PAIRS.find((x) => x.en === slashed(enPath))?.ja;
export const enPathFor = (jaPath: string) => ROUTE_PAIRS.find((x) => x.ja === slashed(jaPath))?.en;

/** A link written for the English site, pointed at its Japanese page when there is one. */
export function localizeHref(href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const i = href.indexOf("#");
  const path = i === -1 ? href : href.slice(0, i);
  const hash = i === -1 ? "" : href.slice(i);
  const ja = jaPathFor(path);
  return ja ? `${ja}${hash}` : href;
}

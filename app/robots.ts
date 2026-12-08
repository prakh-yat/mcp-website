import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { NOINDEX } from "@/lib/site";
export const dynamic = "force-static";

/**
 * Every crawler is welcome: search engines, AI assistants and their search
 * indexes, and archivers. "*" already allows them all; the named ones are listed
 * too, because some bots only read their own group and some audits look for it.
 */
const NAMED_BOTS = [
  // Search engines
  "Googlebot", "Bingbot", "DuckDuckBot", "Applebot", "YandexBot", "Baiduspider", "Slurp",
  // AI assistants, their search indexes and training crawlers
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "anthropic-ai",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Amazonbot", "meta-externalagent",
  "Bytespider", "CCBot", "cohere-ai", "MistralAI-User", "DuckAssistBot"
];

export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots["rules"] = [{ userAgent: "*", allow: "/" }, ...NAMED_BOTS.map((bot) => ({ userAgent: bot, allow: "/" }))];
  // While a build is hidden (SITE_NOINDEX=true) crawling stays allowed, so bots can read the noindex.
  return NOINDEX ? { rules } : { rules, sitemap: abs("/sitemap.xml") };
}

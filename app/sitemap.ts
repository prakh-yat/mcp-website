import type { MetadataRoute } from "next";
import { aiClients, guides, industries, servers, stacks } from "@/lib/data";
import { docs } from "@/lib/content";
import { LEGAL_DOCS } from "@/lib/legal";
import { abs, languagesFor } from "@/lib/seo";
import { JA_CLIENTS, jaConnectorPath } from "@/lib/i18n/routes";
import { jaServerSlugs } from "@/lib/i18n/ja/data";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-06");
  /** Every page that has a twin in the other language lists both, so search engines pair them. */
  const alt = (p: string) => {
    const languages = languagesFor(p);
    return languages && Object.keys(languages).length > 1 ? { alternates: { languages } } : {};
  };
  const u = (p: string, priority = 0.6, lastModified = now) => ({ url: abs(p), lastModified, priority, ...alt(p) });
  const ja = new Date("2026-12-08");
  return [
    u("/", 1), u("/mcp-servers/", 0.9), u("/ai-clients/", 0.9), u("/setup-guides/", 0.8), u("/industries/", 0.7), u("/pricing/", 0.8), u("/blog/", 0.7), u("/compare/", 0.7), u("/alternatives/", 0.7), u("/faq/", 0.5), u("/about/", 0.4), u("/contact/", 0.4), u("/request-integration/", 0.4), u("/legal/", 0.2),
    ...stacks().map((s) => u(`/mcp-servers/${s.slug}/`, 0.8)),
    ...servers().map((s) => u(`/mcp-servers/${s.slug}/`, 0.8)),
    ...guides().map((g) => u(`/mcp-servers/${g.server}/${g.client}/`, 0.7)),
    ...aiClients().map((c) => u(`/ai-clients/${c.slug}/`, 0.8)),
    ...industries().map((i) => u(`/industries/${i.slug}/`, 0.6)),
    ...["blog", "compare", "alternatives"].flatMap((k) => docs(k).map((d) => u(d.slug, 0.7, new Date(d.updated)))),
    ...LEGAL_DOCS.map((d) => u(d.href, 0.2)),
    // Japanese pages
    u("/jp/", 0.9, ja), u("/jp/mcp-server/", 0.8, ja), u("/jp/mcp-integration/", 0.8, ja), u("/jp/mcp-pricing/", 0.7, ja), u("/jp/blog/", 0.7, ja),
    ...Object.values(JA_CLIENTS).map((p) => u(p, 0.8, ja)),
    ...jaServerSlugs().map((s) => u(jaConnectorPath(s), 0.8, ja)),
    ...docs("jp/blog").map((d) => u(d.slug, 0.7, new Date(d.updated)))
  ];
}

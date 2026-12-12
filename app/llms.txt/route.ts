import { aiClients, servers, stacks } from "@/lib/data";
import { PRICING_PLANS } from "@/lib/pricing";
import { docs } from "@/lib/content";
import { abs } from "@/lib/seo";
import { JA_NAME, jaServer, jaServerSlugs } from "@/lib/i18n/ja/data";
import { jaConnectorPath } from "@/lib/i18n/routes";
export const dynamic = "force-static";
export function GET() {
  const list = (kind: string) => docs(kind).map((d) => `- [${d.h1}](${abs(d.slug)}): ${d.summary || d.description}`);
  const lines = [
    "# Awwtomation MCP",
    "",
    "> Hosted MCP servers for business tools. Connect a provider account once, then use it from Claude, ChatGPT, Cursor and other remote MCP clients with OAuth sign-in. Connections start read-only, tool calls are never metered, and there is a free plan.",
    "",
    "## Key pages",
    `- [Pricing](${abs("/pricing/")}): ${PRICING_PLANS.map(p => p.title).join(", ")} plans, priced on workspaces and connections.`,
    `- [MCP servers](${abs("/mcp-servers/")}): every hosted server, with its tools.`,
    `- [AI clients](${abs("/ai-clients/")}): the MCP clients Awwtomation works with.`,
    `- [FAQ](${abs("/faq/")}): setup, security, clients and plans.`,
    `- [Security overview](${abs("/legal/security-overview/")}): how credentials and data are handled.`,
    "",
    "## Stacks",
    ...stacks().map((s) => `- [${s.name}](${abs(`/mcp-servers/${s.slug}/`)}): ${s.summary}`),
    "",
    "## Comparisons",
    ...list("compare"),
    "",
    "## Alternatives",
    ...list("alternatives"),
    "",
    "## Guides",
    ...list("blog"),
    "",
    "## AI clients",
    ...aiClients().map((c) => `- [${c.name}](${abs(`/ai-clients/${c.slug}/`)}): ${c.heroSub}`),
    "",
    "## MCP servers",
    ...servers().map((s) => `- [${s.name} MCP server](${abs(`/mcp-servers/${s.slug}/`)}): ${s.tagline}`),
    "",
    "## 日本語 (Japanese)",
    `- [Awwtomation（日本語）](${abs("/jp/")}): 業務ツールのためのホスト型MCPサーバー。`,
    `- [MCPサーバーとは](${abs("/jp/mcp-server/")}): ローカル型とホスト型の違いと、使い方。`,
    `- [MCP連携一覧](${abs("/jp/mcp-integration/")}): 400以上のツールのMCPサーバー。`,
    `- [料金プラン](${abs("/jp/mcp-pricing/")}): ${PRICING_PLANS.map(p => p.title).join("・")}。`,
    `- [ClaudeでMCPを使う](${abs("/jp/claude-mcp/")}): Claudeへのカスタムコネクタの追加手順。`,
    `- [ChatGPTでMCPを使う](${abs("/jp/chatgpt-mcp/")}): ChatGPTへのカスタムMCPサーバーの追加手順。`,
    ...jaServerSlugs().map((slug) => `- [${JA_NAME[slug] || servers().find((x) => x.slug === slug)?.name || slug} MCPサーバー](${abs(jaConnectorPath(slug))}): ${jaServer(slug)?.tagline || ""}`),
    ...list("jp/blog")
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}

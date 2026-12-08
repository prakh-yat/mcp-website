import { aiClients, categories, featured, guides, industries, servers } from "./data";
import { docs } from "./content";
import { JA_BLOG_CATEGORIES, JA_CLIENTS, JA_CONNECTORS, jaConnectorPath, type JaConnectorSlug } from "./i18n/routes";

/** One card in a menu. `icon` names a glyph in components/icons.tsx; `logo` is an image path. */
export type MenuItem = { title: string; text?: string; href: string; logo?: string; icon?: string };
export type MenuCat = { id: string; label: string; items: MenuItem[]; all?: { href: string; label: string } };
export type Menu = { key: string; label: string; cats: MenuCat[]; all: { href: string; label: string }; logoOnly?: boolean };

export const hubId = (category: string) =>
  category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Short menu labels for each article: page titles are written for search, too long for a menu card. */
const DOCS: Record<string, [string, string, string]> = {
  "what-is-mcp": ["What is MCP?", "The open protocol behind AI tool access, in plain words.", "book"],
  "what-is-an-mcp-server": ["What is an MCP server?", "What one does for an AI client, with examples by type.", "server"],
  "mcp-vs-api": ["MCP vs API", "Where MCP sits on top of an API, and when you need both.", "compare"],
  "remote-vs-local-mcp-servers": ["Remote vs local servers", "Hosted or on your laptop: what changes for your team.", "network"],
  "model-context-protocol": ["How MCP works", "Hosts, clients, servers and transports under the hood.", "code"],
  "mcp-oauth-explained": ["MCP OAuth explained", "The sign-in flow between an AI client and a server.", "key"],
  "mcp-news": ["MCP news", "Spec releases, deals and security notes, with sources.", "activity"],
  "how-to-connect-claude-to-business-tools": ["Connect Claude to your tools", "Directory connectors, vendor servers or one hosted URL.", "logo:https://cdn.simpleicons.org/claude/CC785C"],
  "how-to-connect-chatgpt-to-business-tools": ["Connect ChatGPT to your tools", "Built-in apps, or a custom MCP server added from Plugins.", "logo:/ai-clients/openai.svg"],
  "multiple-accounts-one-mcp": ["Many accounts, one URL", "Several stores or client accounts in a single chat.", "users"],
  "mcp-token-limits": ["Context window limits", "Why big tool lists crowd the model, and how to trim them.", "gauge"],
  "best-mcp-servers": ["Best MCP servers", "Our picks for sales, marketing, finance and support.", "list"],
  "best-seo-mcp-servers": ["Best SEO MCP servers", "Keyword, backlink and search data servers side by side.", "chart"],
  "how-to-choose-an-mcp-provider": ["Choosing an MCP provider", "Questions to ask on security, depth and price.", "target"],
  "mcp-server-directory-comparison": ["MCP server directories", "Where to look for servers and what each list checks.", "boxes"],
  "mcp-security-best-practices": ["MCP security best practices", "Known attacks, real incidents and a checklist to reuse.", "shield"],
  "mcp-use-cases-ecommerce": ["Shopify AI prompts", "Store questions an AI can answer from live data.", "store"],
  "mcp-use-cases-marketing": ["AI marketing workflows", "Prompts for ads, analytics, search and email.", "chart"],
  "ai-crm-mcp": ["AI CRM with MCP", "HubSpot or Salesforce inside Claude or ChatGPT.", "users"],
  "ai-marketing-tools": ["AI marketing tools", "What the stack you already pay for exposes through MCP.", "boxes"],
  "ai-marketing-automation": ["AI marketing automation", "Fixed flows or an AI agent, and where each one wins.", "network"],
  "ai-marketing": ["AI marketing in 2026", "What the surveys say works, and what does not yet.", "activity"],
  "awwtomation-vs-composio": ["Awwtomation vs Composio", "SDKs for developers, or ready tools for your team.", "logo:/tools/composio.webp"],
  "awwtomation-vs-zapier-mcp": ["Awwtomation vs Zapier MCP", "Billing per task, or tool calls that are never counted.", "logo:/tools/zapier.webp"],
  "awwtomation-vs-pipedream": ["Awwtomation vs Pipedream", "Workflows you write in code, or servers already running.", "logo:/tools/pipedream.webp"],
  "awwtomation-vs-smithery": ["Awwtomation vs Smithery", "Pick servers from a registry, or use maintained ones.", "logo:/tools/smithery.webp"],
  "awwtomation-vs-nango": ["Awwtomation vs Nango", "Integrations for your product, or tools for your own AI.", "logo:/tools/nango.webp"],
  "awwtomation-vs-paragon": ["Awwtomation vs Paragon", "Embedded integrations for SaaS, or MCP for your team.", "logo:/tools/paragon.webp"],
  "awwtomation-vs-mintmcp": ["Awwtomation vs MintMCP", "A gateway priced on request, or plans priced on the page.", "logo:/tools/mintmcp.webp"],
  "awwtomation-vs-klavis": ["Awwtomation vs Klavis AI", "Open-source toolkits, or a managed service with no code.", "logo:/tools/klavis.webp"],
  composio: ["Composio alternatives", "Hosted, open-source and SDK options side by side.", "logo:/tools/composio.webp"],
  "zapier-mcp": ["Zapier MCP alternatives", "Options that do not bill you for every task.", "logo:/tools/zapier.webp"],
  pipedream: ["Pipedream alternatives", "Hosted MCP, agent tools and workflow builders.", "logo:/tools/pipedream.webp"],
  smithery: ["Smithery alternatives", "Registries and managed platforms, compared.", "logo:/tools/smithery.webp"]
};

const RESOURCE_CATS: { id: string; label: string; kind: string; category: string; all: { href: string; label: string } }[] = [
  { id: "basics", label: "MCP basics", kind: "blog", category: "MCP basics", all: { href: "/blog/", label: "View all guides" } },
  { id: "how-to", label: "How-to guides", kind: "blog", category: "How-to", all: { href: "/blog/#how-to", label: "View all how-to guides" } },
  { id: "buyer-guides", label: "Buyer guides", kind: "blog", category: "Buyer guide", all: { href: "/blog/#buyer-guide", label: "View all buyer guides" } },
  { id: "security", label: "Security", kind: "blog", category: "Security", all: { href: "/blog/#security", label: "View all security guides" } },
  { id: "use-cases", label: "Use cases", kind: "blog", category: "Use cases", all: { href: "/blog/#use-cases", label: "View all use cases" } },
  { id: "compare", label: "Compare", kind: "compare", category: "Comparison", all: { href: "/compare/", label: "View all comparisons" } },
  { id: "alternatives", label: "Alternatives", kind: "alternatives", category: "Alternatives", all: { href: "/alternatives/", label: "View all alternatives" } }
];

const INDUSTRY_ICON: Record<string, string> = { accounting: "calc", agencies: "briefcase", ecommerce: "store", "marketplace-sellers": "bag", saas: "layers" };
const GUIDE_ORDER = ["shopify", "hubspot", "google-analytics-4", "klaviyo", "meta-ads", "quickbooks", "xero", "google-ads", "zendesk", "mailchimp", "google-search-console", "gohighlevel"];
const firstSentence = (s: string) => (s.match(/^.*?[.!?](\s|$)/)?.[0] || s).trim();

function docItem(kind: string, d: { file: string; title: string; description: string }): MenuItem {
  const [title, text, glyph] = DOCS[d.file] || [d.title, d.description, "book"];
  const visual = glyph.startsWith("logo:") ? { logo: glyph.slice(5) } : { icon: glyph };
  return { title, text, href: `/${kind}/${d.file}/`, ...visual };
}

/** The header menus, in this order: MCP Servers, AI Clients, Industries, Resources. Pricing is a plain link. */
export function menus(): Menu[] {
  const all = servers();
  const serverItem = (s: { slug: string; name: string; logo: string }): MenuItem => ({ title: s.name, href: `/mcp-servers/${s.slug}/`, logo: s.logo });
  const clients = aiClients();
  const clientItem = (c: (typeof clients)[number]): MenuItem => ({ title: c.name, text: firstSentence(c.heroSub), href: `/ai-clients/${c.slug}/`, logo: c.logo });
  const serverLogo = new Map(all.map((s) => [s.slug, s.logo]));
  const clientName: Record<string, string> = { claude: "Claude", chatgpt: "ChatGPT", "claude-code": "Claude Code" };

  return [
    {
      key: "servers",
      label: "MCP Servers",
      logoOnly: true,
      all: { href: "/mcp-servers/", label: "View all MCP servers" },
      cats: [
        { id: "popular", label: "Popular", items: featured().map(serverItem) },
        ...categories().map((c) => ({ id: c.id, label: c.label, items: all.filter((s) => s.category === c.id).map(serverItem) }))
      ]
    },
    {
      key: "clients",
      label: "AI Clients",
      all: { href: "/ai-clients/", label: "View all AI clients" },
      cats: [
        { id: "desktop", label: "Desktop & agents", items: clients.filter((c) => c.group !== "personal").map(clientItem) },
        { id: "personal", label: "Personal agents", items: clients.filter((c) => c.group === "personal").map(clientItem) }
      ]
    },
    {
      key: "industries",
      label: "Industries",
      all: { href: "/industries/", label: "View all industries" },
      cats: [
        {
          id: "by-industry",
          label: "By industry",
          items: [
            ...industries().map((i) => ({ title: i.name, text: firstSentence(i.heroSub), href: `/industries/${i.slug}/`, icon: INDUSTRY_ICON[i.slug] || "building" })),
            { title: "All MCP use cases", text: "Every industry and the tools each one connects.", href: "/industries/", icon: "list" }
          ]
        }
      ]
    },
    {
      key: "resources",
      label: "Resources",
      all: { href: "/blog/", label: "View all guides" },
      cats: [
        ...RESOURCE_CATS.map((c) => ({
          id: c.id,
          label: c.label,
          all: c.all,
          items: docs(c.kind)
            .filter((d) => d.category === c.category)
            .map((d) => docItem(c.kind, d))
        })),
        {
          id: "setup-guides",
          label: "Setup guides",
          all: { href: "/setup-guides/", label: "View all setup guides" },
          items: [
            { title: "All setup guides", text: "One tool and one AI client, step by step, with prompts to try.", href: "/setup-guides/", icon: "book" },
            ...guides()
              .filter((g) => g.client === "claude")
              .sort((a, b) => GUIDE_ORDER.indexOf(a.server) - GUIDE_ORDER.indexOf(b.server))
              .slice(0, 11)
              .map((g) => ({
                title: `${g.serverName} + ${clientName[g.client] || g.clientName}`,
                text: `Connect ${g.serverName} and run your first prompts.`,
                href: `/mcp-servers/${g.server}/${g.client}/`,
                logo: serverLogo.get(g.server) || g.logo
              }))
          ]
        }
      ]
    }
  ];
}

/* ---------- Japanese menus ---------- */

/** Short Japanese menu labels for each Japanese post: [title, one line, glyph]. */
const JA_DOCS: Record<string, [string, string, string]> = {
  "what-is-mcp": ["MCPとは", "AIが外部ツールを使うための共通規格を、やさしく解説。", "book"],
  "what-is-mcp-server": ["MCPサーバーとは", "AIクライアントに何を提供するのか、種類と例で解説。", "server"],
  "how-mcp-works": ["MCPの仕組み", "ホスト・クライアント・サーバーとトランスポートの関係。", "code"],
  "mcp-vs-api": ["MCPとAPIの違い", "APIの上でMCPが担う役割と、両方が必要な場面。", "compare"],
  "what-is-mcp-integration": ["MCP連携とは", "AIと業務ツールをMCPでつなぐと何が変わるか。", "network"],
  "mcp-vs-rag": ["MCPとRAGの違い", "検索で文脈を足すか、ツールを呼ぶかの使い分け。", "compare"],
  "mcp-ai-agents": ["MCPとAIエージェント", "エージェントがMCPでツールを使う流れと注意点。", "activity"],
  "how-to-use-mcp": ["MCPの使い方", "最初の接続から実際の質問までの手順。", "target"],
  "claude-mcp-setup": ["ClaudeでMCPを使う", "カスタムコネクタを追加して業務ツールにつなぐ手順。", "logo:https://cdn.simpleicons.org/claude/CC785C"],
  "chatgpt-mcp-setup": ["ChatGPTでMCPを使う", "PluginsからカスタムMCPサーバーを追加する手順。", "logo:/ai-clients/openai.svg"],
  "claude-code-mcp": ["Claude CodeでMCP", "claude mcp addコマンドでリモートMCPを追加。", "code"],
  "codex-mcp-setup": ["CodexでMCP", "CodexのCLIとアプリにMCPサーバーを設定する方法。", "code"],
  "gemini-mcp": ["GeminiでMCP", "Gemini CLIなどGoogleのAIでMCPを使う方法。", "network"],
  "dify-mcp": ["DifyでMCP", "DifyのワークフローとエージェントからMCPを呼ぶ。", "layers"],
  "mcp-remote": ["リモートMCPとは", "ローカル型との違いと、URLで接続する利点。", "network"],
  "how-to-build-mcp-server": ["MCPサーバーの作り方", "SDKで自作する手順と、作らずに済む場合。", "code"],
  "freee-mcp": ["freee MCP", "freee公式のMCPサーバーをAIにつなぐ方法。", "calc"],
  "backlog-mcp": ["Backlog MCP", "BacklogのMCPサーバーで課題をAIから扱う。", "list"],
  "kintone-mcp-server": ["kintone MCP", "kintoneのアプリとレコードをAIから扱う方法。", "boxes"],
  "money-forward-mcp": ["マネーフォワード MCP", "マネーフォワードのデータをAIで使う方法。", "calc"],
  "sansan-mcp": ["Sansan MCP", "名刺・顧客データをAIから参照する方法。", "users"],
  "aws-mcp": ["AWS MCP", "AWS公式のMCPサーバーと使い分け。", "server"],
  "notebooklm-mcp": ["NotebookLMとMCP", "NotebookLMとMCPの関係と、つなぐ方法。", "book"],
  "best-mcp-servers": ["おすすめMCPサーバー", "営業・マーケ・会計・サポート向けの厳選リスト。", "list"],
  "best-mcp-servers-for-claude": ["Claude向けMCPサーバー", "Claudeで使いたいMCPサーバーの選び方。", "list"],
  "mcp-security": ["MCPのセキュリティ", "既知の攻撃、実際の事例、使えるチェックリスト。", "shield"]
};
const JA_CAT: Record<string, string> = { "MCPの基本": "basics", "使い方": "how-to", "ツール別ガイド": "tools", "比較・選び方": "buyer-guide", "セキュリティ": "security" };
const JA_SERVER_NAME: Partial<Record<JaConnectorSlug, string>> = { "google-analytics-4": "GA4", "google-search-console": "Search Console", "google-ads": "Google広告", "meta-ads": "Meta広告" };
const JA_CLIENT_ROWS: { title: string; text: string; href: string; slug: string }[] = [
  { title: "Claude", text: "カスタムコネクタとして追加し、OAuthでサインイン。", href: JA_CLIENTS["claude-desktop"], slug: "claude-desktop" },
  { title: "ChatGPT", text: "PluginsからカスタムMCPサーバーとして追加。", href: JA_CLIENTS.chatgpt, slug: "chatgpt" },
  { title: "Claude Code", text: "コマンド1行でリモートMCPを追加。", href: "/jp/blog/claude-code-mcp/", slug: "claude-code" },
  { title: "Codex", text: "CLIとアプリにMCPサーバーを設定。", href: "/jp/blog/codex-mcp-setup/", slug: "codex" }
];

/** The header menus on /jp/ pages: Japanese pages first; English pages only where no Japanese one exists. */
export function menusJa(): Menu[] {
  const all = servers();
  const bySlug = new Map(all.map((s) => [s.slug, s]));
  const clients = aiClients();
  const clientLogo = new Map(clients.map((c) => [c.slug, c.logo]));
  const posts = docs("jp/blog");
  const jaServers: MenuItem[] = (Object.keys(JA_CONNECTORS) as JaConnectorSlug[])
    .filter((slug) => bySlug.has(slug))
    .map((slug) => ({ title: JA_SERVER_NAME[slug] || bySlug.get(slug)!.name, href: jaConnectorPath(slug), logo: bySlug.get(slug)!.logo }));
  const jaPost = (slug: string): MenuItem | null => {
    const d = posts.find((p) => p.file === slug);
    if (!d) return null;
    const [title, text, glyph] = JA_DOCS[slug] || [d.h1, d.description, "book"];
    return { title, text, href: d.slug, ...(glyph.startsWith("logo:") ? { logo: glyph.slice(5) } : { icon: glyph }) };
  };

  return [
    {
      key: "servers",
      label: "MCPサーバー",
      logoOnly: true,
      all: { href: "/jp/mcp-integration/", label: "MCPサーバー一覧（320+）" },
      cats: [
        { id: "ja", label: "人気の連携", items: jaServers },
        {
          id: "learn",
          label: "MCPサーバーを知る",
          all: { href: "/jp/mcp-server/", label: "MCPサーバーとは" },
          items: [
            { title: "MCPサーバーとは", href: "/jp/mcp-server/", logo: "/favicon.png" },
            ...(["what-is-mcp-server", "best-mcp-servers", "how-to-build-mcp-server", "mcp-remote"].map(jaPost).filter(Boolean) as MenuItem[])
          ]
        }
      ]
    },
    {
      key: "clients",
      label: "AIクライアント",
      all: { href: "/jp/claude-mcp/", label: "ClaudeでMCPを使う" },
      cats: [
        {
          id: "ja",
          label: "設定ガイド",
          items: JA_CLIENT_ROWS.map((c) => ({ title: c.title, text: c.text, href: c.href, logo: clientLogo.get(c.slug) }))
        },
        {
          id: "more",
          label: "その他のクライアント",
          all: { href: "/ai-clients/", label: "すべてのAIクライアント（英語）" },
          items: (["gemini-mcp", "dify-mcp", "notebooklm-mcp"].map(jaPost).filter(Boolean) as MenuItem[]).concat(
            clients
              .filter((c) => ["cursor", "windsurf", "opencode"].includes(c.slug))
              .map((c) => ({ title: c.name, text: "設定方法（英語）", href: `/ai-clients/${c.slug}/`, logo: c.logo }))
          )
        }
      ]
    },
    {
      key: "resources",
      label: "ガイド",
      all: { href: "/jp/blog/", label: "すべての記事を見る" },
      cats: (JA_BLOG_CATEGORIES as readonly string[])
        .map((cat) => ({
          id: JA_CAT[cat],
          label: cat,
          all: { href: `/jp/blog/#${JA_CAT[cat]}`, label: `${cat}の記事を見る` },
          items: posts.filter((p) => p.category === cat).map((p) => jaPost(p.file)!).filter(Boolean)
        }))
        .filter((c) => c.items.length > 0)
        .concat(posts.length ? [] : [{ id: "basics", label: "MCPの基本", all: { href: "/jp/blog/", label: "すべての記事を見る" }, items: [] }])
    }
  ];
}

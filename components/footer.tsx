import Link from "next/link";
import { Logo } from "./ui";

const COLS = [
  {
    h: "Product",
    l: [
      ["MCP servers", "/mcp-servers/"],
      ["AI clients", "/ai-clients/"],
      ["Setup guides", "/setup-guides/"],
      ["Documentation", "https://docs.awwtomation.com/docs/"],
      ["Pricing", "/pricing/"],
      ["Request an integration", "/request-integration/"]
    ]
  },
  {
    h: "Stacks",
    l: [
      ["Shopify store", "/mcp-servers/shopify-store/"],
      ["Marketplace seller", "/mcp-servers/marketplace-seller/"],
      ["Paid ads", "/mcp-servers/paid-ads/"],
      ["Agency reporting", "/mcp-servers/agency-reporting/"],
      ["B2B sales", "/mcp-servers/b2b-sales/"],
      ["Finance", "/mcp-servers/finance/"]
    ]
  },
  {
    h: "Learn",
    l: [
      ["Blog", "/blog/"],
      ["What is MCP?", "/blog/what-is-mcp/"],
      ["Best MCP servers", "/blog/best-mcp-servers/"],
      ["MCP security", "/blog/mcp-security-best-practices/"],
      ["FAQ", "/faq/"]
    ]
  },
  {
    h: "Compare",
    l: [
      ["vs Composio", "/compare/awwtomation-vs-composio/"],
      ["vs Zapier MCP", "/compare/awwtomation-vs-zapier-mcp/"],
      ["vs Pipedream", "/compare/awwtomation-vs-pipedream/"],
      ["All comparisons", "/compare/"],
      ["Alternatives", "/alternatives/"]
    ]
  },
  {
    h: "Company",
    l: [
      ["About", "/about/"],
      ["Industries", "/industries/"],
      ["Contact", "/contact/"],
      ["Legal center", "/legal/"]
    ]
  }
];

/** Japanese footer: Japanese pages first, English pages marked with hrefLang. */
const COLS_JA = [
  {
    h: "製品",
    l: [
      ["MCPサーバー一覧", "/jp/mcp-integration/"],
      ["MCPサーバーとは", "/jp/mcp-server/"],
      ["料金プラン", "/jp/mcp-pricing/"],
      ["ドキュメント（英語）", "https://docs.awwtomation.com/docs/"],
      ["ClaudeでMCPを使う", "/jp/claude-mcp/"],
      ["ChatGPTでMCPを使う", "/jp/chatgpt-mcp/"]
    ]
  },
  {
    h: "人気の連携",
    l: [
      ["Shopify MCP", "/jp/shopify-mcp/"],
      ["HubSpot MCP", "/jp/hubspot-mcp/"],
      ["GA4 MCP", "/jp/ga4-mcp/"],
      ["Google広告 MCP", "/jp/google-ads-mcp/"],
      ["Meta広告 MCP", "/jp/meta-ads-mcp/"],
      ["Notion MCP", "/jp/notion-mcp/"]
    ]
  },
  {
    h: "MCPを学ぶ",
    l: [
      ["ブログ", "/jp/blog/"],
      ["MCPとは", "/jp/blog/what-is-mcp/"],
      ["MCPの仕組み", "/jp/blog/how-mcp-works/"],
      ["MCPとAPIの違い", "/jp/blog/mcp-vs-api/"],
      ["MCPのセキュリティ", "/jp/blog/mcp-security/"]
    ]
  },
  {
    h: "設定ガイド",
    l: [
      ["Claude Code", "/jp/blog/claude-code-mcp/"],
      ["Codex", "/jp/blog/codex-mcp-setup/"],
      ["Gemini", "/jp/blog/gemini-mcp/"],
      ["Dify", "/jp/blog/dify-mcp/"],
      ["リモートMCP", "/jp/blog/mcp-remote/"]
    ]
  },
  {
    h: "会社情報（英語）",
    l: [
      ["About", "/about/"],
      ["Contact", "/contact/"],
      ["Legal center", "/legal/"],
      ["English site", "/"]
    ]
  }
];

export function Footer({ locale = "en" }: { locale?: "en" | "ja" }) {
  const ja = locale === "ja";
  const cols = ja ? COLS_JA : COLS;
  return (
    <footer className="ftr wrap">
      <div className="ftr__grid">
        <div className="ftr__brand">
          <Logo />
          <p>{ja ? "ClaudeやChatGPT、Cursorなどのクライアントから、ビジネスツールを安全に使えるようにするホスト型MCPサーバーです。" : "Hosted MCP servers that connect your business tools to Claude, ChatGPT, Cursor and other AI clients."}</p>
          <p className="cfs-badge cfs-badge--footer">
            <img src="/badges/claude-for-startups.png" alt="Claude for Startups" width={112} height={55} loading="lazy" decoding="async" />
            <span>{ja ? "Claude for Startups 参加企業" : "Part of Claude for Startups"}</span>
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h2>{c.h}</h2>
            <ul>
              {c.l.map(([t, h]) => (
                <li key={h}>
                  <Link href={h} hrefLang={ja && !h.startsWith("/jp/") ? "en" : undefined}>
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="ftr__base">
        <span>{ja ? `© ${new Date().getFullYear()} Awwtomation. 製品名とロゴは各社の商標です。` : `© ${new Date().getFullYear()} Awwtomation. Product names and logos are trademarks of their owners.`}</span>
        <nav aria-label={ja ? "法務" : "Legal"}>
          <Link href="/legal/privacy-policy/" hrefLang={ja ? "en" : undefined}>{ja ? "プライバシー" : "Privacy"}</Link>
          <Link href="/legal/terms-of-service/" hrefLang={ja ? "en" : undefined}>{ja ? "利用規約" : "Terms"}</Link>
          <Link href="/legal/security-overview/" hrefLang={ja ? "en" : undefined}>{ja ? "セキュリティ" : "Security"}</Link>
          <Link href="/legal/cookie-policy/" hrefLang={ja ? "en" : undefined}>{ja ? "Cookie" : "Cookies"}</Link>
          {ja ? (
            <Link href="/" hrefLang="en" lang="en">
              English
            </Link>
          ) : (
            <Link href="/jp/" hrefLang="ja" lang="ja">
              日本語
            </Link>
          )}
        </nav>
      </div>
    </footer>
  );
}

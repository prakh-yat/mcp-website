import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Btn, Check, Close, Faq, Head, JsonLd, Mark, StartBtn, TextLink } from "@/components/ui";
import { Plans } from "@/components/pricing";
import { ClientHub, FeaturePin, FloatLogos, HeroChat, LogoStrip, type ChatStep } from "@/components/home";
import { BlogResources, IndustriesBento } from "@/components/home-sections";
import { aiClient, servers } from "@/lib/data";
import { faqLd, meta } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/** Full product logos (wordmarks) for the strip, in the order they first appear. */
const WORDMARKS = ["shopify", "hubspot", "stripe", "klaviyo", "slack", "notion", "meta-ads", "xero", "quickbooks", "zendesk", "mailchimp", "salesforce", "intercom", "asana", "airtable", "google-ads", "pipedrive", "gorgias", "linear", "jira", "ahrefs", "pinterest", "etsy", "aliexpress"];
const wordmark = (slug: string) => {
  const dir = path.join(process.cwd(), "public", "logos-full");
  const f = ["webp", "svg", "png"].map((x) => `${slug}.${x}`).find((n) => fs.existsSync(path.join(dir, n)));
  return f ? `/logos-full/${f}` : null;
};

export const metadata = meta({
  title: "Hosted MCP Servers for Business Tools | Claude, ChatGPT, Cursor",
  description:
    "Connect Shopify, HubSpot, Google Analytics, Stripe and 400+ business tools to Claude, ChatGPT and Cursor with one hosted MCP URL. Read-only by default, free plan.",
  path: "/",
  noTitleSuffix: true
});

const FAQ = [
  { q: "What is Awwtomation MCP?", a: "A hosted MCP gateway. You connect your business tools once, then add one remote MCP URL to Claude, ChatGPT, Cursor or any MCP client. The AI can read your live data, and act on it where you allow writes." },
  { q: "What is an MCP server?", a: "An MCP server exposes a product's API as tools an AI assistant can call through the Model Context Protocol. Awwtomation runs and maintains one server per tool, so you never install, host or update anything." },
  { q: "Which AI clients work with it?", a: "Any client that supports remote MCP servers with OAuth: Claude Desktop, claude.ai, Claude Code, ChatGPT, Cursor, Windsurf, Codex, OpenCode, ZCode and more." },
  { q: "Can the AI change my data?", a: "Only where you allow it. The free plan is read-only. On paid plans every connection starts read-only until an owner or admin allows write actions on it, and each teammate can be kept to read access." },
  { q: "Can I connect several accounts of the same tool?", a: "Yes. Several Shopify stores, HubSpot portals or ad accounts sit behind the same URL, and the assistant can compare them in one answer." },
  { q: "Is there a free plan?", a: "Yes. The free plan includes two connections with read-only tools and works with every AI client. Paid plans start at $39 a month and never meter tool calls." }
];

export default function Home() {
  const all = servers();
  const L = (slug: string) => all.find((s) => s.slug === slug)?.logo || "";
  const C = (slug: string) => aiClient(slug)!;
  const strip = WORDMARKS.map((slug) => ({ slug, src: wordmark(slug), name: all.find((s) => s.slug === slug)?.name || slug }))
    .filter((x) => x.src)
    .map((x) => ({ name: x.name, src: x.src as string, href: `/mcp-servers/${x.slug}/` }));
  const floatAt: [string, number, number, number, number?, number?][] = [
    ["shopify", 12, 15, 70, 9, 5],
    ["hubspot", 31, 6, 56],
    ["stripe", 68, 7, 62, 50, 2],
    ["klaviyo", 88, 18, 66, 88, 7],
    ["google-analytics-4", 6, 47, 60],
    ["meta-ads", 94, 50, 58],
    ["google-ads", 79, 34, 50],
    ["mailchimp", 21, 64, 50],
    ["quickbooks", 13, 82, 64, 12, 93],
    ["xero", 34, 92, 56, 50, 97],
    ["slack", 66, 91, 58],
    ["notion", 87, 81, 66, 88, 92]
  ];
  const floating = floatAt
    .map(([slug, x, y, size, mx, my]) => ({ name: all.find((s) => s.slug === slug)?.name || slug, logo: L(slug), href: `/mcp-servers/${slug}/`, x, y, size, mx, my }))
    .filter((f) => f.logo);
  const hubClient = (slug: string, note: string) => ({ name: C(slug).name, logo: C(slug).logo, href: `/ai-clients/${slug}/`, note });
  const hubTop = [hubClient("claude-desktop", "Desktop connector"), hubClient("claude-web", "Web connector"), hubClient("chatgpt", "Custom MCP server")];
  const hubBottom = [hubClient("cursor", "MCP settings"), hubClient("codex", "Desktop and CLI"), hubClient("opencode", "Coding agent")];
  const chat: ChatStep[] = [
    { kind: "me", text: "Which products sold out last week, and are their ads still running?" },
    { kind: "call", app: "Shopify", logo: L("shopify"), tool: "get_inventory_levels" },
    { kind: "call", app: "Meta Ads", logo: L("meta-ads"), tool: "list_ads" },
    { kind: "ai", text: "Three sold out: the Linen Shirt, Canvas Tote and Field Cap. Two of them still have live ads, spending $64 a day." },
    { kind: "me", text: "Pause those two ads." },
    { kind: "call", app: "Meta Ads", logo: L("meta-ads"), tool: "update_ad_status", write: true },
    { kind: "ai", text: "Done. Both ads are paused until the stock is back." }
  ];

  const features = [
    {
      title: "Several accounts of the same tool",
      body: "ChatGPT and Claude connect one account per app. Add every store, ad account or client portal here, and the AI says which one each answer came from.",
      visual: (
        <div className="mini">
          <p className="mini__h">Connections</p>
          {[
            ["shopify", "Shopify · Main store"],
            ["shopify", "Shopify · EU store"],
            ["shopify", "Shopify · Wholesale"],
            ["meta-ads", "Meta Ads · Brand A"],
            ["meta-ads", "Meta Ads · Brand B"]
          ].map(([s, n]) => (
            <div key={n} className="client-row">
              <Mark src={L(s)} size={28} />
              <strong>{n}</strong>
              <span className="row">
                <span className="tag tag--r">Connected</span>
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "The whole tool catalog, not a sample of it",
      body: "Official servers often cover a handful of actions. Ours expose the tool's full catalog, so the AI can reach refunds, discounts and fulfilment as well as orders.",
      visual: (
        <div className="mini">
          <p className="mini__h">
            <Mark src={L("shopify")} size={24} /> Shopify tools
          </p>
          <span className="mini__search">Search tools</span>
          {[
            ["get_orders", "read"],
            ["search_customers", "read"],
            ["get_inventory_levels", "read"],
            ["list_discount_codes", "read"],
            ["create_fulfillment", "write"],
            ["create_refund", "write"]
          ].map(([n, a]) => (
            <div key={n} className="trow" style={{ gridTemplateColumns: "1fr auto" }}>
              <code>{n}</code>
              <span className={`tag ${a === "read" ? "tag--r" : "tag--w"}`}>{a === "read" ? "Read" : "Write"}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Tools load when a task needs them",
      body: "Loading every tool into every chat fills the model's context before work starts. The common ones stay ready; the AI searches for the rest only when a question calls for them.",
      visual: (
        <div className="mini">
          <p className="bubble bubble--me">Refund order 1043. The box arrived damaged.</p>
          <div className="calls">
            <div className="call">
              <Mark src={L("shopify")} size={24} />
              <span>search_tools(&quot;refund&quot;)</span>
              <span className="tag">2 found</span>
            </div>
            <div className="call">
              <Mark src={L("shopify")} size={24} />
              <span>get_order</span>
              <span className="tag tag--r">Read</span>
            </div>
            <div className="call">
              <Mark src={L("shopify")} size={24} />
              <span>create_refund</span>
              <span className="tag tag--w">Write</span>
            </div>
          </div>
          <p className="bubble bubble--ai">Refunded $48.00 to the original card and noted the damage on the order.</p>
        </div>
      )
    },
    {
      title: "Read-only until you say otherwise",
      body: "New connections start with write tools switched off. An owner turns writes on per connection and keeps each teammate to read or read and write, so a report never edits a product.",
      visual: (
        <div className="mini">
          <p className="mini__h">
            Write actions
          </p>
          {[
            ["shopify", "Shopify · Main store", true],
            ["hubspot", "HubSpot", false],
            ["quickbooks", "QuickBooks", false],
            ["klaviyo", "Klaviyo", true]
          ].map(([s, n, w]) => (
            <div key={n as string} className="client-row">
              <Mark src={L(s as string)} size={28} />
              <strong>{n as string}</strong>
              <span className="row">
                <span className="tag tag--r">Read</span>
                <span className={`tag ${w ? "tag--w" : ""}`}>Write {w ? "on" : "off"}</span>
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "A log of every tool call",
      body: "See which client called which tool, for which account, and whether it read or wrote. Useful for audits, and for spotting a prompt that loops.",
      visual: (
        <div className="mini">
          <p className="mini__h">Usage log</p>
          {[
            ["09:41", "shopify", "get_orders", "read"],
            ["09:42", "google-analytics-4", "run_report", "read"],
            ["09:44", "shopify", "set_inventory_level", "write"],
            ["09:47", "hubspot", "search_deals", "read"],
            ["09:52", "klaviyo", "get_campaigns", "read"]
          ].map(([t, s, n, a]) => (
            <div key={t} className="logline">
              <time>{t}</time>
              <Mark src={L(s)} size={22} />
              <code>{n}</code>
              <span className={`tag ${a === "read" ? "tag--r" : "tag--w"}`}>{a === "read" ? "Read" : "Write"}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Only from networks you trust",
      body: "On Legendary and Enterprise, limit access to the office, a VPN or a build server. Requests from any other address are refused before they reach a tool.",
      visual: (
        <div className="mini">
          <p className="mini__h">Allowed networks</p>
          {[
            ["203.0.113.0/24", "Office", true],
            ["198.51.100.24", "Build server", true],
            ["192.0.2.77", "Unknown", false]
          ].map(([ip, n, ok]) => (
            <div key={ip as string} className="trow" style={{ gridTemplateColumns: "1fr auto auto" }}>
              <code>{ip as string}</code>
              <span className="muted small">{n as string}</span>
              <span className={`tag ${ok ? "tag--r" : "tag--w"}`}>{ok ? "Allowed" : "Refused"}</span>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <>
      <JsonLd
        data={[
          faqLd(FAQ),
          { "@context": "https://schema.org", "@type": "SoftwareApplication", name: SITE_NAME, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: SITE_URL, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
        ]}
      />

      {/* Hero: awwtomation's own pattern, a coloured ground with the grid, the promise on the left and the product at work on the right */}
      <section className="hero hero--grid hero--brand wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="hero--brand__copy" data-enter="">
          <p className="cfs-badge">
            <img src="/badges/claude-for-startups.png" alt="Claude for Startups" width={128} height={63} decoding="async" />
            <span>Awwtomation is part of Claude for Startups</span>
          </p>
          <h1 className="h-hero" id="hero-title">
            Hosted MCP servers for your business tools
          </h1>
          <p className="lead">Connect Shopify, HubSpot, Stripe or Google Analytics once. Add them to Claude, ChatGPT or Cursor, and choose what the AI may read or change.</p>
          <div className="actions">
            <StartBtn />
            <Btn href="/mcp-servers/" variant="ghost">
              Browse MCP servers
            </Btn>
          </div>
          <p className="fact">
            <span className="row" style={{ gap: 6 }}>
              <Check /> Free Common plan with two connections
            </span>
            <span className="row" style={{ gap: 6 }}>
              <Check /> Nothing to install or host
            </span>
          </p>
        </div>
        <div className="hero--brand__chat" data-enter-late="">
          <HeroChat steps={chat} client={{ name: "Claude", logo: C("claude-desktop").logo }} />
        </div>
        <div className="hero--brand__works">
          <span className="hero--brand__label">Works with</span>
          <ul>
            {["claude-desktop", "chatgpt", "cursor", "codex", "windsurf", "opencode"].map((s) => (
              <li key={s}>
                <Link href={`/ai-clients/${s}/`}>
                  <Mark src={C(s).logo} size={30} />
                  {s === "claude-desktop" ? "Claude" : C(s).name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Logo strip: a few full logos, each trading places on its own clock */}
      <section className="strip" data-tone="paper" aria-labelledby="strip-title">
        <p className="strip__h" id="strip-title">
          The tools your team already runs, in one place
        </p>
        <LogoStrip logos={strip} />
      </section>

      {/* Why Awwtomation: a pinned tour instead of stacked cards */}
      <FeaturePin title="Why teams choose Awwtomation" features={features} />

      {/* Pricing */}
      <section className="sec sec--floaty" data-tone="paper" aria-labelledby="catalog-title">
        <FloatLogos logos={floating}>
          <h2 className="h2" id="catalog-title">
            Connect your AI to 400+ business tools
          </h2>
          <p className="lead">Give Claude, ChatGPT and Cursor secure access to the tools your team already runs on, without deploying or maintaining a single MCP server.</p>
          <div className="actions">
            <Btn href="/mcp-servers/" variant="ink">
              Browse MCP servers
            </Btn>
          </div>
        </FloatLogos>
      </section>

      <section className="sec wrap" data-tone="lavender" aria-labelledby="clients-title">
        <div className="center-head">
          <Head id="clients-title" title="Add one URL to the AI clients you already use" sub="Connect your tools once, then use the same hosted MCP endpoint in Claude, ChatGPT, Cursor and the coding agents your team already runs." />
        </div>
        <div className="mt-l">
          <ClientHub top={hubTop} bottom={hubBottom} endpoint="app.awwtomation.com/mcp" />
        </div>
        <div className="actions actions--center">
          <StartBtn label="Connect your AI" />
        </div>
      </section>

      <IndustriesBento />

      <BlogResources />

      <section className="sec wrap" data-tone="fog" aria-labelledby="price-title" id="pricing">
        <div className="head--row">
          <Head id="price-title" title="Start with one tool. Add every client account later." sub="Every plan works in every AI client. Tool calls are never metered." />
          <TextLink href="/pricing/">Compare plans in detail</TextLink>
        </div>
        <div className="mt-l">
          <Plans />
        </div>
      </section>

      <Faq items={FAQ} title="Questions before you connect an account" tone="paper" />
      <Close />
    </>
  );
}

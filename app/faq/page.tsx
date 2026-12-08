import { Close, Crumbs, Faq, JsonLd } from "@/components/ui";
import { crumbsLd, faqLd, meta } from "@/lib/seo";
import { MCP_URL, SUPPORT_EMAIL } from "@/lib/site";
import { PRICING_FAQ } from "@/lib/pricing";

export const metadata = meta({ title: "MCP FAQ: Setup, Security, Clients & Pricing", description: "Answers about Awwtomation MCP: what an MCP server is, which AI clients work, read-only access, OAuth, multiple accounts, pricing and data handling.", path: "/faq/" });

const PLAN_FAQ = PRICING_FAQ.map((f) => ({ q: f.question, a: f.answer }));

const SECTIONS: { id: string; t: string; intro: string; items: { q: string; a: string }[] }[] = [
  {
    id: "basics",
    t: "Awwtomation basics",
    intro: "What the product is, what it connects to and what an AI client gets to see.",
    items: [
      { q: "What is an MCP server, and what does Awwtomation do?", a: "MCP (Model Context Protocol) is the open standard AI clients use to call outside tools. Awwtomation hosts MCP servers for the business tools you already pay for: you authorise an account once and any supported AI client can use it. Where the provider's API allows, we expose a fuller tool catalog than most official servers." },
      { q: "How is this different from the provider's own official MCP server?", a: "In three ways. Official servers tend to ship a short, curated tool list, while Awwtomation exposes as much of the provider's API as it allows. Official servers come one per vendor, so ten tools means ten setups; here you get one hosted URL and one place to manage access. And most official servers expect a single account, while Awwtomation treats several accounts per provider as normal, which is how agencies and multi-brand teams work." },
      { q: "Why not build my own MCP server?", a: "For one internal API that can be the right call. The cost shows up later: every provider is its own build, provider APIs change under you, and you own sign-in, rate limits, token revocation and uptime for each one. Awwtomation is that work already done across the catalog, from $39 a month." },
      { q: "What does a full tool catalog mean?", a: "Most official MCP servers expose a handful of tools. Where the provider's API allows it, Awwtomation exposes far more of it, so the AI can reach refunds, discounts and fulfilment as well as orders, and the data your tool already holds." },
      { q: "Which AI clients work with Awwtomation?", a: "Any client that supports remote Streamable HTTP MCP servers, including Claude Desktop, claude.ai, Claude Code, ChatGPT custom MCP servers, Cursor, Codex, Windsurf, OpenCode, Zed, Cline, Continue and ZCode." },
      { q: "Can I keep a connection read-only?", a: "Yes. Every connection has an Allow write actions switch, and while it is off nobody can write through it, the owner included. New connections start read-only. On paid plans an owner or admin also sets each teammate to no access, read, or read and write, per connection. The free Common plan is read-only for everyone." },
      { q: "Can an agency run several clients?", a: "Yes. Paid plans hold several workspaces, three on Starter and more above it, each with its own connections, usage data and member access, so one client's accounts never sit next to another's." },
      { q: "My tool is not in the catalog. Can you add it?", a: "Often. It needs a documented public API, credentials you can issue for an account you own, and actions worth an AI's time. Send the tool's name and a link to its API docs through the request form and you will get a straight answer either way." }
    ]
  },
  {
    id: "clients",
    t: "AI clients",
    intro: "One hosted URL across chat apps, editors and command-line agents.",
    items: [
      { q: "Can I use one connection in more than one AI client?", a: `Yes. Every client uses the same address, ${MCP_URL}. Each signs in with OAuth and holds its own grant, so you can give each client a different set of connections.` },
      { q: "Do my provider credentials go into the AI client?", a: "No. Provider credentials stay with Awwtomation, encrypted at rest. The AI client signs in to Awwtomation with OAuth and never receives the underlying secret." },
      { q: "Does each AI client need its own setup?", a: "Yes. Each client runs its own sign-in and keeps its own grant, so connecting one client does not connect another, and each reaches only the connections you ticked for it." },
      { q: "Do all clients show the same connector settings?", a: "No. Each client names and arranges its MCP settings its own way. Awwtomation keeps the server side the same everywhere: one hosted URL, one set of access controls and the same provider tools." },
      { q: "Do I need to run anything locally?", a: "No. Awwtomation hosts the remote endpoint, so a compatible client connects without a local process or a deployment you look after." }
    ]
  },
  {
    id: "plans",
    t: "Plans and billing",
    intro: "What you pay for, what you never pay for, and how changing plan works.",
    items: [
      ...PLAN_FAQ,
      { q: "Do new integrations cost extra when they launch?", a: "No. A new provider joins the catalog and counts as a connection like any other. There is no per-integration fee and nothing is held back for a higher plan." },
      { q: "Can I get a refund?", a: "Fees are generally non-refundable once a billing period starts. We do review duplicate charges, renewals taken after a valid cancellation, technical failures that made the service unavailable, and a first purchase within fourteen days with no material use. Email billing@awwtomation.com with the account email, workspace name and invoice. Nothing here limits your rights under the Australian Consumer Law." },
      { q: "How do I cancel, and what happens to my connections?", a: "Turn off auto-renewal in the app at any time; paid access usually runs to the end of the period you have paid for. When it ends the account moves to Free. Anything above Free's limits is locked, not deleted, and kept for 90 days, so it returns if you subscribe again." }
    ]
  },
  {
    id: "security",
    t: "Security and data",
    intro: "Credentials, access controls, telemetry and the paperwork behind them.",
    items: [
      { q: "Where are my provider credentials stored?", a: "With Awwtomation, encrypted at rest with AES-256-GCM, and never passed to the AI client. Removing a member or narrowing their access takes effect on the next request." },
      { q: "Do you support SSO?", a: "Sign-in uses Google, or an email and password confirmed by a one-time code, with signed session cookies. SSO is not self-serve; raise it in an Enterprise conversation." },
      { q: "How is my data kept apart from other customers?", a: "Awwtomation is multi-tenant. Data and settings are scoped to a tenant, and every request is checked against the signed-in user's membership, workspace and connection access before it runs." },
      { q: "Are there rate limits?", a: "Tool calls are never metered or billed. Unauthenticated requests to the MCP endpoint are capped per IP address, and each provider's own rate limits still apply to the calls we make for you." },
      { q: "Can I limit which networks reach my MCP endpoint?", a: "Yes, on Legendary and Enterprise. The account owner can turn on an IP allowlist of up to 50 IPv4 or IPv6 entries, CIDR ranges included, covering every workspace. An empty or disabled list allows every address, so it can never lock out every connection by accident." },
      { q: "What do you record about my tool calls?", a: "Usage events keep metadata for reliability, security and rate limiting: method, tool name, outcome, latency, sizes, client name and a hashed network address instead of a raw IP. The contents of provider responses are not stored in that telemetry." },
      { q: "Do you sign a data processing agreement?", a: "Awwtomation publishes a Data Processing Agreement and a current subprocessor list in the legal center. Enterprise agreements can carry custom terms." },
      { q: "How do I report a security vulnerability?", a: "Email security@awwtomation.com with enough detail to reproduce it. Please do not access data that is not yours, degrade the service, or disclose the issue publicly before we have had a fair chance to fix it. Privacy requests go to privacy@awwtomation.com." }
    ]
  }
];

export default function FaqPage() {
  const all = SECTIONS.flatMap((s) => s.items);
  return (
    <>
      <JsonLd data={[faqLd(all), crumbsLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq/" }])]} />

      <section className="hero hero--grid wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "FAQ" }]} />
            <h1 className="h-hero" id="hero-title">
              Awwtomation MCP questions and answers
            </h1>
          </div>
          <p className="lead">
            Setup, security, clients and plans. If yours is missing, email{" "}
            <a className="under" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      </section>

      {SECTIONS.map((s, n) => (
        <Faq key={s.id} id={s.id} items={s.items} title={s.t} tone={n % 2 ? "paper" : "fog"} note={false} />
      ))}
      <Close />
    </>
  );
}

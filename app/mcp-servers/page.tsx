import Link from "next/link";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn } from "@/components/ui";
import { Directory } from "@/components/interactive";
import { categories, FEATURED, servers, stacks } from "@/lib/data";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "MCP Server Directory for Claude and ChatGPT",
  description: "Browse 400+ hosted MCP servers for Shopify, HubSpot, Google Ads, Stripe, AliExpress and more. Connect any of them to Claude, ChatGPT or Cursor with one URL.",
  path: "/mcp-servers/"
});

const FAQ = [
  { q: "What is an MCP server directory?", a: "A list of Model Context Protocol servers your AI client can connect to. Every server here is hosted and maintained by Awwtomation, so each one works the same way: one URL, one sign-in." },
  { q: "Are these MCP servers free?", a: "You can connect two of them on the free plan with read-only tools. Paid plans add more connections and write tools, and never meter tool calls." },
  { q: "Do I need to install anything?", a: "No. These are remote MCP servers. You add one URL to your AI client and sign in. Nothing runs on your machine." },
  { q: "What if the tool I need is missing?", a: "Request it. We add new MCP servers every month and build the ones customers ask for first." },
  { q: "Which MCP servers are the most popular?", a: "Shopify, HubSpot, Google Analytics 4, Google Search Console, Klaviyo, Stripe, Meta Ads and AliExpress are connected most. The best MCP servers guide lists picks by job." }
];

const STACK: Record<string, string> = {
  ecom: "Orders, products, stock and returns",
  crm: "Contacts, deals, inboxes and email",
  analytics: "Traffic, rankings and reports",
  ads: "Spend, campaigns and creative",
  pay: "Payments, invoices and the books",
  ops: "Projects, docs and team tools",
  support: "Tickets, chats and help centres",
  content: "Media, design and AI generation"
};

export default function ServersHub() {
  const all = servers();
  const cats = categories();
  return (
    <>
      <JsonLd
        data={[
          faqLd(FAQ),
          crumbsLd([{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }]),
          { "@context": "https://schema.org", "@type": "ItemList", itemListElement: all.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.name} MCP server`, url: abs(`/mcp-servers/${s.slug}/`) })) }
        ]}
      />

      <section className="hero hero--grid wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="head--split head" data-enter="" style={{ alignItems: "end" }}>
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "MCP servers" }]} />
            <h1 className="h-hero" id="hero-title">
              MCP servers for the tools your business runs on
            </h1>
          </div>
          <div>
            <p className="lead">Hosted servers for commerce, CRM, ads, analytics, finance and support tools. Connect one, add the URL to your AI client, and it is ready to use.</p>
            <div className="actions">
              <StartBtn />
              <Btn href="/blog/best-mcp-servers/" variant="ghost">
                Read the best picks
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec--tight wrap" data-tone="paper" aria-label="Directory">
        <Directory items={all} cats={cats} popular={FEATURED} />
        <p className="mt">
          <a className="under" href="/mcp-servers/catalog.csv" download>Download the MCP server directory (CSV)</a>
          {" "}to compare the read and write tools listed for all {all.length} servers. Large catalogs show a selection.
        </p>
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="stack-title">
        <Head id="stack-title" split title="Connect a stack, not one tool" sub="Answers get better when the AI can read across tools: ad spend next to orders, deals next to invoices." />
        <ul className="stack-rows mt-l">
          {stacks().map((st) => (
            <li key={st.slug}>
              <Link href={`/mcp-servers/${st.slug}/`}>
                <span className="stack-rows__logos" aria-hidden>
                  {st.members.slice(0, 4).map((m) => (
                    <Mark key={m} src={all.find((x) => x.slug === m)?.logo || ""} size={34} />
                  ))}
                </span>
                <strong>{st.name}</strong>
                <span className="stack-rows__text">{st.summary}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={FAQ} title="MCP server questions" tone="paper" />
      <Close title="Missing a tool? Ask us to build it" sub="Tell us the tool and the jobs it should do. Requested servers are built first." alt={{ href: "/request-integration/", label: "Request an integration" }} />
    </>
  );
}

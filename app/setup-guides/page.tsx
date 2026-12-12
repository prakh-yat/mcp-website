import Link from "next/link";
import { Close, Crumbs, JsonLd, Mark, Head } from "@/components/ui";
import { Tabs } from "@/components/interactive";
import { aiClient, aiClients, guides } from "@/lib/data";
import { crumbsLd, guideDirectoryLd, meta } from "@/lib/seo";

export const metadata = meta({ title: "MCP Setup Guides for Claude and ChatGPT", description: "Step-by-step guides to connect HubSpot, Shopify, Stripe, GA4, Klaviyo, QuickBooks and more to Claude, ChatGPT and Claude Code over MCP.", path: "/setup-guides/" });

const GUIDE = "How to verify your first MCP connection";

const CLIENT_PAGE: Record<string, string> = { claude: "claude-desktop", chatgpt: "chatgpt", "claude-code": "claude-code" };

export default function SetupGuides() {
  const all = guides();
  const clients = Array.from(new Set(all.map((g) => g.client)));

  return (
    <>
      <JsonLd data={[
        crumbsLd([{ name: "Home", path: "/" }, { name: "Setup guides", path: "/setup-guides/" }]),
        ...guideDirectoryLd("/setup-guides/", "MCP setup guides",
          all.map(g => ({ name: g.h1, path: `/mcp-servers/${g.server}/${g.client}/` })),
          GUIDE, "verify-connection")
      ]} />

      <section className="hero hero--grid wrap" data-tone="green" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Setup guides" }]} />
            <h1 className="h-hero" id="hero-title">
              MCP setup guides for each tool and client
            </h1>
          </div>
          <p className="lead">Exact steps, first prompts to try and fixes for the pairings people ask about most. Pick the AI client you use, then the tool.</p>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-label="Guides by AI client">
        <Tabs
          label="AI client"
          items={clients.map((c) => {
            const info = aiClient(CLIENT_PAGE[c] || c);
            const list = all.filter((g) => g.client === c);
            return {
              id: c,
              tab: (
                <span className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
                  {info && <Mark src={info.logo} size={20} />}
                  {list[0].clientName}
                </span>
              ),
              panel: (
                <div className="dir mt">
                  {list.map((g) => (
                    <Link key={g.server} href={`/mcp-servers/${g.server}/${g.client}/`} className="dir__item">
                      <Mark src={g.logo} size={44} />
                      <span>
                        <strong>{g.serverName}</strong>
                        <small>{g.h1}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              )
            };
          })}
        />
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="clients-title">
        <Head id="clients-title" split title="Set up the client first" sub="Each client guide covers where the MCP setting lives, which plans support it and how sign-in works." />
        <div className="dir mt-l">
          {aiClients().map((c) => (
            <Link key={c.slug} href={`/ai-clients/${c.slug}/`} className="dir__item">
              <Mark src={c.logo} size={44} />
              <span>
                <strong>{c.name}</strong>
                <small>Client setup</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="verify-connection">
        <article className="split split--aside split--top">
          <Head id="verify-connection" title={GUIDE} />
          <div className="prose">
            <p>Start with one account and a result you already know. Keep write access off for the test.</p>
            <ol>
              <li>Choose your <Link href="/ai-clients/">AI client</Link> and connect one tool. Ask the assistant to list the accounts it sees. Check the store name or property ID before you request data.</li>
              <li>Run a small check. For <Link href="/mcp-servers/google-search-console/claude/">Search Console in Claude</Link>, ask for the top five pages by clicks for the last complete week. For <Link href="/mcp-servers/shopify/claude/">Shopify in Claude</Link>, ask for the titles of five active products.</li>
              <li>Compare the result with the source account. If the numbers differ, check the date range, time zone and filters. If the tool is missing, review the account selected during sign-in and reconnect the client.</li>
            </ol>
          </div>
        </article>
      </section>
      <Close />
    </>
  );
}

import Link from "next/link";
import { Close, Crumbs, JsonLd, Mark, Head } from "@/components/ui";
import { Tabs } from "@/components/interactive";
import { aiClient, aiClients, guides } from "@/lib/data";
import { crumbsLd, meta } from "@/lib/seo";

export const metadata = meta({ title: "MCP Setup Guides: Connect Tools to Claude & ChatGPT", description: "Step-by-step guides to connect HubSpot, Shopify, Stripe, GA4, Klaviyo, QuickBooks and more to Claude, ChatGPT and Claude Code over MCP.", path: "/setup-guides/" });

const CLIENT_PAGE: Record<string, string> = { claude: "claude-desktop", chatgpt: "chatgpt", "claude-code": "claude-code" };

export default function SetupGuides() {
  const all = guides();
  const clients = Array.from(new Set(all.map((g) => g.client)));

  return (
    <>
      <JsonLd data={crumbsLd([{ name: "Home", path: "/" }, { name: "Setup guides", path: "/setup-guides/" }])} />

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

      <Close />
    </>
  );
}

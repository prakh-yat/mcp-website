import { Btn, Close, Crumbs, Faq, Head, JsonLd, StartBtn } from "@/components/ui";
import { Plans } from "@/components/pricing";
import { CompareTable } from "@/components/pricing-table";
import { ADD_ONS, PRICING_FAQ, PRICING_PLANS } from "@/lib/pricing";
import { SITE_NAME } from "@/lib/site";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "Awwtomation Pricing: Hosted MCP Server Plans and Limits",
  description:
    "Compare Awwtomation plans for hosted MCP servers: workspace, connection and team limits on Free, Starter, Studio, Legendary and Enterprise. 14-day trial, no card.",
  path: "/pricing/"
});

const FAQ = PRICING_FAQ.map((f) => ({ q: f.question, a: f.answer }));

export default function Pricing() {
  const offer = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${SITE_NAME} hosted MCP servers`,
    url: abs("/pricing/"),
    description: "Hosted MCP servers for your business tools, priced by workspaces, connections and team members. Tool calls are never metered.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: PRICING_PLANS.filter((p) => typeof p.monthlyUsd === "number").map((p) => ({
      "@type": "Offer",
      name: `${p.title} plan`,
      priceCurrency: "USD",
      price: String(p.monthlyUsd),
      url: abs("/pricing/"),
      availability: "https://schema.org/InStock"
    }))
  };

  return (
    <>
      <JsonLd data={[offer, faqLd(FAQ), crumbsLd([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing/" }])]} />

      <section className="hero hero--grid wrap" data-tone="yellow" aria-labelledby="hero-title">
        <div className="head" data-enter="">
          <Crumbs items={[{ name: "Home", path: "/" }, { name: "Pricing" }]} />
          <h1 className="h-hero" id="hero-title">
            Plans for hosted MCP servers
          </h1>
          <p className="lead">Priced on workspaces and connections, never on tool calls. Every plan reaches every integration, and new accounts get 14 days on Studio without a card.</p>
          <div className="actions">
            <StartBtn label="Start free trial" variant="ink" />
            <Btn href="/contact/" variant="ghost">
              Talk to sales
            </Btn>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="plans" aria-labelledby="plans-title">
        <Head id="plans-title" split title="Pick the plan that fits your workspace count" sub="Connections are pooled across the account, so you can spread them over workspaces however your team works." />
        <div className="mt-l">
          <Plans />
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" id="add-ons" aria-labelledby="addons-title">
        <Head id="addons-title" split title="Go past a limit without changing plan" sub="Add-ons follow your billing cycle and get the same yearly discount." />
        <div className="addons mt-l">
          {ADD_ONS.map((a) => (
            <article key={a.label} className="addon">
              <h3>{a.label}</h3>
              <b>{a.price}</b>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="compare" aria-labelledby="compare-title">
        <Head id="compare-title" split title="Every limit and feature, plan by plan" sub="The same numbers the product enforces, so what you read here is what your account gets." />
        <div className="mt-l">
          <CompareTable />
          <p className="scroll-hint">Swipe a table sideways to see every plan.</p>
          <p className="muted small mt">Prices are in USD and exclude any tax that applies. Seats come with the plan.</p>
        </div>
      </section>

      <section className="sec sec--tight wrap" data-tone="paper" aria-label="Compare Awwtomation with other platforms">
        <div className="callout">
          <div>
            <strong>Weighing Awwtomation against another platform?</strong>
            <p>Our comparison pages set each vendor&apos;s published prices beside ours, cite a source for every figure, and say where the other tool is the better choice.</p>
          </div>
          <div className="actions">
            <Btn href="/compare/awwtomation-vs-composio/" variant="ghost" size="sm">
              vs Composio
            </Btn>
            <Btn href="/compare/awwtomation-vs-zapier-mcp/" variant="ghost" size="sm">
              vs Zapier MCP
            </Btn>
            <Btn href="/compare/" variant="ink" size="sm">
              All comparisons
            </Btn>
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="Before you pick a plan" tone="fog" />
      <Close title="Start on the plan you need today" sub="Connect an account you already own, choose what the AI may touch, and get a secure MCP URL in minutes." />
    </>
  );
}

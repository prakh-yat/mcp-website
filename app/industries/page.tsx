import Link from "next/link";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn } from "@/components/ui";
import { industries, pick } from "@/lib/data";
import { abs, crumbsLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "MCP Use Cases by Industry",
  description: "Explore Model Context Protocol use cases for ecommerce, marketing agencies, marketplace sellers, SaaS teams and accounting firms. See workflows and example prompts.",
  path: "/industries/",
});

const FAQ = [
  { q: "What is a Model Context Protocol use case?", a: "An MCP use case is a task an AI client performs with connected tools. For example, a store operator can ask it to compare stock levels with active ads using data from both accounts." },
  { q: "What are practical MCP use cases for enterprise teams?", a: "Start with a report that pulls from several approved systems, such as a revenue review across billing, CRM and product analytics. Give each team access to the accounts it needs, and keep the sources read-only while testing." },
  { q: "How do I choose my first workflow?", a: "Pick a recurring question with a known answer and a clear set of data sources. Run it for one account and a short date range, then compare the answer with your existing report." },
];

export default function Industries() {
  const items = industries();
  return (
    <>
      <JsonLd data={[
        crumbsLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries/" }]),
        { "@context": "https://schema.org", "@type": "ItemList", name: "MCP use cases by industry", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: abs(`/industries/${item.slug}/`) })) }
      ]} />

      <section className="hero hero--grid wrap" data-tone="yellow" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Industries" }]} />
            <h1 className="h-hero" id="hero-title">
              MCP use cases by industry
            </h1>
          </div>
          <div>
            <p className="lead">The Model Context Protocol (MCP) lets AI clients work with the business tools you connect. Explore use cases for ecommerce, agencies, marketplaces, SaaS and accounting, with example prompts and the tools each one needs.</p>
            <div className="actions">
              <StartBtn />
              <Btn href="#industry-guides" variant="ghost">
                Explore industry guides
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="industry-guides" aria-label="Industry guides">
        <ul className="ind">
          {items.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}/`}>
                <div>
                  <h2>{i.name}</h2>
                  <p>{i.heroSub}</p>
                  <span className="link">
                    See {i.name.toLowerCase()} workflows
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
                <div className="ind__stack" aria-hidden>
                  {pick(i.servers)
                    .slice(0, 6)
                    .map((s) => (
                      <Mark key={s.slug} src={s.logo} size={56} />
                    ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="first-workflow">
        <div className="split split--aside split--top">
          <Head id="first-workflow" title="How to put an MCP server use case into practice" />
          <div className="prose">
            <ol>
              <li><strong>Pick a report you already check.</strong> Try comparing ad spend with store sales, reviewing renewals against open support tickets, or finding invoices that need follow-up.</li>
              <li><strong>Connect the accounts that hold the data.</strong> Use the <Link href="/mcp-servers/">MCP server directory</Link> to check which tools expose the records you need. Then follow the setup guide for your <Link href="/ai-clients/">MCP client</Link>.</li>
              <li><strong>Ask for sources and gaps.</strong> Give the AI the account, date range and metric. Compare its answer with the original records before sharing it or acting on it.</li>
            </ol>
            <p>For enterprise use cases that span several teams, compare workspace and access controls in the <Link href="/pricing/#compare">Enterprise plan comparison</Link>.</p>
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="Questions about MCP use cases" tone="paper" />
      <Close />
    </>
  );
}

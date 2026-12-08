import Link from "next/link";
import { Close, Crumbs, JsonLd, Mark, StartBtn, Btn } from "@/components/ui";
import { industries, pick } from "@/lib/data";
import { crumbsLd, meta } from "@/lib/seo";

export const metadata = meta({ title: "MCP for Ecommerce, Agencies, SaaS & Accounting", description: "How ecommerce brands, marketplace sellers, agencies, SaaS teams and accountants use MCP to put Shopify, HubSpot, ads and finance data inside Claude and ChatGPT.", path: "/industries/" });

export default function Industries() {
  return (
    <>
      <JsonLd data={crumbsLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries/" }])} />

      <section className="hero hero--grid wrap" data-tone="yellow" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Industries" }]} />
            <h1 className="h-hero" id="hero-title">
              MCP use cases by type of business
            </h1>
          </div>
          <div>
            <p className="lead">The prompts, tool stacks and permissions that work for stores, sellers, agencies, software teams and accountants.</p>
            <div className="actions">
              <StartBtn />
              <Btn href="/mcp-servers/" variant="ghost">
                Browse MCP servers
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-label="Industries">
        <ul className="ind">
          {industries().map((i) => (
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

      <Close />
    </>
  );
}

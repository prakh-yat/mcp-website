import Link from "next/link";
import { Arrow, BrandMark, Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn } from "@/components/ui";
import { HandoffTabs } from "@/components/home";
import { aiClient, industries, server, servers, stacks, type Stack } from "@/lib/data";
import { abs, crumbsLd, faqLd } from "@/lib/seo";

const TONE: Record<string, string> = {
  ecommerce: "yellow",
  advertising: "sky",
  "analytics-seo": "lavender",
  "payments-finance": "green",
  "crm-email-sms": "sky",
  support: "lavender",
  "ops-projects": "yellow",
  "content-social": "indigo"
};

/** A tool stack: several servers that answer one kind of question together, on one MCP URL. */
export function StackPage({ stack }: { stack: Stack }) {
  const all = servers();
  const members = stack.members.map((m) => all.find((s) => s.slug === m)!).filter(Boolean);
  const path = `/mcp-servers/${stack.slug}/`;
  const claude = aiClient("claude-desktop")!;
  const writable = (slug: string, tool: string) => {
    const t = server(slug)?.tools.find((x) => x.name === tool || x.name.endsWith(`_${tool}`));
    return t ? t.access !== "read" : false;
  };
  const handoffs = stack.handoffs.map((h) => ({
    label: h.label,
    prompt: h.prompt,
    outcome: h.outcome,
    calls: h.steps.flatMap((st) => {
      const s = all.find((x) => x.slug === st.slug);
      return st.tools.map((tool) => ({ logo: s?.logo || "", app: s?.name || st.slug, tool, write: writable(st.slug, tool) }));
    })
  }));

  const usedBy = industries().filter((i) => stack.members.filter((m) => i.servers.includes(m)).length >= 2);
  const others = stacks().filter((s) => s.slug !== stack.slug);
  const L = (slug: string) => all.find((s) => s.slug === slug)?.logo || "";
  const faq = stack.faq.map((f) => ({ q: f.question, a: f.answer }));

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${stack.heading} MCP stack`,
    description: stack.seo.description,
    url: abs(path),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: members.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: `${m.name} MCP server`, url: abs(`/mcp-servers/${m.slug}/`) }))
    }
  };
  const flows = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${stack.heading} cross-tool questions`,
    itemListElement: stack.handoffs.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.label, description: h.prompt }))
  };

  return (
    <>
      <JsonLd data={[collection, flows, faqLd(faq), crumbsLd([{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }, { name: `${stack.name} stack`, path }])]} />

      <section className="hero hero--grid wrap" data-tone={TONE[stack.slug] || "sky"} aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }, { name: `${stack.name} stack` }]} />
            <h1 className="h-hero mt" id="hero-title">
              {stack.heading} MCP stack for your AI
            </h1>
            <p className="lead">{stack.summary}</p>
            <div className="actions">
              <StartBtn label="Connect this stack" variant={["green", "indigo"].includes(TONE[stack.slug]) ? undefined : "ink"} />
              <Btn href="/contact/" variant="ghost">
                Talk to sales
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            <div className="mini sconn" aria-hidden>
              <p className="mini__h">
                <BrandMark size={24} />
                {stack.name} workspace
                <span className="tag tag--r" style={{ marginLeft: "auto" }}>
                  One MCP URL
                </span>
              </p>
              {members.map((m) => (
                <div key={m.slug} className="client-row">
                  <Mark src={m.logo} size={28} />
                  <span className="sconn__name">
                    <strong>{m.name}</strong>
                    <small>{m.categoryLabel}</small>
                  </span>
                  <span className="row">
                    <span className="tag tag--r">Connected</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="connections" aria-labelledby="connections-title">
        <Head id="connections-title" split title="The connections in this stack" sub={stack.intro} />
        <ul className="ldocs smembers mt-l">
          {members.map((m) => (
            <li key={m.slug}>
              <Link href={`/mcp-servers/${m.slug}/`}>
                <strong>
                  <Mark src={m.logo} size={34} />
                  {m.name} MCP server
                </strong>
                <span>{m.tagline}</span>
                <small>{m.categoryLabel}</small>
                <Arrow size={20} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" data-tone="indigo" id="workflows" aria-labelledby="workflows-title">
        <Head id="workflows-title" split title="One question, every connection" sub="The tool names are the ones your AI client really calls. Check any of them against the catalog on that integration's page." />
        <div className="mt-l">
          <HandoffTabs items={handoffs} client={{ name: claude.name, logo: claude.logo }} />
        </div>
      </section>

      {usedBy.length ? (
        <section className="sec wrap" data-tone="fog" id="who-uses" aria-labelledby="who-title">
          <div className="lgroup">
            <div>
              <h2 className="h2" id="who-title">
                Who runs this stack
              </h2>
              <p className="lgroup__text">Teams whose day already crosses these tools.</p>
            </div>
            <ul className="ldocs ldocs--compact">
              {usedBy.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}/`}>
                    <strong>{i.name}</strong>
                    <span>{i.heroSub.split(". ")[0].replace(/\.$/, "")}.</span>
                    <Arrow size={20} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="sec wrap" data-tone="paper" id="other-stacks" aria-labelledby="others-title">
        <Head id="others-title" split title="The other stacks" sub="Same URL, same controls. Most teams run two or three side by side." />
        <ul className="stack-rows mt-l">
          {others.map((st) => (
            <li key={st.slug}>
              <Link href={`/mcp-servers/${st.slug}/`}>
                <span className="stack-rows__logos" aria-hidden>
                  {st.members.slice(0, 4).map((m) => (
                    <Mark key={m} src={L(m)} size={34} />
                  ))}
                </span>
                <strong>{st.name}</strong>
                <span className="stack-rows__text">{st.summary}</span>
                <Arrow size={20} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faq} title={`Questions about the ${stack.inline} stack`} tone="fog" />
      <Close
        title={`Connect the ${stack.inline} stack to your AI`}
        sub={`Add ${members
          .slice(0, 3)
          .map((m) => m.name)
          .join(", ")} and the rest with accounts you already own, and get one secure MCP URL for all of them.`}
      />
    </>
  );
}

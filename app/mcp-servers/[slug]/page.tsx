import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark, Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, Pair, StartBtn, TextLink } from "@/components/ui";
import { ChatPanel, PromptChat } from "@/components/blocks";
import { FeaturePin } from "@/components/home";
import { SIGNUP_URL } from "@/lib/site";
import { ToolExplorer } from "@/components/interactive";
import { aiClient, guides, server, servers, stack, stacks } from "@/lib/data";
import { StackPage } from "@/components/stack-page";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };

/** A stored prompt as the user would type it: tidy spacing and closing punctuation. */
const asked = (p: string) => {
  const t = p.trim().replace(/\s+/g, " ");
  if (/[.?!]$/.test(t)) return t;
  return /^(how|what|which|who|whose|when|where|why|is|are|do|does|did|can|could|should|has|have|was|were|will|any)\b/i.test(t) ? `${t}?` : `${t}.`;
};
const codes = (xs: string[]) =>
  xs.map((x, i) => (
    <span key={x}>
      {i ? (i === xs.length - 1 ? " and " : ", ") : ""}
      <code>{x}</code>
    </span>
  ));
export const dynamicParams = false;
export const generateStaticParams = () => [...servers().map((s) => ({ slug: s.slug })), ...stacks().map((s) => ({ slug: s.slug }))];

export async function generateMetadata({ params }: P) {
  const slug = (await params).slug;
  const st = stack(slug);
  if (st) return meta({ title: st.seo.title, description: st.seo.description, path: `/mcp-servers/${st.slug}/`, noTitleSuffix: true, keywords: st.seo.keywords });
  const s = server(slug);
  if (!s) return {};
  return meta({ title: s.seoTitle, description: s.description, path: `/mcp-servers/${s.slug}/`, noTitleSuffix: true });
}

export default async function ServerPage({ params }: P) {
  const slug = (await params).slug;
  const st = stack(slug);
  if (st) return <StackPage stack={st} />;
  const s = server(slug);
  if (!s) notFound();
  const path = `/mcp-servers/${s.slug}/`;
  const prefix = s.tools[0]?.name.split("_")[0] || s.slug;
  const strip = (n: string) => n.replace(new RegExp(`^${prefix}_`), "");
  const byName = new Map(s.tools.map((t) => [strip(t.name), t]));
  const accessOf = (n: string) => (byName.get(n) || s.tools.find((t) => t.name === n || t.name.endsWith(`_${n}`)))?.access || "read";
  const first = s.prompts[0];
  const heroCalls = (first?.tools.length ? first.tools : s.tools.filter((t) => t.curated).slice(0, 3).map((t) => strip(t.name))).slice(0, 4);
  const related = servers().filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 8);
  const childGuides = guides().filter((g) => g.server === s.slug);
  const claude = aiClient("claude-desktop")!;
  const writes = s.stats.write > 0;
  const slides = s.prompts.slice(0, 3).map((p) => {
    const calls = p.tools.map((n) => ({ logo: s.logo, name: n, access: accessOf(n) }));
    const changing = calls.filter((c) => c.access !== "read").map((c) => c.name);
    const reply = p.answer || (changing.length ? `Done. The change is live in ${s.name}.` : `Here is what ${s.name} shows right now, read live from your account.`);
    return {
      title: `“${asked(p.prompt)}”`,
      body: changing.length ? (
        <>
          Claude calls {codes(p.tools)}.{" "}
          {changing.length === p.tools.length ? (
            <>
              {p.tools.length > 1 ? "Every one of them changes" : "That call changes"} {s.name} data, so {p.tools.length > 1 ? "they run" : "it runs"} only where writes are allowed on the connection.
            </>
          ) : (
            <>
              {codes(changing)} {changing.length > 1 ? "change" : "changes"} {s.name} data, so {changing.length > 1 ? "they run" : "it runs"} only where writes are allowed on the connection.
            </>
          )}
        </>
      ) : (
        <>
          Claude calls {codes(p.tools)}. {p.tools.length > 1 ? "Each call only reads" : "It only reads"}, so nothing in {s.name} changes.
        </>
      ),
      visual: <PromptChat clientLogo={claude.logo} ask={asked(p.prompt)} calls={calls.slice(0, 5)} reply={reply} />
    };
  });

  return (
    <>
      <JsonLd
        data={[
          faqLd(s.faq),
          crumbsLd([{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }, { name: `${s.name} MCP`, path }]),
          { "@context": "https://schema.org", "@type": "SoftwareApplication", name: `${s.name} MCP Server`, applicationCategory: "BusinessApplication", operatingSystem: "Web", url: abs(path), description: s.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
        ]}
      />

      {/* Hero */}
      <section className="hero hero--grid wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }, { name: s.name }]} />
            <Pair a={<Mark src={s.logo} alt={`${s.name} logo`} size={56} priority />} b={<BrandMark size={56} />} />
            <h1 className="h1 mt" id="hero-title">
              {s.name} MCP server
            </h1>
            <p className="lead">{s.heroSub}</p>
            <div className="actions">
              <StartBtn label={`Connect ${s.name}`} />
              <Btn href="#tools" variant="ghost">
                See the tools
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            <ChatPanel
              clientLogo={claude.logo}
              ask={first?.prompt || `What changed in ${s.name} this week?`}
              calls={heroCalls.map((n) => ({ logo: s.logo, name: n, access: accessOf(n) }))}
              reply={`Read from ${s.name} through Awwtomation. ${writes ? "Write tools stay off until you allow them." : "Every tool on this server is read-only."}`}
            />
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="sec wrap" data-tone="paper" id="tools" aria-labelledby="tools-title">
        <Head id="tools-title" split title={`Supported ${s.name} tools`} sub="Read tools only look. Write tools change data, and stay off until an owner or admin allows writes on the connection." />
        <div className="mt-l">
          <ToolExplorer tools={s.tools} groups={s.groups} prefix={prefix} triggers={s.triggers} />
        </div>
      </section>

      {/* Sample prompts, answered in Claude */}
      {slides.length > 1 && <FeaturePin id="prompts" variant="prompts" title={`Ask Claude about ${s.name}`} cta={{ label: `Connect ${s.name}`, href: SIGNUP_URL }} features={slides} />}

      {/* Guides and related */}
      <section className="sec wrap" data-tone="fog" aria-labelledby="more-title">
        {childGuides.length > 0 && (
          <div style={{ marginBottom: "clamp(56px, 6vw, 88px)" }}>
            <Head title={`${s.name} setup guides`} />
            <div className="grid grid--3 mt">
              {childGuides.map((g) => {
                const c = aiClient(g.client === "claude" ? "claude-desktop" : g.client);
                return (
                  <Link key={g.client} href={`/mcp-servers/${g.server}/${g.client}/`} className="card">
                    <Pair a={<Mark src={s.logo} size={40} />} b={<Mark src={c?.logo || claude.logo} size={40} />} />
                    <h3 className="h3 mt-s">{g.h1}</h3>
                    <div className="card__foot">
                      <span className="link">
                        Read the guide
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
        {related.length > 0 && (
          <>
            <div className="head--row">
              <Head id="more-title" title={`More ${s.categoryLabel.toLowerCase()} MCP servers`} />
              <TextLink href="/mcp-servers/">See every MCP server</TextLink>
            </div>
            <div className="dir mt">
              {related.map((r) => (
                <Link key={r.slug} href={`/mcp-servers/${r.slug}/`} className="dir__item">
                  <Mark src={r.logo} size={44} />
                  <span>
                    <strong>{r.name}</strong>
                    <small>{r.tagline}</small>
                  </span>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>

      <Faq items={s.faq} title={`${s.name} MCP questions`} tone="paper" />
      <Close title={`Connect ${s.name} to your AI`} sub={`Read-only to start. Allow writes on the connection when the AI should change ${s.name} data.`} />
    </>
  );
}

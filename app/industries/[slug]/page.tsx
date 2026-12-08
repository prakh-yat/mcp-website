import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn, TextLink } from "@/components/ui";
import { ChatPanel } from "@/components/blocks";
import { aiClient, industries, industry, pick, server } from "@/lib/data";
import { crumbsLd, faqLd, meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => industries().map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: P) {
  const i = industry((await params).slug);
  return i ? meta({ title: i.seoTitle, description: i.description, path: `/industries/${i.slug}/`, noTitleSuffix: true }) : {};
}

/** The first read tool a server offers, without its prefix, for the chat mock. */
function readTool(slug: string) {
  const s = server(slug);
  if (!s) return null;
  const t = s.tools.find((x) => x.access === "read" && x.curated) || s.tools.find((x) => x.access === "read") || s.tools[0];
  if (!t) return null;
  const prefix = s.tools[0].name.split("_")[0];
  return { logo: s.logo, name: t.name.replace(new RegExp(`^${prefix}_`), ""), access: t.access };
}

export default async function IndustryPage({ params }: P) {
  const i = industry((await params).slug);
  if (!i) notFound();
  const stack = pick(i.servers);
  const logoOf = (s: string) => stack.find((x) => x.slug === s)?.logo || pick([s])[0]?.logo;
  const lead = i.workflows[0];
  const calls = (lead?.servers || []).map(readTool).filter(Boolean) as { logo: string; name: string; access: string }[];
  const claude = aiClient("claude-desktop")!;

  return (
    <>
      <JsonLd data={[faqLd(i.faq), crumbsLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries/" }, { name: i.name, path: `/industries/${i.slug}/` }])]} />

      {/* Hero */}
      <section className="hero hero--grid wrap" data-tone="green" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Industries", path: "/industries/" }, { name: i.name }]} />
            <h1 className={`h1${i.h1.length > 46 ? " h1--long" : ""}`} id="hero-title">
              {i.h1}
            </h1>
            <p className="lead">{i.heroSub}</p>
            <div className="actions">
              <StartBtn />
              <Btn href="#workflows" variant="ghost">
                See the workflows
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            {lead && <ChatPanel clientLogo={claude.logo} ask={lead.prompt} calls={calls} reply={lead.outcome} />}
          </div>
        </div>
      </section>

      {/* Pains */}
      <section className="sec wrap" data-tone="fog" aria-labelledby="pain-title">
        <div className="split split--aside">
          <div className="sticky">
            <Head id="pain-title" title="Where the hours go today" sub="The copy-and-paste work an AI with access to your tools can take over." />
          </div>
          <dl className="dl">
            {i.pains.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Workflows */}
      <section className="sec wrap" data-tone="paper" id="workflows" aria-labelledby="flow-title">
        <div className="split split--aside">
          <div className="sticky">
            <Head id="flow-title" title={`Workflows ${i.name.toLowerCase()} teams run each week`} sub="Ask in plain language. The assistant calls the tools it needs and answers in one reply." />
          </div>
          <div className="prompts">
            {i.workflows.map((w) => (
              <div key={w.title} className="prompt">
                <div className="row" style={{ gap: 10, justifyContent: "space-between", flexWrap: "nowrap" }}>
                  <h3 style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--mute)" }}>{w.title}</h3>
                  <span className="row" style={{ gap: 4, flexWrap: "nowrap" }} aria-hidden>
                    {w.servers.map((s) => logoOf(s) && <Mark key={s} src={logoOf(s)!} size={24} />)}
                  </span>
                </div>
                <q>{w.prompt}</q>
                <p className="muted small">{w.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Servers */}
      <section className="sec wrap" data-tone="fog" aria-labelledby="stack-title">
        <div className="head--row">
          <Head id="stack-title" title="MCP servers in this playbook" />
          <TextLink href="/mcp-servers/">See every MCP server</TextLink>
        </div>
        <div className="dir mt-l">
          {stack.map((s) => (
            <Link key={s.slug} href={`/mcp-servers/${s.slug}/`} className="dir__item">
              <Mark src={s.logo} size={44} />
              <span>
                <strong>{s.name}</strong>
                <small>{s.tagline}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Faq items={i.faq} title={`MCP for ${i.name.toLowerCase()}: questions`} tone="paper" />
      <Close title={`Put your ${i.name.toLowerCase()} tools in one AI`} />
    </>
  );
}

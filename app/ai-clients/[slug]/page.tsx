import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, Pair, BrandMark, StartBtn, TextLink } from "@/components/ui";
import { ClientWindow, PromptChat } from "@/components/blocks";
import { FeaturePin } from "@/components/home";
import { Steps } from "@/components/setup";
import { aiClient, aiClients, guides, pick, server } from "@/lib/data";
import { crumbsLd, meta } from "@/lib/seo";
import { formatPrompt } from "@/lib/server-seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => aiClients().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: P) {
  const c = aiClient((await params).slug);
  if (!c) return {};
  return meta({ title: c.seoTitle, description: c.description, path: `/ai-clients/${c.slug}/`, noTitleSuffix: true });
}

const GUIDE_KEY: Record<string, string> = { "claude-desktop": "claude", "claude-web": "claude", "claude-connectors": "claude", chatgpt: "chatgpt", "claude-code": "claude-code" };
const STATUS_LABELS: Record<string, string> = {
  supported: "Supported",
  advanced: "Additional requirements",
  "not-available": "Unavailable",
  "not-documented": "Unconfirmed",
};

export default async function ClientPage({ params }: P) {
  const c = aiClient((await params).slug);
  if (!c) notFound();
  const path = `/ai-clients/${c.slug}/`;
  const related = c.related.flatMap((slug) => { const client = aiClient(slug); return client ? [client] : []; });
  const clientGuides = guides().filter((g) => g.client === GUIDE_KEY[c.slug]);
  const tools = pick([...new Set([c.example.server, ...clientGuides.map((g) => g.server), "shopify", "stripe", "hubspot"])]).slice(0, 4);
  const terminal = c.group === "editor";
  const code = c.steps.find((s) => s.code)?.code;
  const slides = [...new Set([c.example.server, "shopify", "stripe", "hubspot"])].slice(0, 3).flatMap((slug) => {
    const s = server(slug);
    if (!s) return [];
    const sample = s.prompts.find((p) => p.answer && p.tools.length && p.tools.every((name) => (
      s.tools.find((tool) => tool.name === name || tool.name.endsWith(`_${name}`))?.access === "read"
    )));
    if (!sample?.answer) return [];

    const ask = formatPrompt(sample.prompt);
    const calls = sample.tools.map((name) => ({ logo: s.logo, name, access: "read" }));
    return [{
      title: `“${ask}”`,
      body: `Awwtomation uses read-only ${s.name} tools to answer this prompt.`,
      visual: <PromptChat client={c.name} clientLogo={c.logo} ask={ask} calls={calls} reply={sample.answer} status="Example conversation" />
    }];
  });

  return (
    <>
      <JsonLd
        data={[crumbsLd([{ name: "Home", path: "/" }, { name: "AI clients", path: "/ai-clients/" }, { name: c.name, path }])]}
      />

      {/* Hero */}
      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "AI clients", path: "/ai-clients/" }, { name: c.name }]} />
            <Pair a={<Mark src={c.logo} alt={`${c.name} logo`} size={56} priority />} b={<BrandMark size={56} />} />
            <h1 className={`h1 mt${c.h1.length > 46 ? " h1--long" : ""}`} id="hero-title">
              {c.h1}
            </h1>
            <p className="lead">{c.heroSub}</p>
            <div className="actions">
              <StartBtn label={`Connect ${c.name}`} />
              <Btn href="#setup" variant="ghost">See setup steps</Btn>
            </div>
          </div>
          <div data-enter-late="">
            {c.setupNote ? (
              <div className="card">
                <h2 className="h3">Check compatibility first</h2>
                <p className="muted">{c.setupNote}</p>
                <p className="mt-s"><TextLink href="#compatibility">See supported apps and plans</TextLink></p>
              </div>
            ) : terminal && code ? (
              <div className="term" style={{ fontSize: "0.86rem", padding: "26px 28px", boxShadow: "var(--shadow-l)", whiteSpace: "pre", lineHeight: 1.75 }} role="img" aria-label={`Adding Awwtomation in ${c.name}`}>
                <span className="dim">{`# ${code.label}`}</span>
                {"\n"}
                {code.value}
                {"\n\n"}
                <span className="ok">✓ awwtomation connected</span>
              </div>
            ) : (
              <ClientWindow client={c.name} logo={c.logo} tools={tools.map((t) => ({ name: t.name, logo: t.logo }))} />
            )}
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="setup" aria-labelledby="setup-title">
        <div className="split split--aside split--top">
          <div className="sticky">
            <Head id="setup-title" title={c.setupTitle} />
            <p className="lead mt-s">{c.quickAnswer}</p>
            <p className="mt-s"><TextLink href="#compatibility">Check compatibility and permissions</TextLink></p>
            {c.documentation && <p className="small mt-s"><Link className="under" href={c.documentation}>Official {c.name} documentation</Link></p>}
          </div>
          <Steps steps={c.steps} />
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" id="compatibility" aria-labelledby="compatibility-title">
        <Head id="compatibility-title" title={`${c.name} MCP compatibility`} />
        <div className="prose mt-l" style={{ maxWidth: "none" }}>
          <div className="prose-table" role="region" aria-labelledby="compatibility-title" tabIndex={0}>
            <table>
              <thead><tr><th scope="col">App or plan</th><th scope="col">Where</th><th scope="col">Availability</th><th scope="col">Access and sign-in</th></tr></thead>
              <tbody>
                {c.surfaces.map((s) => (
                  <tr key={s.name}>
                    <th scope="row" style={{ background: "transparent" }}>{s.name}</th>
                    <td>{s.where}</td>
                    <td>{STATUS_LABELS[s.status] ?? s.status}</td>
                    <td>{s.auth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {slides.length > 1 && (
        <FeaturePin
          id="prompts"
          variant="prompts"
          title={`Example prompts for ${c.name}`}
          cta={{ label: "See setup steps", href: "#setup" }}
          features={slides}
        />
      )}

      <section className="sec wrap" data-tone="paper" aria-labelledby="example-title">
        <div className="split split--aside split--top">
          <Head id="example-title" title={c.example.title} />
          <div className="prose">
            <p>{c.example.text}</p>
            <blockquote><p>{c.example.prompt}</p></blockquote>
            <p><Link href={`/mcp-servers/${c.example.server}/`}>Explore the {tools[0]?.name} MCP server</Link></p>
            <h3>If the tools do not appear</h3>
            <p>{c.troubleshooting}</p>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" id="guides" aria-labelledby={clientGuides.length ? "guides-title" : "others-title"}>
        {clientGuides.length > 0 && (
          <div style={{ marginBottom: "clamp(56px, 6vw, 88px)" }}>
            <Head id="guides-title" title={`Tool guides for ${c.name}`} />
            <div className="dir mt">
              {clientGuides.map((g) => (
                <Link key={g.server} href={`/mcp-servers/${g.server}/${g.client}/`} className="dir__item">
                  <Mark src={g.logo} size={44} />
                  <span>
                    <strong>{g.serverName}</strong>
                    <small>{g.h1}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
        <div className="head--row">
          <Head id="others-title" title="Other AI clients" />
          <TextLink href="/ai-clients/">See every AI client</TextLink>
        </div>
        <div className="dir mt">
          {related.map((r) => (
            <Link key={r.slug} href={`/ai-clients/${r.slug}/`} className="dir__item">
              <Mark src={r.logo} size={44} />
              <span>
                <strong>{r.name}</strong>
                <small>Setup guide</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Faq items={c.faq} title={`${c.name} MCP questions`} tone="paper" note={false} />
      <Close title={`Add your tools to ${c.name}`} />
    </>
  );
}

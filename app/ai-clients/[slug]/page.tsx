import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn, Close, Crumbs, Head, JsonLd, Mark, Pair, BrandMark, StartBtn, TextLink } from "@/components/ui";
import { ClientWindow } from "@/components/blocks";
import { aiClient, aiClients, featured, guides } from "@/lib/data";
import { crumbsLd, meta } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => aiClients().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: P) {
  const c = aiClient((await params).slug);
  if (!c) return {};
  return meta({ title: c.seoTitle, description: c.description, path: `/ai-clients/${c.slug}/`, noTitleSuffix: true });
}

const GUIDE_KEY: Record<string, string> = { "claude-desktop": "claude", "claude-web": "claude", "claude-connectors": "claude", chatgpt: "chatgpt", "claude-code": "claude-code" };

export default async function ClientPage({ params }: P) {
  const c = aiClient((await params).slug);
  if (!c) notFound();
  const path = `/ai-clients/${c.slug}/`;
  const tools = featured().slice(0, 4);
  const related = c.related.map((r) => aiClient(r)).filter(Boolean) as NonNullable<ReturnType<typeof aiClient>>[];
  const clientGuides = guides().filter((g) => g.client === GUIDE_KEY[c.slug]);
  const terminal = c.group === "editor";
  const code = c.steps.find((s) => s.code)?.code;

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
              <Btn href={clientGuides.length ? "#guides" : "/mcp-servers/"} variant="ghost">
                {clientGuides.length ? "See tool guides" : "Browse MCP servers"}
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            {terminal && code ? (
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

      {/* Guides and related */}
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

      <Close title={`Add your tools to ${c.name}`} />
    </>
  );
}

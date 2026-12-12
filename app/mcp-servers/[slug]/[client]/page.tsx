import Link from "next/link";
import { notFound } from "next/navigation";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, Pair, StartBtn } from "@/components/ui";
import { ClientWindow } from "@/components/blocks";
import { Code } from "@/components/interactive";
import { Steps } from "@/components/setup";
import { aiClient, guide, guides } from "@/lib/data";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";
import { CLAUDE_CODE_CMD, MCP_URL } from "@/lib/site";

type P = { params: Promise<{ slug: string; client: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides().map((g) => ({ slug: g.server, client: g.client }));

const CLIENT_PAGE: Record<string, string> = { claude: "claude-desktop", chatgpt: "chatgpt", "claude-code": "claude-code" };

export async function generateMetadata({ params }: P) {
  const { slug, client } = await params;
  const g = guide(slug, client);
  if (!g) return {};
  return meta({ title: g.seoTitle, description: g.description, path: `/mcp-servers/${slug}/${client}/`, noTitleSuffix: true });
}

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function GuidePage({ params }: P) {
  const { slug, client } = await params;
  const g = guide(slug, client);
  if (!g) notFound();
  const cp = CLIENT_PAGE[g.client] || g.client;
  const c = aiClient(cp);
  const clientLogo = c?.logo || "/ai-clients/openai.svg";
  const path = `/mcp-servers/${g.server}/${g.client}/`;
  const first = g.prompts.find((p) => p.role === "first_check") || g.prompts[0];
  const rest = g.prompts.filter((p) => p !== first);
  const sameServer = guides().filter(x => x.server === g.server && x.client !== g.client);
  const sameClient = guides().filter(x => x.client === g.client);
  const start = sameClient.findIndex(x => x.server === g.server);
  const siblings = [...sameServer, ...sameClient.slice(start + 1), ...sameClient.slice(0, start)].slice(0, 6);
  const fixes = g.troubleshooting.map((t) => {
    const i = t.indexOf(": ");
    return i > 0 ? { q: t.slice(0, i), a: t.slice(i + 2) } : { q: t, a: "" };
  });

  return (
    <>
      <JsonLd
        data={[
          faqLd(g.faq),
          crumbsLd([
            { name: "Home", path: "/" },
            { name: "MCP servers", path: "/mcp-servers/" },
            { name: `${g.serverName} MCP`, path: `/mcp-servers/${g.server}/` },
            { name: g.clientName, path }
          ]),
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: g.h1,
            description: g.description,
            url: abs(path),
            step: [{ "@type": "HowToStep", name: `Connect ${g.serverName}`, text: g.connectStep }, ...g.steps.map((s) => ({ "@type": "HowToStep", name: s.title, text: s.text }))]
          }
        ]}
      />

      {/* Hero */}
      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs items={[{ name: "MCP servers", path: "/mcp-servers/" }, { name: g.serverName, path: `/mcp-servers/${g.server}/` }, { name: g.clientName }]} />
            <Pair a={<Mark src={g.logo} alt={`${g.serverName} logo`} size={56} priority />} b={<Mark src={clientLogo} alt={`${g.clientName} logo`} size={56} priority />} />
            <h1 className={`h1 mt${g.h1.length > 46 ? " h1--long" : ""}`} id="hero-title">
              {g.h1}
            </h1>
            <p className="lead">{g.answer}</p>
            <div className="actions">
              <StartBtn label={`Connect ${g.serverName}`} />
              <Btn href="#steps" variant="ghost">
                Go to the steps
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            {g.client === "claude-code" ? (
              <div className="term" style={{ fontSize: "0.86rem", padding: "26px 28px", boxShadow: "var(--shadow-l)" }} role="img" aria-label={`Adding Awwtomation to Claude Code for ${g.serverName}`}>
                <span className="p">$</span> {CLAUDE_CODE_CMD}
                <br />
                <span className="dim">Added HTTP MCP server awwtomation</span>
                <br />
                <br />
                <span className="p">$</span> claude
                <br />
                <span className="p">&gt;</span> /mcp
                <br />
                <span className="dim">awwtomation · authenticate in browser</span> <span className="ok">✓ signed in</span>
                <br />
                <br />
                <span className="p">&gt;</span> {first?.text}
              </div>
            ) : (
              <ClientWindow client={g.clientName} logo={clientLogo} tools={[{ name: `${g.serverName}`, logo: g.logo }]} />
            )}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="sec wrap" data-tone="fog" id="steps" aria-labelledby="steps-title">
        <div className="split split--aside">
          <div className="sticky">
            <Head id="steps-title" title={`Set up ${g.serverName} in ${g.clientName}`} sub={`One connection in Awwtomation, one URL in ${g.clientName}. Credentials stay on Awwtomation's servers.`} />
          </div>
          <div className="panel">
            <Steps steps={[{ title: `Connect ${g.serverName} in Awwtomation`, text: g.connectStep }, ...g.steps]} />
            {first && (
              <div className="mt">
                <Code label="First prompt" value={first.text} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Prompts */}
      <section className="sec wrap" data-tone="paper" aria-labelledby="ask-title">
        <div className="split split--aside">
          <div className="sticky">
            <Head id="ask-title" title={`Prompts for ${g.serverName} in ${g.clientName}`} sub={g.nativePrompt?.why} />
          </div>
          <div className="prompts">
            {[...(g.nativePrompt ? [{ text: g.nativePrompt.text, tools: g.nativePrompt.tools }] : []), ...rest].map((p) => (
              <div key={p.text} className="prompt">
                <q>{p.text}</q>
                <div className="row">
                  {p.tools.slice(0, 4).map((t) => (
                    <code key={t}>{t}</code>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writes and accounts */}
      {(g.writeExample || g.multiAccount) && (
        <section className="sec wrap" data-tone="fog" aria-labelledby="write-title">
          <Head id="write-title" split title={`When ${g.clientName} should change ${g.serverName} data`} sub={`Writes need a tick for ${g.serverName} on the Awwtomation consent screen. Leave it off for clients that only report.`} />
          <div className="grid grid--2 mt-l">
            {g.writeExample && (
              <div className="card">
                <span className="tag tag--w">Needs write access</span>
                <p className="h3 mt-s">“{g.writeExample.text}”</p>
                <div className="row mt-s" style={{ gap: 6 }}>
                  {g.writeExample.tools.map((t) => (
                    <code key={t} className="tag mono" style={{ fontWeight: 500 }}>
                      {t}
                    </code>
                  ))}
                </div>
              </div>
            )}
            <div className="card">
              <span className="tag">Accounts</span>
              <p className="h3 mt-s">{g.multiAccount}</p>
              <p className="muted mt-s">Ask {g.clientName} to run list_connections when you are not sure which account it reached.</p>
            </div>
          </div>
        </section>
      )}

      {/* Troubleshooting */}
      {fixes.length > 0 && (
        <section className="sec wrap" data-tone="paper" aria-labelledby="fix-title">
          <div className="split split--aside">
            <h2 className="h2" id="fix-title">
              Fixes for common problems
            </h2>
            <dl className="dl">
              {fixes.map((f) => (
                <div key={f.q}>
                  <dt>{f.q}</dt>
                  <dd>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {/* Related guides */}
      {siblings.length > 0 && (
        <section className="sec wrap" data-tone="fog" aria-labelledby="rel-title">
          <Head id="rel-title" title="Related setup guides" />
          <div className="grid grid--3 mt">
            {siblings.map((x) => {
              const xc = aiClient(CLIENT_PAGE[x.client] || x.client);
              return (
                <Link key={x.server + x.client} href={`/mcp-servers/${x.server}/${x.client}/`} className="card">
                  <Pair a={<Mark src={x.logo} size={40} />} b={<Mark src={xc?.logo || clientLogo} size={40} />} />
                  <h3 className="h3 mt-s">{x.h1}</h3>
                  <div className="card__foot">
                    <span className="link">
                      Read the guide <ArrowIcon />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="mt muted">
            Every {g.serverName} tool is listed on the <Link className="under" href={`/mcp-servers/${g.server}/`}>{g.serverName} MCP server page</Link>. The URL for every client is <span className="mono">{MCP_URL}</span>.
          </p>
        </section>
      )}

      <Faq items={g.faq} title={`${g.serverName} and ${g.clientName} questions`} tone="paper" />
      <Close title={`Connect ${g.serverName} to ${g.clientName}`} sub="Free Common plan, read-only to start, no card needed." />
    </>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark, Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, Pair, StartBtn, TextLink } from "@/components/ui";
import { ChatPanel, PromptChat } from "@/components/blocks";
import { FeaturePin } from "@/components/home";
import { SIGNUP_URL } from "@/lib/site";
import { docsFor } from "@/lib/docs";
import { Steps } from "@/components/setup";
import { CLIENT_LINES, H1_CLIENTS, extraFaq, formatPrompt, neighbours, serverTitle, setupSteps } from "@/lib/server-seo";
import { ToolExplorer } from "@/components/interactive";
import { aiClient, guides, server, servers, stack, stacks } from "@/lib/data";
import { StackPage } from "@/components/stack-page";
import { abs, crumbsLd, faqLd, howToLd, meta, organization } from "@/lib/seo";

type P = { params: Promise<{ slug: string }> };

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
  return meta({ title: serverTitle(s), description: s.description, path: `/mcp-servers/${s.slug}/`, noTitleSuffix: true });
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
  // Distribute links across each category instead of sending every page to the first eight.
  const peers = servers().filter(x => x.category === s.category);
  const related = neighbours(peers, s.slug, new Set(), 8);
  const workflows = stacks().filter(st => st.members.includes(s.slug));
  const explore = neighbours(servers(), s.slug, new Set(related.map((r) => r.slug)));
  const childGuides = guides().filter((g) => g.server === s.slug);
  const steps = setupSteps(s);
  const docs = docsFor(s.slug);
  const faq = [...s.faq, ...extraFaq(s)];
  const clientCards = CLIENT_LINES.map(({ slug: c, line }) => {
    const client = aiClient(c);
    if (!client) return null;
    const own = childGuides.find((g) => (g.client === "claude" ? "claude-desktop" : g.client) === c);
    return { client, line: line(s.name), href: own ? `/mcp-servers/${s.slug}/${own.client}/` : `/ai-clients/${c}/`, own: Boolean(own) };
  }).filter(Boolean) as { client: NonNullable<ReturnType<typeof aiClient>>; line: string; href: string; own: boolean }[];
  const claude = aiClient("claude-desktop")!;
  const writes = s.stats.write > 0;
  const operations = s.stats.read + s.stats.write;
  const slides = s.prompts.slice(0, 3).map((p) => {
    const ask = formatPrompt(p.prompt);
    const calls = p.tools.map((n) => ({ logo: s.logo, name: n, access: accessOf(n) }));
    const changing = calls.filter((c) => c.access !== "read").map((c) => c.name);
    const reply = p.answer || (changing.length ? `Done. The change is live in ${s.name}.` : `Here is what ${s.name} shows right now, read live from your account.`);
    return {
      title: `“${ask}”`,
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
      visual: <PromptChat clientLogo={claude.logo} ask={ask} calls={calls.slice(0, 5)} reply={reply} />
    };
  });

  return (
    <>
      <JsonLd
        data={[
          faqLd(faq),
          crumbsLd([{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }, { name: `${s.name} MCP server`, path }]),
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: `${s.name} MCP Server`,
            applicationCategory: "BusinessApplication",
            applicationSubCategory: "MCP server",
            operatingSystem: "Web",
            url: abs(path),
            description: s.description,
            featureList: s.tools.filter((t) => t.curated).slice(0, 12).map((t) => t.summary),
            provider: organization,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
          },
          howToLd({ name: `How to connect the ${s.name} MCP server to Claude, ChatGPT and Codex`, description: s.answer, path, steps }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `MCP servers like ${s.name}`,
            itemListElement: [...related, ...explore].map((r, i) => ({ "@type": "ListItem", position: i + 1, name: `${r.name} MCP server`, url: abs(`/mcp-servers/${r.slug}/`) }))
          }
        ]}
      />

      {/* Hero */}
      <section className="hero hero--grid wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "MCP servers", path: "/mcp-servers/" }, { name: s.name }]} />
            <Pair a={<Mark src={s.logo} alt={`${s.name} logo`} size={56} priority />} b={<BrandMark size={56} />} />
            <h1 className="h1 mt" id="hero-title">
              {s.name} MCP server <span className="h1__for">{H1_CLIENTS}</span>
            </h1>
            <p className="lead">{s.heroSub}</p>
            <p className="fact">
              <span>{operations} operations</span>
              <span aria-hidden>·</span>
              <span>
                {s.stats.read} read, {s.stats.write} write
              </span>
              <span aria-hidden>·</span>
              <span>Hosted, nothing to install</span>
              <span aria-hidden>·</span>
              <span>Free plan</span>
            </p>
            <div className="actions">
              <StartBtn label={`Connect ${s.name}`} />
              <Btn href={docs} variant="ghost">
                {`${s.name} docs`}
              </Btn>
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

      {/* What it is: the short answer people search for, then what it covers */}
      <section className="sec wrap" data-tone="paper" aria-labelledby="what-title">
        <div className="split split--aside">
          <div className="sticky">
            <Head id="what-title" title={`What is the ${s.name} MCP server?`} sub={s.tagline} />
          </div>
          <div className="panel">
            <p className="answer__p">{s.answer}</p>
            {s.intro.map((p) => (
              <p key={p} className="mt-s">
                {p}
              </p>
            ))}
            <dl className="facts mt">
              <div>
                <dt>Operations</dt>
                <dd>{operations}</dd>
              </div>
              <div>
                <dt>Read</dt>
                <dd>{s.stats.read}</dd>
              </div>
              <div>
                <dt>Write</dt>
                <dd>{s.stats.write}</dd>
              </div>
              {s.stats.triggers > 0 && (
                <div>
                  <dt>Triggers</dt>
                  <dd>{s.stats.triggers}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="sec wrap" data-tone="paper" id="tools" aria-labelledby="tools-title">
        <Head id="tools-title" split title={`Supported ${s.name} tools`} sub="Read tools only look. Write tools change data, and stay off until an owner or admin allows writes on the connection." />
        <div className="mt-l">
          {s.tools.length < operations && (
            <p className="muted mt-s">This list shows {s.tools.length} tools. See the <a className="under" href={docs}>{s.name} documentation</a> for setup and access details.</p>
          )}
          <ToolExplorer tools={s.tools} groups={s.groups} prefix={prefix} triggers={s.triggers} />
        </div>
      </section>

      {/* Setup, as numbered steps (also the HowTo above) */}
      <section className="sec wrap" data-tone="fog" id="setup" aria-labelledby="setup-title">
        <div className="split split--aside">
          <div className="sticky">
            <Head id="setup-title" title={`How to connect ${s.name} to Claude, ChatGPT and Codex`} sub={`One ${s.name} connection in Awwtomation, one MCP URL in your AI client. Nothing to deploy and nothing to install.`} />
          </div>
          <div className="panel">
            <Steps steps={steps} />
            <p className="mt">
              <a className="under" href={docs}>
                Read the full {s.name} setup guide in the Awwtomation docs
              </a>
            </p>
            {s.fields.length > 0 && (
              <div className="needs mt">
                <h3 className="h3">What you need from {s.name}</h3>
                <ul>
                  {s.fields.map((f) => (
                    <li key={f.label}>
                      {f.label}
                      {!f.required && <span className="tag">Optional</span>}
                    </li>
                  ))}
                </ul>
                {s.docsUrl && (
                  <p className="mt-s">
                    <a className="under" href={s.docsUrl} target="_blank" rel="noopener">
                      Where to find these in {s.name}&rsquo;s documentation
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sample prompts, answered in Claude */}
      {slides.length > 1 && <FeaturePin id="prompts" variant="prompts" title={`Ask Claude about ${s.name}`} cta={{ label: `Connect ${s.name}`, href: SIGNUP_URL }} features={slides} />}

      {/* The same server in each AI client */}
      <section className="sec wrap" data-tone="paper" aria-labelledby="clients-title">
        <Head id="clients-title" title={`Use the ${s.name} MCP server in your AI client`} sub="One hosted endpoint, added once per client. The same tools and the same permissions, whichever app the question comes from." />
        <div className="grid grid--4 mt">
          {clientCards.map(({ client, line, href, own }) => (
            <Link key={client.slug} href={href} className="card card--client">
              <Pair a={<Mark src={s.logo} size={36} />} b={<Mark src={client.logo} size={36} />} />
              <h3 className="h3 mt-s">
                {s.name} MCP in {client.name}
              </h3>
              <p>{line}</p>
              <span className="link mt-s">{own ? `${s.name} in ${client.name} guide` : `${client.name} setup`}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Guides and related */}
      <section className="sec wrap" data-tone="fog" aria-labelledby="more-title">
        {workflows.length > 0 && (
          <div className="prose" style={{ marginBottom: "clamp(40px, 5vw, 64px)" }}>
            <h2>Use {s.name} with other tools</h2>
            <ul>
              {workflows.map(st => (
                <li key={st.slug}><Link href={`/mcp-servers/${st.slug}/`}>{st.name} MCP stack</Link> · {st.summary}</li>
              ))}
            </ul>
          </div>
        )}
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
                    <strong>{r.name} MCP server</strong>
                    <small>{r.tagline}</small>
                  </span>
                </Link>
              ))}
            </div>
          </>
        )}
        {explore.length > 0 && (
          <div style={{ marginTop: related.length || childGuides.length ? "clamp(56px, 6vw, 88px)" : undefined }}>
            <Head title="Explore other MCP servers" sub="Every one runs on the same hosted URL, with the same read-only start." />
            <div className="dir mt">
              {explore.map((r) => (
                <Link key={r.slug} href={`/mcp-servers/${r.slug}/`} className="dir__item">
                  <Mark src={r.logo} size={44} />
                  <span>
                    <strong>{r.name} MCP server</strong>
                    <small>{r.tagline}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <Faq items={faq} title={`${s.name} MCP server questions`} tone="paper" />
      <Close title={`Connect ${s.name} to your AI`} sub={`Read-only to start. Allow writes on the connection when the AI should change ${s.name} data.`} />
    </>
  );
}

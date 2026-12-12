import Link from "next/link";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn } from "@/components/ui";
import { aiClients } from "@/lib/data";
import { crumbsLd, faqLd, guideDirectoryLd, meta } from "@/lib/seo";
import { MCP_URL } from "@/lib/site";

export const metadata = meta({
  title: "MCP Clients and Setup Guides for AI Tools",
  description: "Compare MCP clients for chat and coding, including Claude, ChatGPT, Cursor and Codex. Find setup steps, OAuth instructions and remote MCP compatibility.",
  path: "/ai-clients/"
});

const GUIDE = "Which MCP client fits your work?";

const GROUPS: { id: string; title: string; sub: string }[] = [
  { id: "desktop", title: "Chat assistants", sub: "For reports, questions and everyday work with your data." },
  { id: "editor", title: "Coding agents and editors", sub: "For engineers who want real store, CRM or billing data next to the code." },
  { id: "personal", title: "Personal agents", sub: "Check which apps and account features support a custom remote server before connecting." }
];

const FAQ = [
  { q: "What is an MCP client?", a: "The AI app that calls MCP servers: Claude, ChatGPT, Cursor and so on. It reads the list of tools a server offers and decides when to call them while it answers you." },
  { q: "Which MCP clients can use the Awwtomation URL?", a: "Use a client that supports remote MCP over HTTP and OAuth, such as Claude, Cursor or Codex. Some apps restrict custom servers to specific surfaces, plans or workspace roles. Each guide explains where to set it up." },
  { q: "Which client should I start with?", a: "Claude Desktop or claude.ai for analysis and reports, ChatGPT if your team already works there, and Claude Code or Cursor for engineering work that needs real data." },
  { q: "Can different clients reach different tools?", a: "Yes. Authorize each client separately and choose its connections. The permissions on each connection still apply, including read-only access." },
  { q: "What’s the difference between a local and remote MCP server?", a: "A local MCP server runs as a process on your computer. A remote MCP server runs behind a URL, so the client reaches it over the internet. Awwtomation hosts a remote server for the business tools you connect." }
];

const first = (t: string) => `${t.split(". ")[0].replace(/\.$/, "")}.`;

export default function ClientsHub() {
  const all = aiClients();
  const groups = GROUPS.map((g) => ({ ...g, items: all.filter((c) => c.group === g.id) })).filter((g) => g.items.length);

  return (
    <>
      <JsonLd data={[
        crumbsLd([{ name: "Home", path: "/" }, { name: "AI clients", path: "/ai-clients/" }]),
        faqLd(FAQ),
        ...guideDirectoryLd("/ai-clients/", "MCP client setup guides",
          groups.flatMap(g => g.items.map(c => ({ name: c.name, path: `/ai-clients/${c.slug}/` }))),
          GUIDE, "pick-client")
      ]} />

      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "AI clients" }]} />
            <h1 className="h-hero" id="hero-title">
              MCP clients for your business tools
            </h1>
          </div>
          <div>
            <p className="lead">Find out how to add a remote Model Context Protocol (MCP) server to Claude, ChatGPT, Cursor, Codex, and other AI clients. Each guide covers the setup, sign-in, and access limits for that client.</p>
            <div className="actions">
              <StartBtn />
              <Btn href="#client-guides" variant="ghost">
                Browse client guides
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="client-guides" aria-label="MCP client setup guides">
        <div style={{ display: "grid", gap: "clamp(56px, 6vw, 88px)" }}>
          {groups.map((g) => (
            <div key={g.id} className="split split--aside split--top">
              <div className="sticky">
                <h2 className="h3" style={{ fontSize: "1.3rem" }}>
                  {g.title}
                </h2>
                <p className="muted mt-xs">{g.sub}</p>
              </div>
              <div className="dir">
                {g.items.map((c) => (
                  <Link key={c.slug} href={`/ai-clients/${c.slug}/`} className="dir__item">
                    <Mark src={c.logo} size={44} />
                    <span>
                      <strong>{c.name}</strong>
                      <small>{first(c.heroSub)}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="pick-client">
        <article className="split split--aside split--top" aria-labelledby="pick-client">
          <Head id="pick-client" title={GUIDE} />
          <div className="prose">
            <p>Start with the app where you already do the work. Check three things before connecting it: support for a remote HTTP server, OAuth sign-in, and whether your account or workspace lets you add a custom server.</p>
            <ul>
              <li><strong>Reports and business questions.</strong> Use <Link href="/ai-clients/claude-web/">Claude on the web</Link> for a browser-based setup, <Link href="/ai-clients/claude-desktop/">Claude Desktop</Link> for the desktop app, or <Link href="/ai-clients/chatgpt/">ChatGPT</Link> if your plan and workspace allow custom MCP.</li>
              <li><strong>Coding and troubleshooting.</strong> Use <Link href="/ai-clients/cursor/">Cursor</Link> for editor settings, <Link href="/ai-clients/claude-code/">Claude Code</Link> for a terminal setup, or <Link href="/ai-clients/codex/">Codex</Link> for a CLI or IDE workflow.</li>
              <li><strong>Other clients.</strong> Check the specific app before you connect. The <Link href="/ai-clients/meta-muse/">Muse Code setup guide</Link> distinguishes the coding tool from the consumer app. Check <Link href="/ai-clients/openai-dots/">OpenAI Dots compatibility</Link> or the <Link href="/ai-clients/zcode/">ZCode setup steps</Link> for those clients.</li>
              <li><strong>A first connection.</strong> Connect one business tool in Awwtomation, add <code>{MCP_URL}</code> to your client and approve access. Ask the client to list the connections it can see before trying a report or an action.</li>
            </ul>
            <p>For instructions that start with a specific app, such as Shopify or Google Analytics, <Link href="/setup-guides/">browse the tool setup guides</Link>.</p>
          </div>
        </article>
      </section>

      <Faq items={FAQ} title="MCP client questions" tone="paper" />
      <Close title="Add your tools to the AI you already use" />
    </>
  );
}

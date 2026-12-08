import Link from "next/link";
import { Btn, Close, Crumbs, Faq, JsonLd, Mark, StartBtn } from "@/components/ui";
import { aiClients } from "@/lib/data";
import { crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "MCP Clients: Connect Claude, ChatGPT, Cursor & More",
  description: "Setup guides for every MCP client: Claude Desktop, claude.ai, Claude Code, ChatGPT, Cursor, Windsurf, Codex, Meta Muse, ZCode and more. One URL for all.",
  path: "/ai-clients/"
});

const GROUPS: { id: string; title: string; sub: string }[] = [
  { id: "desktop", title: "Chat assistants", sub: "For reports, questions and everyday work with your data." },
  { id: "editor", title: "Coding agents and editors", sub: "For engineers who want real store, CRM or billing data next to the code." },
  { id: "personal", title: "Personal agents", sub: "For assistants that run tasks for one person across their tools." }
];

const FAQ = [
  { q: "What is an MCP client?", a: "The AI app that calls MCP servers: Claude, ChatGPT, Cursor and so on. It reads the list of tools a server offers and decides when to call them while it answers you." },
  { q: "Does one URL really work in every client?", a: "Yes. Awwtomation exposes a single remote MCP URL with OAuth sign-in. Every client that supports remote servers adds the same URL and shows its own consent screen." },
  { q: "Which client should I start with?", a: "Claude Desktop or claude.ai for analysis and reports, ChatGPT if your team already works there, and Claude Code or Cursor for engineering work that needs real data." },
  { q: "Can different clients reach different tools?", a: "Yes. Each client signs in on its own, and you tick which connections it may use. Whether a connection can write is set on the connection itself and per teammate, so read-only stays read-only in every client." }
];

const first = (t: string) => `${t.split(". ")[0].replace(/\.$/, "")}.`;

export default function ClientsHub() {
  const all = aiClients();
  const groups = GROUPS.map((g) => ({ ...g, items: all.filter((c) => c.group === g.id) })).filter((g) => g.items.length);

  return (
    <>
      <JsonLd data={[faqLd(FAQ), crumbsLd([{ name: "Home", path: "/" }, { name: "AI clients", path: "/ai-clients/" }])]} />

      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "AI clients" }]} />
            <h1 className="h-hero" id="hero-title">
              Connect your business tools to every AI client
            </h1>
          </div>
          <div>
            <p className="lead">Claude, ChatGPT, Cursor, Codex and the rest all speak MCP. Add the Awwtomation URL to any of them and your connected tools come along, with the permissions you set.</p>
            <div className="actions">
              <StartBtn />
              <Btn href="/setup-guides/" variant="ghost">
                Read the setup guides
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-label="AI clients">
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

      <Faq items={FAQ} title="MCP client questions" tone="fog" />
      <Close title="Add your tools to the AI you already use" />
    </>
  );
}

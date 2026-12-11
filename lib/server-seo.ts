import type { Server, ServerSummary } from "./data";
import { MCP_URL } from "./site";

/**
 * Search copy for an MCP server page. "{Tool} MCP server" is every page's main
 * phrase: it opens the title, the H1, the description and the first answer.
 * The AI clients follow it, as many as fit in a title Google shows whole.
 */

const TITLE_MAX = 60;

/** "Shopify MCP Server for Claude, ChatGPT, Codex & Cursor", shortened to fit 60 characters. */
export function serverTitle(name: string): string {
  const options = [
    `${name} MCP Server for Claude, ChatGPT, Codex & Cursor`,
    `${name} MCP Server for Claude, ChatGPT & Codex`,
    `${name} MCP Server for Claude & ChatGPT`
  ];
  return options.find((t) => t.length <= TITLE_MAX) ?? `${name} MCP Server`;
}

/** The clients named under the H1. */
export const H1_CLIENTS = "for Claude, ChatGPT and Codex";

/** Format a stored prompt as the user would type it. */
export function formatPrompt(prompt: string): string {
  const text = prompt.trim().replace(/\s+/g, " ");
  if (/[.?!]$/.test(text)) return text;
  return /^(how|what|which|who|whose|when|where|why|is|are|do|does|did|can|could|should|has|have|was|were|will|any)\b/i.test(text) ? `${text}?` : `${text}.`;
}

/** Each AI client's one line on a server page: where the URL goes. */
export const CLIENT_LINES: { slug: string; line: (name: string) => string }[] = [
  { slug: "claude-desktop", line: (n) => `Add Awwtomation under Customize → Connectors once, and the ${n} tools appear in every chat.` },
  { slug: "claude-web", line: () => "The same custom connector on claude.ai, with nothing to install on the computer you work from." },
  { slug: "chatgpt", line: (n) => `Add Awwtomation as a custom MCP server under Plugins on chatgpt.com, then ask about ${n}.` },
  { slug: "claude-code", line: () => "One claude mcp add command in your terminal, then /mcp to sign in." },
  { slug: "codex", line: () => "Add the URL to ~/.codex/config.toml, or press Authenticate in the Codex app." },
  { slug: "cursor", line: () => "Add the URL to ~/.cursor/mcp.json, switch it on under MCPs and sign in." },
  { slug: "windsurf", line: () => "Now Devin Desktop: add the URL to mcp_config.json, then authenticate." },
  { slug: "opencode", line: () => "Add a remote entry under mcp in opencode.json and sign in once." }
];

/** The four steps from a fresh account to a first answer, in the page's words and the HowTo's. */
export function setupSteps(s: Server): { title: string; text: string; code?: { label: string; value: string } }[] {
  const first = s.prompts[0]?.prompt?.trim();
  return [
    { title: `Connect ${s.name} in Awwtomation`, text: s.connectStep },
    { title: "Choose what the AI can reach", text: s.boundaryStep },
    {
      title: "Add the MCP URL to your AI client",
      text: "Add Awwtomation as a custom connector or remote MCP server in Claude, ChatGPT, Codex, Cursor or any client that signs in with OAuth, then approve the consent screen. One URL covers every tool you connect.",
      code: { label: "MCP URL", value: MCP_URL }
    },
    {
      title: "Try a read first",
      text: first
        ? `Ask “${first}” The answer is read live from ${s.name}, and nothing changes until you allow writes.`
        : `Ask what changed in ${s.name} this week. The answer is read live, and nothing changes until you allow writes.`
    }
  ];
}

/**
 * Questions every server page answers on top of its own, worded the way people
 * search. A question already on the page in other words is left out.
 */
export function extraFaq(s: Server): { q: string; a: string }[] {
  const have = s.faq.map((f) => f.q.toLowerCase()).join("\n");
  const curated = s.tools.filter((t) => t.curated).length;
  const out: { q: string; a: string }[] = [];
  out.push({
    q: `How many tools does the ${s.name} MCP server have?`,
    a: `${s.stats.tools} tools: ${s.stats.read} that read and ${s.stats.write} that write${s.stats.triggers ? `, plus ${s.stats.triggers} triggers` : ""}. Write tools stay off until an owner or admin allows writes on the connection.`
  });
  out.push({
    q: `Which AI clients work with the ${s.name} MCP server?`,
    a: `Claude (Desktop, claude.ai and Claude Code), ChatGPT on the web, Codex, Cursor, Windsurf, OpenCode and any other client that supports remote MCP servers with OAuth. They all use the same URL: ${MCP_URL}.`
  });
  if (!/\bfree\b|plan do i need/.test(have)) {
    out.push({
      q: `Is the ${s.name} MCP server free?`,
      a: `Yes, to start. The free Common plan connects ${s.name} with ${curated ? `its ${curated} curated` : "its"} read-only tools. The full catalog of ${s.stats.tools} tools, including writes, comes with the Rare plan and above.`
    });
  }
  if (!/need/.test(have) && s.fields.length) {
    const req = s.fields.filter((f) => f.required).map((f) => f.label);
    const opt = s.fields.filter((f) => !f.required).map((f) => f.label);
    out.push({
      q: `What do I need to connect the ${s.name} MCP server?`,
      a: `${req.length ? `${list(req)} from your ${s.name} account` : `A sign-in to your ${s.name} account`}${opt.length ? `, and optionally ${list(opt)}` : ""}. Awwtomation keeps them encrypted on its servers, and your AI client never sees them.`
    });
  }
  return out.filter((f) => !have.includes(f.q.toLowerCase()));
}

/** Other servers to link to: the six after this one in A to Z order, so every page is linked from six others. */
export function neighbours(all: ServerSummary[], slug: string, exclude: Set<string>, count = 6): ServerSummary[] {
  const sorted = [...all].sort((a, b) => a.name.localeCompare(b.name));
  const at = sorted.findIndex((x) => x.slug === slug);
  const out: ServerSummary[] = [];
  for (let i = 1; i < sorted.length && out.length < count; i += 1) {
    const x = sorted[(at + i) % sorted.length];
    if (x.slug !== slug && !exclude.has(x.slug)) out.push(x);
  }
  return out;
}

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

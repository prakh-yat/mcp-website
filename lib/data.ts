import fs from "node:fs";
import path from "node:path";

const D = path.join(process.cwd(), "data");
const json = <T,>(p: string): T => JSON.parse(fs.readFileSync(path.join(D, p), "utf8"));
const cache = new Map<string, unknown>();
const memo = <T,>(k: string, f: () => T): T => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k) as T; };

export type ServerSummary = { slug: string; name: string; logo: string; category: string; categoryLabel: string; tools: number; color: string; tagline: string };
export type Tool = { name: string; group: string; access: string; curated: boolean; summary: string };
export type Server = ServerSummary & {
  seoTitle: string; description: string; h1: string; heroSub: string; answer: string; intro: string[];
  connectStep: string; boundaryStep: string;
  stats: { tools: number; read: number; write: number; groups: number; triggers: number };
  groups: string[]; tools: Tool[]; triggers: { label: string; description: string }[];
  fields: { label: string; required: boolean }[]; docsUrl: string | null;
  prompts: { prompt: string; tools: string[]; answer?: string }[]; faq: { q: string; a: string }[];
};
export type Guide = {
  server: string; serverName: string; logo: string; color: string; client: string; clientName: string;
  seoTitle: string; description: string; h1: string; keyword: string; answer: string; connectStep: string;
  steps: { title: string; text: string; code?: { label: string; value: string } }[];
  prompts: { role: string; text: string; tools: string[] }[];
  nativePrompt: { text: string; why: string; tools: string[] } | null;
  writeExample: { text: string; tools: string[] } | null;
  multiAccount: string; troubleshooting: string[]; faq: { q: string; a: string }[];
};
export type AiClient = {
  slug: string; name: string; logo: string; group: string; seoTitle: string; description: string; h1: string; heroSub: string; quickAnswer: string;
  setupTitle: string; setupNote?: string; documentation?: string; example: { title: string; text: string; server: string; prompt: string }; troubleshooting: string;
  surfaces: { name: string; where: string; status: string; auth: string }[];
  steps: { title: string; text: string; code?: { label: string; value: string } }[];
  highlights: { title: string; text: string }[]; prompts: string[]; faq: { q: string; a: string }[]; related: string[];
};
export type Industry = {
  slug: string; name: string; seoTitle: string; description: string; h1: string; heroSub: string;
  sections: { id: string; title: string; paragraphs: string[]; links: { label: string; href: string }[] }[];
  pains: { title: string; text: string }[]; workflows: { title: string; prompt: string; servers: string[]; outcome: string }[];
  servers: string[]; faq: { q: string; a: string }[];
};

export const servers = () => memo("servers", () => json<ServerSummary[]>("servers-index.json"));
export const categories = () => memo("cats", () => json<{ id: string; label: string }[]>("categories.json"));
export const server = (slug: string): Server | null => { try { return json<Server>(`servers/${slug}.json`); } catch { return null; } };
export const guides = () => memo("guides", () => json<{ server: string; client: string; serverName: string; clientName: string; logo: string; h1: string }[]>("guides-index.json"));
export const guide = (s: string, c: string): Guide | null => { try { return json<Guide>(`guides/${s}--${c}.json`); } catch { return null; } };
const dirJson = <T,>(dir: string) => { const p = path.join(D, dir); return fs.existsSync(p) ? fs.readdirSync(p).filter((f) => f.endsWith(".json")).map((f) => json<T>(`${dir}/${f}`)) : []; };
const CLIENT_ORDER = ["claude-desktop", "claude-web", "chatgpt", "claude-code", "cursor", "claude-connectors", "codex", "windsurf", "opencode", "zcode", "meta-muse", "openai-dots", "grok"];
const rank = (s: string) => { const i = CLIENT_ORDER.indexOf(s); return i < 0 ? 99 : i; };
export const aiClients = () => memo("clients", () => dirJson<AiClient>("ai-clients").sort((a, b) => rank(a.slug) - rank(b.slug)));
export const aiClient = (slug: string) => aiClients().find((c) => c.slug === slug) || null;
export const industries = () => memo("ind", () => dirJson<Industry>("industries"));
export const industry = (slug: string) => industries().find((c) => c.slug === slug) || null;
export const pick = (slugs: string[]) => slugs.map((s) => servers().find((x) => x.slug === s)).filter(Boolean) as ServerSummary[];
export const FEATURED = ["shopify", "hubspot", "klaviyo", "google-analytics-4", "stripe", "meta-ads", "google-ads", "quickbooks", "notion", "slack", "zendesk", "aliexpress", "ahrefs", "mailchimp", "xero", "google-search-console", "pinterest", "etsy", "linkedin-ads", "airtable", "asana", "intercom", "salesforce", "tiktok-ads"];
export const featured = () => pick(FEATURED);
export type Stack = {
  slug: string; name: string; heading: string; inline: string; summary: string; intro: string; members: string[];
  handoffs: { label: string; prompt: string; steps: { slug: string; tools: string[] }[]; outcome: string }[];
  faq: { question: string; answer: string }[];
  guide?: { lead: string; label: string; href: string };
  seo: { title: string; description: string; keywords: string[] };
};
export const stacks = () => memo("stacks", () => json<Stack[]>("stacks.json"));
export const stack = (slug: string) => stacks().find((s) => s.slug === slug) || null;

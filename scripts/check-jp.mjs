// Checks the Japanese content files against the Japanese writing rules.
// Usage: node scripts/check-jp.mjs   (exit code 1 when a hard rule fails)
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const rel = (...p) => path.join(ROOT, ...p);
const ls = (dir, ext) => (fs.existsSync(rel(dir)) ? fs.readdirSync(rel(dir)).filter((f) => f.endsWith(ext) && !f.startsWith("_")) : []);
const len = (s) => [...String(s || "")].length;
// Words the copy must never use, one per line, in a local file that is not committed.
const BANNED = fs.existsSync(rel("scripts/banned-words.txt"))
  ? fs.readFileSync(rel("scripts/banned-words.txt"), "utf8").split("\n").map((w) => w.trim().toLowerCase()).filter(Boolean)
  : [];

const JA_CONNECTORS = { github: "github", n8n: "n8n", "google-analytics-4": "ga4", gmail: "gmail", shopify: "shopify", hubspot: "hubspot", "google-ads": "google-ads", "meta-ads": "meta-ads", "google-search-console": "search-console", mixpanel: "mixpanel", klaviyo: "klaviyo", figma: "figma", slack: "slack", notion: "notion" };
const JA_BLOG_PAIRS = { "what-is-mcp": "what-is-mcp", "what-is-an-mcp-server": "what-is-mcp-server", "model-context-protocol": "how-mcp-works", "mcp-vs-api": "mcp-vs-api", "best-mcp-servers": "best-mcp-servers", "mcp-security-best-practices": "mcp-security", "how-to-connect-claude-to-business-tools": "claude-mcp-setup", "how-to-connect-chatgpt-to-business-tools": "chatgpt-mcp-setup" };
const JA_ONLY = ["what-is-mcp-integration", "mcp-vs-rag", "mcp-ai-agents", "how-to-use-mcp", "claude-code-mcp", "codex-mcp-setup", "gemini-mcp", "dify-mcp", "mcp-remote", "how-to-build-mcp-server", "best-mcp-servers-for-claude", "freee-mcp", "backlog-mcp", "kintone-mcp-server", "money-forward-mcp", "sansan-mcp", "aws-mcp", "notebooklm-mcp"];
const CATEGORIES = ["MCPの基本", "使い方", "ツール別ガイド", "比較・選び方", "セキュリティ"];

// Every path the site serves, both languages.
const paths = new Set(["/", "/mcp-servers/", "/ai-clients/", "/setup-guides/", "/industries/", "/pricing/", "/blog/", "/compare/", "/alternatives/", "/faq/", "/about/", "/contact/", "/request-integration/", "/legal/"]);
for (const kind of ["blog", "compare", "alternatives"]) for (const f of ls(`content/${kind}`, ".md")) paths.add(`/${kind}/${f.replace(/\.md$/, "")}/`);
for (const f of ls("data/servers", ".json")) paths.add(`/mcp-servers/${f.replace(/\.json$/, "")}/`);
for (const s of JSON.parse(fs.readFileSync(rel("data/stacks.json"), "utf8"))) paths.add(`/mcp-servers/${s.slug}/`);
for (const f of ls("data/ai-clients", ".json")) paths.add(`/ai-clients/${f.replace(/\.json$/, "")}/`);
for (const f of ls("data/industries", ".json")) paths.add(`/industries/${f.replace(/\.json$/, "")}/`);
for (const f of ls("data/guides", ".json")) { const [s, c] = f.replace(/\.json$/, "").split("--"); paths.add(`/mcp-servers/${s}/${c}/`); }
for (const l of JSON.parse(fs.readFileSync(rel("data/legal.json"), "utf8")).docs || []) if (l.href) paths.add(l.href);
["/jp/", "/jp/mcp-pricing/", "/jp/mcp-integration/", "/jp/mcp-server/", "/jp/claude-mcp/", "/jp/chatgpt-mcp/", "/jp/blog/"].forEach((p) => paths.add(p));
Object.values(JA_CONNECTORS).forEach((s) => paths.add(`/jp/${s}-mcp/`));
[...Object.values(JA_BLOG_PAIRS), ...JA_ONLY].forEach((s) => paths.add(`/jp/blog/${s}/`));

const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

function commonText(file, text) {
  for (const w of BANNED) if (text.toLowerCase().includes(w)) err(file, `uses the banned word "${w}"`);
  if (/—|――|——/.test(text)) err(file, "has an em dash");
  for (const m of text.matchAll(/\]\((\/[^)\s#]*)(#[^)\s]*)?\)|href="(\/[^"#]*)/g)) {
    const p = m[1] || m[3];
    if (p && !paths.has(p.endsWith("/") ? p : `${p}/`)) err(file, `internal link to unknown path ${p}`);
  }
}

function lengths(file, title, description) {
  if (len(title) < 25 || len(title) > 40) err(file, `title is ${len(title)} characters (25-40): ${title}`);
  if (len(description) < 70 || len(description) > 120) err(file, `description is ${len(description)} characters (70-120)`);
}

// Blog posts
const wanted = new Set([...Object.values(JA_BLOG_PAIRS), ...JA_ONLY]);
const enFor = Object.fromEntries(Object.entries(JA_BLOG_PAIRS).map(([en, ja]) => [ja, `/blog/${en}/`]));
for (const f of ls("content/jp/blog", ".md")) {
  const file = `content/jp/blog/${f}`;
  const slug = f.replace(/\.md$/, "");
  let parsed;
  try {
    parsed = matter(fs.readFileSync(rel(file), "utf8"));
  } catch (e) {
    err(file, `front matter does not parse: ${e.message}`);
    continue;
  }
  const { data, content } = parsed;
  wanted.delete(slug);
  for (const k of ["title", "description", "h1", "slug", "category", "primary_keyword", "date", "summary"]) if (!data[k]) err(file, `missing ${k}`);
  lengths(file, data.title, data.description);
  if (data.slug !== `/jp/blog/${slug}/`) err(file, `slug should be /jp/blog/${slug}/`);
  if (enFor[slug] && data.en !== enFor[slug]) err(file, `en should be ${enFor[slug]}`);
  if (!enFor[slug] && data.en) err(file, "has an en twin but is a Japanese-only post");
  if (data.category && !CATEGORIES.includes(data.category)) err(file, `category must be one of ${CATEGORIES.join(" | ")}`);
  if (!Array.isArray(data.faq) || data.faq.length < 4) err(file, "needs 4-6 FAQ entries in front matter");
  if (/^\s*#\s/m.test(content)) err(file, "body has an H1");
  if (/^##\s*よくある質問/m.test(content)) err(file, "FAQ belongs in front matter, not the body");
  if (!/^##\s*参考資料/m.test(content)) warn(file, "no 参考資料 section");
  if (len(content) < 2500) warn(file, `body is short (${len(content)} characters)`);
  commonText(file, JSON.stringify(data) + content);
}
if (fs.existsSync(rel("content/jp/blog"))) for (const s of wanted) warn("content/jp/blog", `not written yet: ${s}.md`);

// Connector pages
for (const f of ls("data/jp/servers", ".json")) {
  const file = `data/jp/servers/${f}`;
  const slug = f.replace(/\.json$/, "");
  let j;
  try {
    j = JSON.parse(fs.readFileSync(rel(file), "utf8"));
  } catch (e) {
    err(file, `does not parse: ${e.message}`);
    continue;
  }
  const en = JSON.parse(fs.readFileSync(rel(`data/servers/${slug}.json`), "utf8"));
  if (!JA_CONNECTORS[slug]) err(file, "not one of the 14 Japanese connector pages");
  if (j.jaPath !== `/jp/${JA_CONNECTORS[slug]}-mcp/`) err(file, `jaPath should be /jp/${JA_CONNECTORS[slug]}-mcp/`);
  for (const k of ["seoTitle", "description", "h1", "tagline", "heroSub", "answer", "intro", "connectStep", "boundaryStep", "groups", "prompts", "faq"]) if (!j[k]) err(file, `missing ${k}`);
  lengths(file, j.seoTitle, j.description);
  const names = new Set(en.tools.map((t) => t.name));
  const prefix = en.tools[0]?.name.split("_")[0] || slug;
  for (const p of j.prompts || []) for (const t of p.tools || []) if (!names.has(t) && !names.has(`${prefix}_${t}`) && ![...names].some((n) => n.endsWith(`_${t}`))) err(file, `prompt tool ${t} is not in data/servers/${slug}.json`);
  for (const g of Object.keys(j.groups || {})) if (!en.groups.includes(g)) err(file, `group "${g}" is not in the English data`);
  for (const g of en.groups) if (!(j.groups || {})[g]) warn(file, `no Japanese label for group "${g}"`);
  if ((j.faq || []).length < 5) warn(file, "fewer than 5 FAQs");
  commonText(file, JSON.stringify(j));
}

// AI client pages
for (const f of ls("data/jp/ai-clients", ".json")) {
  const file = `data/jp/ai-clients/${f}`;
  let j;
  try {
    j = JSON.parse(fs.readFileSync(rel(file), "utf8"));
  } catch (e) {
    err(file, `does not parse: ${e.message}`);
    continue;
  }
  for (const k of ["jaPath", "seoTitle", "description", "h1", "heroSub", "quickAnswer", "steps", "faq"]) if (!j[k]) err(file, `missing ${k}`);
  lengths(file, j.seoTitle, j.description);
  commonText(file, JSON.stringify(j));
}

for (const w of warns) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`\n${errors.length} errors, ${warns.length} warnings`);
process.exit(errors.length ? 1 : 0);

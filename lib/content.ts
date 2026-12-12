import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { MARK_BACK, MARK_FRONT } from "@/components/logo-paths";
import { toolLogo } from "@/lib/tools";

export type Doc = {
  kind: string;
  file: string;
  title: string;
  description: string;
  h1: string;
  slug: string;
  category: string;
  keyword: string;
  keywords: string[];
  date: string;
  updated: string;
  summary: string;
  /** "ja" for files under content/jp/. */
  lang: "en" | "ja";
  /** The English twin of a Japanese post, from its `en` front matter. */
  en?: string;
  minutes: number;
  competitor?: string;
  faq: { q: string; a: string }[];
  html: string;
  toc: { id: string; text: string }[];
  words: number;
};

const BRAND_SVG = `<span class="th-mark" aria-hidden="true"><svg viewBox="-1 0 21 23" fill="none"><path d="${MARK_BACK}" fill="#C1C1D7"/><path d="${MARK_FRONT}" fill="currentColor"/></svg></span>`;

const slugify = (s: string, ja = false) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(ja ? /[^\p{L}\p{N}]+/gu : /[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const day = (v: unknown, fallback: string) => {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  const s = String(v || "").trim();
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : fallback;
};

function load(kind: string, file: string): Doc {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", kind, file), "utf8");
  const { data, content } = matter(raw);
  const ja = kind.startsWith("jp");
  const body = content.replace(/^\s*#\s+.+\n/, "");
  const toc: Doc["toc"] = [];
  const seen = new Map<string, number>();
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const text = marked.Parser.parseInline(tokens);
    const base = slugify(text, ja) || "section";
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    const id = n ? `${base}-${n + 1}` : base;
    if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&") });
    if (depth === 3) {
      const name = text.split(/[:：]/)[0].trim();
      const icon = /^Awwtomation( MCP)?$/.test(name) ? BRAND_SVG : toolLogo(name) ? `<img src="${toolLogo(name)}" alt="" width="32" height="32" loading="lazy" decoding="async">` : "";
      if (icon) return `<h3 id="${id}" class="h-tool">${icon}<span>${text}</span></h3>`;
    }
    return `<h${depth} id="${id}">${text}</h${depth}>`;
  };
  const html = (marked.parse(body, { renderer, async: false }) as string)
    // Outside links are nofollow by default. A link written in raw HTML with its own
    // rel before href (e.g. <a target="_blank" rel="noopener" href="...">) is left as
    // written, which is how an agreed followed link is published.
    .replace(/<a href="(https?:\/\/)/g, '<a rel="nofollow noopener noreferrer" target="_blank" href="$1')
    .replace(/<table>/g, '<div class="prose-table" role="region" aria-label="Table" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<th([^>]*)>([^<]+)<\/th>/g, (all, attrs: string, text: string) => {
      const name = text.trim();
      if (/^Awwtomation( MCP)?$/.test(name)) return `<th${attrs}><span class="th-brand">${BRAND_SVG}${name}</span></th>`;
      const logo = toolLogo(name);
      return logo ? `<th${attrs}><span class="th-brand"><img src="${logo}" alt="" width="22" height="22" loading="lazy" decoding="async">${name}</span></th>` : all;
    });
  const name = file.replace(/\.md$/, "");
  const date = day(data.date, "2026-12-06");
  const plain = body.replace(/```[\s\S]*?```/g, " ").replace(/[#>*_`|\-[\]()]/g, " ");
  const words = plain.split(/\s+/).filter(Boolean).length;
  // Japanese has no spaces between words, so its reading time counts characters (about 500 a minute).
  const minutes = Math.max(3, Math.round(ja ? plain.replace(/\s+/g, "").length / 500 : words / 230));
  return {
    kind,
    file: name,
    title: data.title || name,
    description: data.description || "",
    h1: data.h1 || data.title || name,
    slug: data.slug || `/${kind}/${name}/`,
    category: data.category || "",
    keyword: data.primary_keyword || "",
    keywords: Array.isArray(data.secondary_keywords) ? data.secondary_keywords.map(String) : [],
    date,
    updated: day(data.updated, date),
    summary: String(data.summary || "").trim(),
    lang: ja ? "ja" : "en",
    ...(data.en ? { en: String(data.en) } : {}),
    minutes,
    competitor: data.competitor,
    faq: data.faq || [],
    html,
    toc,
    words
  };
}

const cache = new Map<string, Doc[]>();
export function docs(kind: string): Doc[] {
  const hit = cache.get(kind);
  if (hit && process.env.NODE_ENV === "production") return hit;
  const dir = path.join(process.cwd(), "content", kind);
  if (!fs.existsSync(dir)) return [];
  const list = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => load(kind, f));
  cache.set(kind, list);
  return list;
}
export const doc = (kind: string, slug: string) => docs(kind).find((d) => d.file === slug) || null;

/** Up to n articles to read next: same category first, then the rest of the same kind. */
export function related(d: Doc, n = 3): Doc[] {
  const rest = docs(d.kind).filter((x) => x.file !== d.file);
  const same = rest.filter((x) => x.category === d.category);
  return [...same, ...rest.filter((x) => x.category !== d.category)].slice(0, n);
}

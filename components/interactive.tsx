"use client";

import Link from "next/link";
import { useDeferredValue, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useLocale } from "./locale";

/** The few words of chrome these widgets print, per language. */
const W = {
  en: { copy: "Copy", copied: "Copied", results: "Search results", popularT: "Popular MCP servers", allT: "All MCP servers", catT: (c: string) => `${c} MCP servers`, cats: "MCP server categories", explore: "Explore", popular: "Popular", all: "All MCP servers", categories: "Categories", search: "Search MCP servers", placeholder: "Search Shopify, HubSpot, Xero...", clear: "Clear search", pageOf: (a: number, b: number) => `Page ${a} of ${b}`, view: "View MCP server", pages: "MCP server pages", prev: "Previous", next: "Next", prevPage: "Previous page", nextPage: "Next page", page: (n: number) => `Page ${n}`, emptyH: "No MCP server matches that yet", emptyA: "Try another search or clear the filters. Still missing?", emptyLink: "Request it", emptyB: "and we build requested servers first.", clearF: "Clear filters", groups: "Tool groups", allTools: "All tools", searchTools: "Search tools", toolPh: "Search tools, for example orders or refund", access: "Filter by access", mAll: "All", read: "Read", write: "Write", events: "Events", none: "No tool matches that search. Try a shorter word.", toolPages: "Tool pages" },
  ja: { copy: "コピー", copied: "コピーしました", results: "検索結果", popularT: "人気のMCPサーバー", allT: "すべてのMCPサーバー", catT: (c: string) => `${c}のMCPサーバー`, cats: "MCPサーバーのカテゴリ", explore: "探す", popular: "人気", all: "すべてのMCPサーバー", categories: "カテゴリ", search: "MCPサーバーを検索", placeholder: "Shopify、HubSpot、Stripeなどで検索", clear: "検索をクリア", pageOf: (a: number, b: number) => `${b}ページ中${a}ページ目`, view: "MCPサーバーを見る", pages: "MCPサーバーのページ", prev: "前へ", next: "次へ", prevPage: "前のページ", nextPage: "次のページ", page: (n: number) => `${n}ページ目`, emptyH: "該当するMCPサーバーはまだありません", emptyA: "別の言葉で検索するか、絞り込みを解除してください。それでも見つからない場合は", emptyLink: "追加をリクエスト", emptyB: "してください。リクエストの多いものから優先して作ります。", clearF: "絞り込みを解除", groups: "ツールのグループ", allTools: "すべてのツール", searchTools: "ツールを検索", toolPh: "ツールを検索（例：orders、refund）", access: "権限で絞り込む", mAll: "すべて", read: "読み取り", write: "書き込み", events: "イベント", none: "該当するツールがありません。短い言葉で検索してみてください。", toolPages: "ツールのページ" }
};
const useW = () => W[useLocale()];

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const w = useW();
  label ??= w.copy;
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy"
      aria-label={`${label}: ${value}`}
      onClick={() => {
        navigator.clipboard?.writeText(value);
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
    >
      <span aria-live="polite">{done ? w.copied : label}</span>
    </button>
  );
}

export function Code({ label, value }: { label?: string; value: string }) {
  return (
    <div className="code">
      {label && <small>{label}</small>}
      <span>{value}</span>
      <CopyButton value={value} />
    </div>
  );
}

type S = { slug: string; name: string; logo: string; category: string; categoryLabel: string; tagline: string; href?: string; hrefLang?: string };

const PAGE_SIZE = 12;

/** Page buttons: every page up to seven, otherwise the ends, the current page and ellipses. */
export function pageItems(current: number, total: number): (number | "start" | "end")[] {
  if (total <= 7) return Array.from({ length: total }, (_, n) => n + 1);
  if (current <= 3) return [1, 2, 3, "end", total];
  if (current >= total - 2) return [1, "start", total - 2, total - 1, total];
  return [1, "start", current, "end", total];
}

const ChevronIcon = ({ left }: { left?: boolean }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={left ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

/**
 * The full directory: a sticky category rail, a heading that names the filter,
 * a search field, a three-column grid twelve cards to a page and numbered pagination.
 * Every card stays in the HTML; cards off the current page are `hidden`, so each server page keeps a link.
 */
export function Directory({ items, cats, popular, requestHref = "/request-integration/" }: { items: S[]; cats: { id: string; label: string }[]; popular: string[]; requestHref?: string }) {
  const w = useW();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const query = useDeferredValue(q.trim().toLowerCase());
  const rank = (s: S) => {
    const n = popular.indexOf(s.slug);
    return n === -1 ? popular.length : n;
  };
  const list = useMemo(() => {
    const hit = items.filter((s) => {
      const inFilter = query.length > 0 || filter === "all" || (filter === "popular" ? popular.includes(s.slug) : s.category === filter);
      const inQuery = !query || s.name.toLowerCase().includes(query) || s.categoryLabel.toLowerCase().includes(query) || s.tagline.toLowerCase().includes(query);
      return inFilter && inQuery;
    });
    return [...hit].sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, filter, query, popular]);
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const start = (current - 1) * PAGE_SIZE;
  const label = new Map(cats.map((c) => [c.id, c.label]));
  const title = query ? w.results : filter === "popular" ? w.popularT : filter === "all" ? w.allT : w.catT(label.get(filter) || "");

  const go = (n: number) => {
    setPage(n);
    requestAnimationFrame(() => document.getElementById("directory-toolbar")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const pick = (id: string) => {
    setFilter(id);
    setPage(1);
  };
  const reset = () => {
    setQ("");
    setFilter("all");
    setPage(1);
  };
  const filterButton = (id: string, text: string) => (
    <button key={id} type="button" data-active={filter === id && !query} aria-pressed={filter === id && !query} onClick={() => pick(id)}>
      {text}
    </button>
  );

  return (
    <div className="directory">
      <aside className="directory__side" aria-label={w.cats}>
        <div className="directory__group">
          <p>{w.explore}</p>
          {filterButton("popular", w.popular)}
          {filterButton("all", w.all)}
        </div>
        <div className="directory__group">
          <p>{w.categories}</p>
          {cats.map((c) => filterButton(c.id, c.label))}
        </div>
      </aside>

      <div className="directory__main">
        <h2 className="directory__title">{title}</h2>
        <div className="directory__toolbar" id="directory-toolbar">
          <label className="directory__search">
            <span className="sr-only">{w.search}</span>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={q}
              placeholder={w.placeholder}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
            />
            {q ? (
              <button
                type="button"
                aria-label={w.clear}
                onClick={() => {
                  setQ("");
                  setPage(1);
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            ) : null}
          </label>
        </div>

        {list.length ? (
          <>
            <p className="sr-only" aria-live="polite">
              {w.pageOf(current, pages)}
            </p>
            <div className="directory__grid">
              {list.map((s, n) => (
                <Link key={s.slug} href={s.href || `/mcp-servers/${s.slug}/`} hrefLang={s.hrefLang} className="dcard" hidden={n < start || n >= start + PAGE_SIZE}>
                  <span className="dcard__logo" aria-hidden>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.logo} alt="" width={40} height={40} loading="lazy" decoding="async" />
                  </span>
                  <span className="dcard__copy">
                    <strong>{s.name}</strong>
                    <span>{s.tagline}</span>
                  </span>
                  <span className="dcard__go">
                    {w.view}
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
            {pages > 1 ? (
              <nav className="pager" aria-label={w.pages}>
                <button type="button" className="pager__dir" onClick={() => go(current - 1)} disabled={current === 1} aria-label={w.prevPage}>
                  <ChevronIcon left />
                  <span>{w.prev}</span>
                </button>
                <div className="pager__pages">
                  {pageItems(current, pages).map((it) =>
                    typeof it === "number" ? (
                      <button key={it} type="button" data-active={current === it} aria-current={current === it ? "page" : undefined} aria-label={w.page(it)} onClick={() => go(it)}>
                        {it}
                      </button>
                    ) : (
                      <span key={it} aria-hidden>
                        …
                      </span>
                    )
                  )}
                </div>
                <button type="button" className="pager__dir" onClick={() => go(current + 1)} disabled={current === pages} aria-label={w.nextPage}>
                  <span>{w.next}</span>
                  <ChevronIcon />
                </button>
              </nav>
            ) : null}
          </>
        ) : (
          <div className="directory__empty">
            <h3>{w.emptyH}</h3>
            <p>
              {w.emptyA} <Link href={requestHref} className="under">{w.emptyLink}</Link> {w.emptyB}
            </p>
            <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
              {w.clearF}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

type T = { name: string; group: string; access: string; summary: string };

/** Page numbers with gaps: 1 … 4 5 6 … 20. A 0 marks a gap. */
function pageList(cur: number, last: number): number[] {
  const out: number[] = [];
  for (let n = 1; n <= last; n++) {
    if (n === 1 || n === last || Math.abs(n - cur) <= 1) out.push(n);
    else if (out[out.length - 1] !== 0) out.push(0);
  }
  return out;
}

function Pager({ cur, last, go, label }: { cur: number; last: number; go: (n: number) => void; label: string }) {
  const w = useW();
  if (last < 2) return null;
  return (
    <nav className="pager" aria-label={label}>
      <button type="button" className="pager__step" onClick={() => go(cur - 1)} disabled={cur === 1}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M19 12H5M11 18l-6-6 6-6" />
        </svg>
        {w.prev}
      </button>
      <ol>
        {pageList(cur, last).map((n, i) =>
          n === 0 ? (
            <li key={`gap-${i}`} className="pager__gap" aria-hidden>
              …
            </li>
          ) : (
            <li key={n}>
              <button type="button" aria-current={n === cur ? "page" : undefined} aria-label={w.page(n)} onClick={() => go(n)}>
                {n}
              </button>
            </li>
          )
        )}
      </ol>
      <button type="button" className="pager__step" onClick={() => go(cur + 1)} disabled={cur === last}>
        {w.next}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </nav>
  );
}

/** Every tool on one server: groups on the left, search and a read/write filter on top, twelve to a page. */
export function ToolExplorer({ tools, groups, prefix, triggers = [], groupLabels = {} }: { tools: T[]; groups: string[]; prefix?: string; triggers?: { label: string; description: string }[]; groupLabels?: Record<string, string> }) {
  const w = useW();
  const [q, setQ] = useState("");
  const [g, setG] = useState("all");
  const [mode, setMode] = useState<"all" | "read" | "write" | "events">("all");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const per = 12;
  const strip = (n: string) => (prefix ? n.replace(new RegExp(`^${prefix}_`), "") : n);
  const t = q.trim().toLowerCase();
  const list = tools.filter(
    (x) =>
      (g === "all" || x.group === g) &&
      (mode === "all" || (mode === "read" ? x.access === "read" : x.access !== "read")) &&
      (!t || x.name.toLowerCase().includes(t) || x.summary.toLowerCase().includes(t))
  );
  const ev = triggers.filter((x) => !t || x.label.toLowerCase().includes(t) || x.description.toLowerCase().includes(t));
  const rows = mode === "events" ? ev.length : list.length;
  const last = Math.max(1, Math.ceil(rows / per));
  const cur = Math.min(page, last);
  const from = (cur - 1) * per;
  const go = (n: number) => {
    setPage(Math.min(Math.max(1, n), last));
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };
  const filter = (fn: () => void) => {
    fn();
    setPage(1);
  };

  return (
    <div className="tx" ref={top}>
      {groups.length > 1 && mode !== "events" ? (
        <div className="tx__groups" role="group" aria-label={w.groups}>
          <button type="button" className="tx__g" aria-pressed={g === "all"} onClick={() => filter(() => setG("all"))}>
            {w.allTools}
          </button>
          {groups.map((x) => (
            <button type="button" key={x} className="tx__g" aria-pressed={g === x} onClick={() => filter(() => setG(x))}>
              {groupLabels[x] || x}
            </button>
          ))}
        </div>
      ) : (
        <div />
      )}
      <div>
        <div className="tx__bar">
          <label className="sr" htmlFor="tool-search">
            {w.searchTools}
          </label>
          <input id="tool-search" className="search" type="search" placeholder={w.toolPh} value={q} onChange={(e) => filter(() => setQ(e.target.value))} />
          <div className="seg" role="group" aria-label={w.access}>
            {(["all", "read", "write", ...(triggers.length ? (["events"] as const) : [])] as const).map((m) => (
              <button type="button" key={m} aria-pressed={mode === m} onClick={() => filter(() => setMode(m))}>
                {m === "all" ? w.mAll : m === "read" ? w.read : m === "write" ? w.write : w.events}
              </button>
            ))}
          </div>
        </div>
        {mode === "events" ? (
          <div className="tx__grid">
            {ev.slice(from, from + per).map((x) => (
              <div className="tool" key={x.label}>
                <strong>{x.label}</strong>
                <p>{x.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="tx__grid">
            {list.slice(from, from + per).map((x) => (
              <div className="tool" key={x.name}>
                <div className="tool__top">
                  <code>{strip(x.name)}</code>
                  <span className={`tag ${x.access === "read" ? "tag--r" : "tag--w"}`}>{x.access === "read" ? w.read : w.write}</span>
                </div>
                {x.summary && <p>{x.summary}</p>}
              </div>
            ))}
          </div>
        )}
        {!rows && <p className="count">{w.none}</p>}
        <Pager cur={cur} last={last} go={go} label={w.toolPages} />
      </div>
    </div>
  );
}

/** Click tabs: one panel at a time, keyboard reachable. */
export function Tabs({ items, label }: { items: { id: string; tab: ReactNode; panel: ReactNode }[]; label: string }) {
  const [on, setOn] = useState(items[0]?.id);
  return (
    <div>
      <div className="panel__tabs" role="tablist" aria-label={label}>
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            role="tab"
            id={`tab-${it.id}`}
            aria-controls={`panel-${it.id}`}
            aria-selected={on === it.id}
            tabIndex={on === it.id ? 0 : -1}
            className="tab"
            onClick={() => setOn(it.id)}
            onKeyDown={(e) => {
              const i = items.findIndex((x) => x.id === on);
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                const n = items[(i + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length];
                setOn(n.id);
                document.getElementById(`tab-${n.id}`)?.focus();
              }
            }}
          >
            {it.tab}
          </button>
        ))}
      </div>
      {items.map((it) => (
        <div key={it.id} role="tabpanel" id={`panel-${it.id}`} aria-labelledby={`tab-${it.id}`} hidden={on !== it.id}>
          {it.panel}
        </div>
      ))}
    </div>
  );
}

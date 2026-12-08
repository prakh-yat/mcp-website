import { hubId } from "@/lib/nav";
import Link from "next/link";
import { BrandMark, Btn, Close, Crumbs, Faq, JsonLd, Mark, StartBtn } from "./ui";
import { toolLogo } from "@/lib/tools";
import type { Doc } from "@/lib/content";
import { abs, crumbsLd, faqLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const TONE: Record<string, string> = { blog: "yellow", compare: "sky", alternatives: "lavender", "jp/blog": "yellow" };
const HUB: Record<string, string> = { blog: "Blog", compare: "Compare", alternatives: "Alternatives", "jp/blog": "ブログ" };

/** Words around an article, per language. */
const T = {
  en: { home: "Home", homePath: "/", read: (m: number) => `${m} min read`, updated: "Updated", short: "Short answer", toc: "On this page", ctaH: "Try it on your own tools", ctaP: "Connect two tools on the free plan. They start read-only.", ctaAlt: { href: "/mcp-servers/", label: "Browse MCP servers" }, start: undefined as string | undefined, more: "Keep reading", all: (hub: string) => `All ${hub.toLowerCase()} articles`, article: "Article", dateLocale: "en-US", inLanguage: "en-US" },
  ja: { home: "ホーム", homePath: "/jp/", read: (m: number) => `${m}分で読めます`, updated: "更新日", short: "要点", toc: "目次", ctaH: "自分のツールで試してみる", ctaP: "Freeプランなら2つのツールを無料でつなげます。接続は読み取り専用から始まります。", ctaAlt: { href: "/jp/mcp-integration/", label: "MCPサーバー一覧を見る" }, start: "無料で始める", more: "あわせて読みたい", all: () => "すべての記事を見る", article: "記事", dateLocale: "ja-JP", inLanguage: "ja-JP" }
};
const hubPath = (kind: string) => `/${kind}/`;
/** Section anchors for the Japanese hub: its category names are not ASCII. */
const JA_CAT_ID: Record<string, string> = { "MCPの基本": "basics", "使い方": "how-to", "ツール別ガイド": "tools", "比較・選び方": "buyer-guide", "セキュリティ": "security" };

const ArrowIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const minutes = (d: Doc) => d.minutes;
/** Short row title: the pairing for a comparison, the product for an alternatives page, the headline otherwise. */
const label = (d: Doc) => (d.competitor && d.kind === "compare" ? `Awwtomation vs ${d.competitor}` : d.competitor && d.kind === "alternatives" ? `${d.competitor} alternatives` : d.h1);

function DocRows({ items, showCategory = true, cols = 1 }: { items: Doc[]; showCategory?: boolean; cols?: 1 | 2 | 3 }) {
  return (
    <ul className={cols > 1 ? `rows rows--${cols}` : "rows"}>
      {items.map((m) => (
        <li key={m.file}>
          <Link href={m.slug}>
            {toolLogo(m.competitor) ? <Mark src={toolLogo(m.competitor)!} size={48} fill /> : null}
            <span className="rows__main">
              <small className="rows__meta">
                {showCategory && m.category ? `${m.category} · ` : ""}
                {T[m.lang].read(minutes(m))}
              </small>
              <strong>{label(m)}</strong>
              <span className="rows__text">{m.description}</span>
            </span>
            <ArrowIcon />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Article({ d, more }: { d: Doc; more: Doc[] }) {
  const t = T[d.lang];
  const ja = d.lang === "ja";
  const hub = HUB[d.kind];
  const mins = minutes(d);
  const logo = toolLogo(d.competitor);
  const date = new Date(d.updated).toLocaleDateString(t.dateLocale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const org = { "@type": "Organization", name: "Awwtomation", url: SITE_URL, logo: { "@type": "ImageObject", url: abs("/favicon.png") } };
  const article = {
    "@context": "https://schema.org",
    "@type": d.kind === "blog" ? "BlogPosting" : "Article",
    headline: d.h1,
    description: d.description,
    datePublished: d.date,
    dateModified: d.updated,
    ...(ja ? {} : { wordCount: d.words }),
    inLanguage: t.inLanguage,
    ...(d.category ? { articleSection: d.category } : {}),
    ...(d.keyword ? { keywords: [d.keyword, ...d.keywords].join(", ") } : {}),
    ...(d.summary ? { abstract: d.summary } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": abs(d.slug) },
    author: org,
    publisher: org
  };
  return (
    <>
      <JsonLd
        data={[
          article,
          crumbsLd([{ name: t.home, path: t.homePath }, { name: hub, path: hubPath(d.kind) }, { name: d.h1, path: d.slug }]),
          ...(d.faq.length ? [faqLd(d.faq)] : [])
        ]}
      />

      <section className="hero hero--grid wrap" data-tone={TONE[d.kind] || "sky"} aria-labelledby="hero-title">
        <div className={d.summary ? "split split--article" : undefined}>
          <div className="head" data-enter="" style={d.summary ? { maxWidth: "none" } : { maxWidth: 940 }}>
            <Crumbs lang={d.lang} items={[{ name: t.home, path: t.homePath }, { name: hub, path: hubPath(d.kind) }, { name: d.category || t.article }]} />
            {!d.summary && logo ? <Mark src={logo} size={56} fill priority /> : null}
            <h1 className={d.summary ? "h1 h1--long" : logo ? "h1 mt" : "h1"} id="hero-title">
              {d.h1}
            </h1>
            <p className="lead">{d.description}</p>
            <p className="meta">
              <span>{d.category}</span>
              <span aria-hidden>·</span>
              <span>{t.read(mins)}</span>
              <span className="meta__sep" aria-hidden>
                ·
              </span>
              <span className="meta__date">
                {t.updated} <time dateTime={d.updated}>{date}</time>
              </span>
            </p>
          </div>
          {d.summary ? (
            <div data-enter-late="">
              <aside className="answer" aria-label={t.short}>
                {logo && d.kind === "compare" ? (
                  <div className="answer__top">
                    <div className="vs">
                      <BrandMark size={44} />
                      <span className="vs__x">vs</span>
                      <Mark src={logo} alt={`${d.competitor} logo`} size={44} fill priority />
                    </div>
                  </div>
                ) : logo ? (
                  <div className="answer__top">
                    <Mark src={logo} alt={`${d.competitor} logo`} size={44} fill priority />
                    <span className="answer__name">{d.competitor} alternatives</span>
                  </div>
                ) : null}
                <p className="answer__h">{t.short}</p>
                <p className="answer__p">{d.summary}</p>
              </aside>
            </div>
          ) : null}
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-label={t.article}>
        <div className="split split--aside split--top">
          <aside className="sticky">
            {d.toc.length > 2 && (
              <>
                <nav className="toc toc--wide" aria-label={t.toc}>
                  <p>{t.toc}</p>
                  {d.toc.map((t) => (
                    <a key={t.id} href={`#${t.id}`}>
                      {t.text}
                    </a>
                  ))}
                </nav>
                <details className="toc-m">
                  <summary>{t.toc}</summary>
                  <nav aria-label={t.toc}>
                    {d.toc.map((t) => (
                      <a key={t.id} href={`#${t.id}`}>
                        {t.text}
                      </a>
                    ))}
                  </nav>
                </details>
              </>
            )}
          </aside>
          <div>
            <article className="prose" dangerouslySetInnerHTML={{ __html: d.html }} />
            <div className="aside-cta mt-l">
              <div>
                <p className="h3">{t.ctaH}</p>
                <p className="muted mt-xs">{t.ctaP}</p>
              </div>
              <div className="actions" style={{ marginTop: 0 }}>
                <StartBtn label={t.start} />
                <Btn href={t.ctaAlt.href} variant="ghost">
                  {t.ctaAlt.label}
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Faq items={d.faq} lang={d.lang} />

      {more.length > 0 && (
        <section className="sec wrap" data-tone="paper" aria-labelledby="more-title">
          <div className="head--row">
            <h2 className="h2" id="more-title">
              {t.more}
            </h2>
            <Link href={hubPath(d.kind)} className="link">
              {t.all(hub)}
            </Link>
          </div>
          <div className="mt-l">
            <DocRows items={more} cols={more.length >= 3 ? 3 : 2} />
          </div>
        </section>
      )}

      <Close lang={d.lang} />
    </>
  );
}

export function Hub({ kind, title, lead, items, children }: { kind: string; title: string; lead: string; items: Doc[]; children?: React.ReactNode }) {
  const hub = HUB[kind];
  const ja = kind.startsWith("jp");
  const t = T[ja ? "ja" : "en"];
  const order = ja ? Object.keys(JA_CAT_ID) : ["MCP basics", "How-to", "Buyer guide", "Security", "Use cases"];
  const rank = (c: string) => (order.includes(c) ? order.indexOf(c) : order.length);
  const cats = Array.from(new Set(items.map((i) => i.category))).sort((a, b) => rank(a) - rank(b));
  const catLabel: Record<string, string> = { "How-to": "How-to guides", "Buyer guide": "Buyer guides" };
  return (
    <>
      <JsonLd data={crumbsLd([{ name: t.home, path: t.homePath }, { name: hub, path: hubPath(kind) }])} />

      <section className="hero hero--grid wrap" data-tone={TONE[kind] || "sky"} aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs lang={ja ? "ja" : "en"} items={[{ name: t.home, path: t.homePath }, { name: hub }]} />
            <h1 className="h-hero" id="hero-title">
              {title}
            </h1>
          </div>
          <p className="lead">{lead}</p>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-label={ja ? "記事一覧" : `${hub} articles`}>
        {cats.length > 1 ? (
          <div className="hubcats">
            {cats.map((c) => (
              <div key={c} id={ja ? JA_CAT_ID[c] || hubId(c) : hubId(c)} className="split split--aside split--top">
                <h2 className="hubcats__h sticky">{catLabel[c] || c}</h2>
                <DocRows items={items.filter((i) => i.category === c)} showCategory={false} />
              </div>
            ))}
          </div>
        ) : (
          <DocRows items={items} showCategory={false} cols={2} />
        )}
      </section>

      {children}
      <Close lang={ja ? "ja" : "en"} />
    </>
  );
}

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { MARK_BACK, MARK_FRONT, WORD } from "./logo-paths";
import { SIGNUP_URL, SUPPORT_EMAIL } from "@/lib/site";

export function Logo({ className, mark = false }: { className?: string; mark?: boolean }) {
  return mark ? (
    <svg viewBox="-1 0 21 23" fill="none" role="img" aria-label="Awwtomation" className={className}>
      <path d={MARK_BACK} style={{ fill: "var(--logo-accent, #C1C1D7)" }} />
      <path d={MARK_FRONT} fill="currentColor" />
    </svg>
  ) : (
    <svg viewBox="0 0 159 23" fill="none" role="img" aria-label="Awwtomation" className={className}>
      <path d={WORD} fill="currentColor" />
      <path d={MARK_BACK} style={{ fill: "var(--logo-accent, #C1C1D7)" }} />
      <path d={MARK_FRONT} fill="currentColor" />
    </svg>
  );
}

/** A real product icon on a white tile. */
export function Mark({ src, alt = "", size = 48, className, priority, fill }: { src: string; alt?: string; size?: number; className?: string; priority?: boolean; fill?: boolean }) {
  return (
    <span className={`mark${fill ? " mark--fill" : ""} ${className || ""}`} style={{ "--s": `${size}px` } as CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" width={size} height={size} />
    </span>
  );
}

/** The Awwtomation mark on an ink tile. */
export function BrandMark({ size = 48 }: { size?: number }) {
  return (
    <span className="mark mark--ink" style={{ "--s": `${size}px` } as CSSProperties}>
      <Logo mark />
    </span>
  );
}

/** Two icons joined by a wire: the tool and Awwtomation, or the tool and the client. */
export function Pair({ a, b, size = 56 }: { a: ReactNode; b: ReactNode; size?: number }) {
  return (
    <div className="pair" style={{ "--s": `${size}px` } as CSSProperties}>
      {a}
      <span className="pair__wire" aria-hidden />
      {b}
    </div>
  );
}

export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
    </span>
  );
}

export const Arrow = ({ size = 18 }: { size?: number }) => (
  <svg className="btn__arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

export function Btn({ href, children, variant, size, arrow = true }: { href: string; children: string; variant?: "ghost" | "ink"; size?: "sm"; arrow?: boolean }) {
  const cls = `btn ${variant ? `btn--${variant}` : ""} ${size ? "btn--sm" : ""}`;
  const inner = (
    <>
      <Roll>{children}</Roll>
      {arrow && <Arrow />}
    </>
  );
  const ext = href.startsWith("http") || href.startsWith("mailto:");
  return ext ? (
    <a className={cls} href={href}>
      {inner}
    </a>
  ) : (
    <Link className={cls} href={href}>
      {inner}
    </Link>
  );
}

export const StartBtn = ({ label, variant }: { label?: string; variant?: "ghost" | "ink" }) => (
  <Btn href={SIGNUP_URL} variant={variant}>
    {label || "Start free"}
  </Btn>
);

/** Text link with a drawn underline and a small arrow. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link">
      {children}
      <Arrow size={16} />
    </Link>
  );
}

/** Section heading: an h2 with an optional line under it. */
export function Head({ title, sub, split, id, children }: { title: ReactNode; sub?: ReactNode; split?: boolean; id?: string; children?: ReactNode }) {
  return (
    <div className={split ? "head head--split" : "head"}>
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {sub && <p className="lead">{sub}</p>}
      {children}
    </div>
  );
}

export function Faq({ items, title, tone = "fog", id = "faq", note = true, lang = "en" }: { items: { q: string; a: string }[]; title?: string; tone?: string; id?: string; note?: boolean; lang?: "en" | "ja" }) {
  if (!items?.length) return null;
  return (
    <section className="sec wrap" data-tone={tone} id={id} aria-labelledby={`${id}-title`}>
      <div className="split split--aside">
        <div className="sticky">
          <h2 className="h2" id={`${id}-title`}>
            {title || (lang === "ja" ? "よくある質問" : "Questions and answers")}
          </h2>
          {note && lang === "ja" ? (
            <p className="lead mt-s">
              ここにない質問は<a className="under" href={`mailto:${SUPPORT_EMAIL}`}>サポートにメール</a>でお送りください。担当者が返信します（英語・日本語）。
            </p>
          ) : note ? (
            <p className="lead mt-s">
              Something missing? <a className="under" href={`mailto:${SUPPORT_EMAIL}`}>Email support</a> and a person replies.
            </p>
          ) : null}
        </div>
        <div className="faq">
          {items.map((f, i) => (
            <details key={i} open={i === 0}>
              <summary>
                {f.q}
                <i aria-hidden />
              </summary>
              <p className="faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Crumbs({ items, lang = "en" }: { items: { name: string; path?: string }[]; lang?: "en" | "ja" }) {
  return (
    <nav className="crumbs" aria-label={lang === "ja" ? "パンくずリスト" : "Breadcrumb"}>
      {items.map((c, i) => (
        <span key={i} className="row" style={{ gap: 8 }}>
          {c.path ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          {i < items.length - 1 && <span aria-hidden>/</span>}
        </span>
      ))}
    </nav>
  );
}

/** The close: one yellow band with the main action. */
const CLOSE_JA = { title: "最初のツールを今日つなぎましょう", sub: "Freeプランでは読み取り専用の接続を2つまで使えます。どのAIクライアントからでも利用できます。", alt: { href: "/jp/mcp-integration/", label: "MCPサーバー一覧を見る" }, start: "無料で始める" };

export function Close({ title, sub, alt, start, lang = "en" }: { title?: string; sub?: string; alt?: { href: string; label: string }; start?: string; lang?: "en" | "ja" }) {
  const ja = lang === "ja";
  title ??= ja ? CLOSE_JA.title : "Connect your first tool today";
  sub ??= ja ? CLOSE_JA.sub : "The free plan includes two read-only connections and works in every AI client.";
  alt ??= ja ? CLOSE_JA.alt : { href: "/mcp-servers/", label: "Browse MCP servers" };
  start ??= ja ? CLOSE_JA.start : undefined;
  return (
    <section className="sec wrap close" data-tone="yellow" aria-labelledby="close-title">
      <h2 className="h-hero" id="close-title">
        {title}
      </h2>
      <p className="lead">{sub}</p>
      <div className="actions">
        <StartBtn label={start} />
        <Btn href={alt.href} variant="ghost">
          {alt.label}
        </Btn>
      </div>
    </section>
  );
}

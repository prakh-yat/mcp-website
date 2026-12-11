"use client";

import { useLocale } from "./locale";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow, BrandMark, Mark, Roll } from "./ui";
import { SIGNUP_URL } from "@/lib/site";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once the element has been on screen; playback waits for it so nothing runs unseen. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

export type ChatStep =
  | { kind: "me" | "ai"; text: string }
  | { kind: "call"; logo: string; tool: string; app: string; write?: boolean };

/**
 * The hero's conversation, as awwtomation.com plays one over its hero: an AI client asks,
 * reaches two tools through the one URL, answers, then makes the change it was allowed to.
 * Bubbles land one after another, hold, then the board clears and it plays again.
 */
export function HeroChat({ steps, client }: { steps: ChatStep[]; client: { name: string; logo: string } }) {
  const ja = useLocale() === "ja";
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (reduced()) return setShown(steps.length);
    let n = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const restart = n >= steps.length;
      n = restart ? 0 : n + 1;
      setShown(n);
      t = setTimeout(tick, n >= steps.length ? 4200 : restart ? 520 : steps[n]?.kind === "call" ? 900 : 1500);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [seen, steps]);

  return (
    <div ref={ref} className="hchat" aria-hidden>
      <p className="hchat__who">
        <Mark src={client.logo} size={22} />
        {client.name}
        <span>{ja ? "Awwtomation 接続済み" : "Awwtomation connected"}</span>
      </p>
      {steps.map((s, i) => (
        <div key={i} className={`hchat__step hchat__step--${s.kind}`} data-on={i < shown}>
          {s.kind === "call" ? (
            <span className="hchat__call">
              <Mark src={s.logo} size={22} />
              <span>
                <small>{s.app}</small>
                <code>{s.tool}</code>
              </span>
              <span className={`tag ${s.write ? "tag--w" : "tag--r"}`}>{s.write ? (ja ? "書き込み" : "Write") : ja ? "読み取り" : "Read"}</span>
            </span>
          ) : (
            <p>{s.text}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * A row of full product logos. Every slot shows a different tool and, on its own clock
 * (3 to 7 seconds), trades it for one that is not on the row, crossfading the two.
 */
export function LogoStrip({ logos, slots = 6 }: { logos: { name: string; src: string; href: string }[]; slots?: number }) {
  const ja = useLocale() === "ja";
  const count = Math.min(slots, logos.length);
  const [ref, seen] = useSeen<HTMLUListElement>();
  const [cells, setCells] = useState(() => Array.from({ length: count }, (_, n) => ({ cur: n, prev: -1, key: 0 })));

  useEffect(() => {
    if (!seen || reduced() || logos.length <= count) return;
    let live = true;
    const timers: number[] = [];
    const schedule = (slot: number, first = false) => {
      timers[slot] = window.setTimeout(
        () => {
          if (!live) return;
          setCells((all) => {
            const taken = new Set(all.map((c) => c.cur));
            const free = logos.map((_, n) => n).filter((n) => !taken.has(n));
            if (!free.length) return all;
            const next = [...all];
            next[slot] = { cur: free[Math.floor(Math.random() * free.length)], prev: all[slot].cur, key: all[slot].key + 1 };
            return next;
          });
          schedule(slot);
        },
        (first ? 1200 + slot * 650 : 3000) + Math.floor(Math.random() * 4000)
      );
    };
    for (let s = 0; s < count; s++) schedule(s, true);
    return () => {
      live = false;
      timers.forEach((t) => clearTimeout(t));
    };
  }, [seen, logos, count]);

  return (
    <ul ref={ref} className="lstrip">
      {cells.map((c, slot) => {
        const l = logos[c.cur];
        return (
          <li key={slot} className="lstrip__cell">
            {c.prev >= 0 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={`p${c.key}`} className="lstrip__out" src={logos[c.prev].src} alt="" width={169} height={48} aria-hidden />
            ) : null}
            <Link key={`c${c.key}`} href={l.href} className="lstrip__in" aria-label={ja ? `${l.name} MCPサーバー` : `${l.name} MCP server`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt="" width={169} height={48} loading="lazy" decoding="async" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export type SetupClient = { slug: string; name: string; logo: string; steps: { title: string; text: string; code?: { label: string; value: string } }[] };

/** Pick a client on the left; its real connect steps show on the right. Nothing moves until you click. */
export function ClientSetup({ clients }: { clients: SetupClient[] }) {
  const [active, setActive] = useState(clients[0].slug);
  const [copied, setCopied] = useState("");
  const c = clients.find((x) => x.slug === active) || clients[0];
  const copy = (v: string) => {
    navigator.clipboard?.writeText(v).then(() => {
      setCopied(v);
      setTimeout(() => setCopied(""), 1600);
    });
  };
  return (
    <div className="csetup">
      <div className="csetup__list" role="tablist" aria-label="AI clients">
        {clients.map((x) => (
          <button
            key={x.slug}
            type="button"
            role="tab"
            id={`cs-tab-${x.slug}`}
            aria-selected={x.slug === c.slug}
            aria-controls="cs-panel"
            className="csetup__tab"
            onClick={() => setActive(x.slug)}
          >
            <Mark src={x.logo} size={30} />
            {x.name}
          </button>
        ))}
      </div>
      <div className="csetup__panel" id="cs-panel" role="tabpanel" aria-labelledby={`cs-tab-${c.slug}`} key={c.slug}>
        <p className="csetup__h">
          <Mark src={c.logo} size={28} />
          Connect {c.name}
        </p>
        <ol className="csetup__steps">
          {c.steps.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
              {s.code ? (
                <span className="csetup__code">
                  <code>{s.code.value}</code>
                  <button type="button" onClick={() => copy(s.code!.value)}>
                    {copied === s.code.value ? "Copied" : "Copy"}
                  </button>
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <Link href={`/ai-clients/${c.slug}/`} className="csetup__more">
          Full {c.name} guide <Arrow size={16} />
        </Link>
      </div>
    </div>
  );
}

type Feature = { title: string; body: ReactNode; visual: ReactNode };

/**
 * Pinned feature tour (awwtomation's FeatureTabs). The section is one screen tall per feature;
 * its stage sticks while scrolling moves from one feature to the next. The dashes jump to a feature.
 * Every title and body is in the page for readers and search; only the active one is shown.
 */
export function FeaturePin({
  title,
  features,
  id = "why",
  variant,
  cta = { label: "Start free", href: SIGNUP_URL }
}: {
  title: string;
  features: Feature[];
  id?: string;
  variant?: "prompts";
  cta?: { label: string; href: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [preview, seen] = useSeen<HTMLDivElement>();
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const node = ref.current;
      if (!node || !stage.current) return;
      const r = node.getBoundingClientRect();
      const travel = node.clientHeight - stage.current.clientHeight;
      if (travel <= 0) return;
      const p = Math.min(1, Math.max(0, -r.top / travel));
      setActive(Math.min(features.length - 1, Math.floor(p * features.length)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [features.length]);

  const go = (n: number) => {
    const node = ref.current;
    if (!node || !stage.current) return;
    const travel = node.clientHeight - stage.current.clientHeight;
    if (travel <= 0) {
      setActive(n);
      return;
    }
    const top = node.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (travel * (n + 0.5)) / features.length, behavior: reduced() ? "auto" : "smooth" });
  };

  return (
    <section ref={ref} className={variant ? `pin pin--${variant}` : "pin"} data-tone="ink" id={id} aria-labelledby={`${id}-title`} style={{ ["--n" as string]: features.length }}>
      <div className="pin__stage" ref={stage} data-seen={seen}>
        <div className="pin__copy">
          <h2 className="pin__h" id={`${id}-title`}>
            {title}
          </h2>
          <div className="pin__dashes">
            {features.map((f, n) => (
              <button key={f.title} type="button" aria-label={f.title} aria-current={n === active} data-on={n === active} onClick={() => go(n)} />
            ))}
          </div>
          <div className="pin__texts">
            {features.map((f, n) => (
              <div key={f.title} className="pin__text" data-on={n === active} aria-hidden={n !== active}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
          <a href={cta.href} className="btn btn--ink pin__cta">
            <Roll>{cta.label}</Roll>
            <Arrow />
          </a>
        </div>
        <div className="pin__visual">
          {features.map((f, n) => (
            <div key={f.title} className="pin__ui" ref={n === 0 ? preview : undefined} data-on={n === active} aria-hidden>
              {f.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export type Handoff = { label: string; prompt: string; outcome: string; calls: { logo: string; app: string; tool: string; write: boolean }[] };

/**
 * A stack's cross-tool questions. Pick one on the left; the right shows the question, the real tool
 * calls it makes across the stack, and what comes back. Every panel is in the page; only one shows.
 */
export function HandoffTabs({ items, client }: { items: Handoff[]; client: { name: string; logo: string } }) {
  const [active, setActive] = useState(0);
  return (
    <div className="csetup handoffs">
      <div className="csetup__list" role="tablist" aria-label="Questions across the stack">
        {items.map((h, n) => (
          <button key={h.label} type="button" role="tab" id={`ho-tab-${n}`} aria-selected={n === active} aria-controls={`ho-panel-${n}`} className="csetup__tab" onClick={() => setActive(n)}>
            {h.label}
          </button>
        ))}
      </div>
      {items.map((h, n) => (
        <div key={h.label} className="csetup__panel handoffs__panel" id={`ho-panel-${n}`} role="tabpanel" aria-labelledby={`ho-tab-${n}`} hidden={n !== active}>
          <div className="hchat">
            <p className="hchat__who">
              <Mark src={client.logo} size={22} />
              {client.name}
              <span>Awwtomation connected</span>
            </p>
            <div className="hchat__step hchat__step--me">
              <p>{h.prompt}</p>
            </div>
            {h.calls.map((c) => (
              <div key={c.app + c.tool} className="hchat__step hchat__step--call">
                <span className="hchat__call">
                  <Mark src={c.logo} size={22} />
                  <span>
                    <small>{c.app}</small>
                    <code>{c.tool}</code>
                  </span>
                  <span className={`tag ${c.write ? "tag--w" : "tag--r"}`}>{c.write ? "Write" : "Read"}</span>
                </span>
              </div>
            ))}
            <div className="hchat__step hchat__step--ai">
              <p>{h.outcome}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

type FloatLogo = { name: string; logo: string; href: string; x: number; y: number; size: number; mx?: number; my?: number };

/**
 * Integration logos scattered around a headline. They gather from the centre the first time the
 * section is seen, then drift; on a pointer they lean a little with it. Each one opens its server page.
 */
export function FloatLogos({ logos, children }: { logos: FloatLogo[]; children: ReactNode }) {
  const ja = useLocale() === "ja";
  const [ref, seen] = useSeen<HTMLDivElement>();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    const leave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
  return (
    <div ref={ref} className="floaty" data-seen={seen}>
      <ul className="floaty__logos" aria-label={ja ? "人気のMCPサーバー" : "Popular MCP servers"}>
        {logos.map((l, i) => (
          <li
            key={l.href}
            className={l.mx === undefined ? "floaty__item floaty__item--wide" : "floaty__item"}
            style={{ ["--x" as string]: `${l.x}%`, ["--y" as string]: `${l.y}%`, ["--mx" as string]: `${l.mx ?? l.x}%`, ["--my" as string]: `${l.my ?? l.y}%`, ["--s" as string]: `${l.size}px`, ["--i" as string]: i }}
          >
            <Link href={l.href} className="floaty__tile" aria-label={ja ? `${l.name} MCPサーバー` : `${l.name} MCP server`} tabIndex={-1}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.logo} alt="" width={l.size} height={l.size} loading="lazy" decoding="async" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="floaty__copy">{children}</div>
    </div>
  );
}

type HubClient = { name: string; logo: string; href: string; note: string };

/** The AI clients around the one Awwtomation endpoint, with a wire from each to it. */
export function ClientHub({ top, bottom, endpoint }: { top: HubClient[]; bottom: HubClient[]; endpoint: string }) {
  const ja = useLocale() === "ja";
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${endpoint}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the address stays visible to copy by hand */
    }
  };
  const tile = (c: HubClient, i: number, row: "top" | "bottom") => (
    <li key={c.href} className={`hub__client hub__client--${row}`} style={{ ["--i" as string]: i }}>
      <Link href={c.href}>
        <span className="hub__tile">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.logo} alt="" width={40} height={40} loading="lazy" decoding="async" />
        </span>
        <strong>{c.name}</strong>
        <small>{c.note}</small>
      </Link>
      <span className="hub__wire" aria-hidden />
    </li>
  );
  return (
    <div ref={ref} className="hub" data-seen={seen}>
      <span className="hub__orbit" aria-hidden />
      <ul className="hub__row hub__row--top">{top.map((c, i) => tile(c, i, "top"))}</ul>
      <div className="hub__core">
        <span className="hub__beam" aria-hidden />
        <div className="hub__card">
          <span className="hub__mark" aria-hidden>
            <BrandMark size={48} />
          </span>
          <span className="hub__url">
            <small>{ja ? "あなたのAwwtomationエンドポイント" : "Your Awwtomation endpoint"}</small>
            <strong>{endpoint}</strong>
          </span>
          <button type="button" className="hub__copy" onClick={copy} aria-live="polite">
            {copied ? (ja ? "コピーしました" : "Copied") : ja ? "コピー" : "Copy"}
          </button>
        </div>
      </div>
      <ul className="hub__row hub__row--bottom">{bottom.map((c, i) => tile(c, i + top.length, "bottom"))}</ul>
    </div>
  );
}

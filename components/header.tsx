"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo, Roll } from "./ui";
import { Chevron, Icon } from "./icons";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/site";
import type { Menu, MenuItem } from "@/lib/nav";
import { useLocale } from "./locale";
import { enPathFor, jaPathFor } from "@/lib/i18n/routes";

/** Which paths light up each trigger as the current section. */
const CURRENT: Record<string, string[]> = {
  servers: ["/mcp-servers"],
  clients: ["/ai-clients"],
  industries: ["/industries"],
  resources: ["/blog", "/compare", "/alternatives", "/setup-guides"]
};

const EN = { skip: "Skip to content", home: "/", homeLabel: "Awwtomation MCP home", main: "Main", pricing: "Pricing", pricingHref: "/pricing/", login: "Log in", start: "Get started", open: "Open menu", close: "Close menu", menu: "Menu", menuSuffix: " menu" };
const JA: typeof EN = { skip: "本文へ移動", home: "/jp/", homeLabel: "Awwtomation MCP 日本語トップ", main: "メイン", pricing: "料金", pricingHref: "/jp/mcp-pricing/", login: "ログイン", start: "無料で始める", open: "メニューを開く", close: "メニューを閉じる", menu: "メニュー", menuSuffix: "メニュー" };

function Visual({ item }: { item: MenuItem }) {
  if (item.logo)
    return (
      <span className={`menu-logo${item.logo.startsWith("/tools/") ? " menu-logo--fill" : ""}`} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.logo} alt="" width={24} height={24} loading="lazy" decoding="async" />
      </span>
    );
  return (
    <span className="menu-logo menu-logo--icon" aria-hidden>
      <Icon name={item.icon || "book"} />
    </span>
  );
}

/**
 * Site header.
 * Menus, categories and cards follow the original navbar: four dropdowns and a Pricing link,
 * each dropdown a panel with a category rail, a "View all" link and a card grid.
 * Motion follows awwtomation.com: a transparent full-width bar at the top of the page that
 * becomes a floating glass bar after 40px of scroll, the wordmark trading places with the mark.
 */
export function Header({ menus: menusEn, menusJa }: { menus: Menu[]; menusJa: Menu[] }) {
  const pathname = usePathname();
  const ja = useLocale() === "ja";
  const menus = ja ? menusJa : menusEn;
  const T = ja ? JA : EN;
  // The other language's version of this page, or its home page when there is none.
  const other = ja ? { href: enPathFor(pathname) || "/", label: "English", lang: "en" } : { href: jaPathFor(pathname) || "/jp/", label: "日本語", lang: "ja" };
  const shell = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpened = useRef(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState(menus[0].key);
  const [cats, setCats] = useState<Record<string, string>>(() => Object.fromEntries(menus.map((m) => [m.key, m.cats[0].id])));
  const [mobile, setMobile] = useState(false);
  const [mKey, setMKey] = useState<string | null>(null);
  const [mCat, setMCat] = useState<string | null>(null);

  const closeAll = useCallback(() => {
    setOpen(null);
    setMobile(false);
    setMKey(null);
    setMCat(null);
  }, []);

  useEffect(closeAll, [pathname, closeAll]);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    const onDown = (e: MouseEvent) => {
      if (shell.current && !shell.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [closeAll]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const show = useCallback((key: string) => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(key);
    setShown(key);
  }, []);
  const hide = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 160);
  }, []);
  const hold = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const menu = menus.find((m) => m.key === shown) || menus[0];
  const cat = menu.cats.find((c) => c.id === cats[menu.key]) || menu.cats[0];
  const viewAll = cat.all || menu.all;
  const isCurrent = (key: string) =>
    ja ? Boolean(menus.find((m) => m.key === key)?.cats.some((c) => c.items.some((it) => it.href === pathname) || c.all?.href === pathname)) : (CURRENT[key] || []).some((p) => pathname.startsWith(p));

  const mMenu = menus.find((m) => m.key === mKey) || null;
  const mCategory = mMenu?.cats.find((c) => c.id === mCat) || null;
  const mAll = mMenu ? Array.from(new Map(mMenu.cats.map((c) => c.all || mMenu.all).map((a) => [a.href, a])).values()) : [];

  return (
    <>
      <a href="#main" className="skip">
        {T.skip}
      </a>
      <div className="nav-backdrop" data-open={Boolean(open)} aria-hidden onClick={() => setOpen(null)} />

      <header ref={shell} className="nav" data-compact={compact} data-solid={mobile || (!compact && Boolean(open))}>
        <div className="nav__bar">
          <Link href={T.home} className="nav__logo" aria-label={T.homeLabel}>
            <Logo className="nav__word" />
            <Logo mark className="nav__mark" />
          </Link>

          <nav className="nav__menu" aria-label={T.main}>
            <ul>
              {menus.map((m) => (
                <li key={m.key}>
                  <button
                    type="button"
                    className="nav__trigger"
                    aria-expanded={open === m.key}
                    aria-controls="nav-panel"
                    data-open={open === m.key}
                    data-current={isCurrent(m.key)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      hoverOpened.current = open !== m.key;
                      show(m.key);
                    }}
                    onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
                    onClick={() => {
                      if (hoverOpened.current && open === m.key) {
                        hoverOpened.current = false;
                        return;
                      }
                      if (open === m.key) setOpen(null);
                      else show(m.key);
                    }}
                  >
                    {m.label}
                  </button>
                </li>
              ))}
              <li>
                <Link href={T.pricingHref} className="nav__trigger nav__trigger--link" data-current={pathname.startsWith(T.pricingHref.slice(0, -1))} onPointerEnter={hide}>
                  {T.pricing}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="nav__actions">
            <Link href={other.href} className="nav__login nav__lang" hrefLang={other.lang} lang={other.lang}>
              <Roll>{other.label}</Roll>
            </Link>
            <a href={LOGIN_URL} className="nav__login">
              <Roll>{T.login}</Roll>
            </a>
            <a href={SIGNUP_URL} className="nav__cta">
              <Roll>{T.start}</Roll>
            </a>
          </div>

          <a href={SIGNUP_URL} className="nav__cta nav__cta--m">
            {T.start}
          </a>
          <button
            type="button"
            className="nav__burger"
            data-open={mobile}
            aria-expanded={mobile}
            aria-controls="nav-mobile"
            aria-label={mobile ? T.close : T.open}
            onClick={() => {
              setMobile((v) => !v);
              setMKey(null);
              setMCat(null);
            }}
          >
            <span aria-hidden>
              <span />
              <span />
            </span>
          </button>
        </div>

        {/* Desktop panel. Kept outside the bar: the glass bar's backdrop-filter would otherwise pin it to the bar. */}
        <div
          id="nav-panel"
          className={`menu-panel${menu.logoOnly ? " menu-panel--wide" : ""}`}
          data-open={Boolean(open)}
          inert={!open}
          role="region"
          aria-label={`${menu.label}${T.menuSuffix}`}
          onPointerEnter={hold}
          onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
        >
          <div className="menu-panel__shell">
            <div className="menu-side">
              {menu.cats.map((c) => (
                <button key={c.id} type="button" className="menu-side__item" data-active={c.id === cat.id} aria-pressed={c.id === cat.id} onClick={() => setCats((v) => ({ ...v, [menu.key]: c.id }))}>
                  {c.label}
                </button>
              ))}
              <Link href={viewAll.href} className="menu-side__all" onClick={() => setOpen(null)}>
                <span>{viewAll.label}</span>
                <Chevron />
              </Link>
            </div>
            <div className="menu-grid" key={`${menu.key}-${cat.id}`}>
              {cat.items.map((it) => (
                <Link key={`${it.href}-${it.title}`} href={it.href} className={`menu-card${menu.logoOnly ? " menu-card--logo" : ""}`} onClick={() => setOpen(null)}>
                  <Visual item={it} />
                  <span className="menu-card__copy">
                    <strong>{it.title}</strong>
                    {!menu.logoOnly && it.text ? <span>{it.text}</span> : null}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Phones and tablets: drill down from section to category to page. */}
        <div id="nav-mobile" className="nav-m" data-open={mobile} inert={!mobile}>
          {!mMenu ? (
            <div className="nav-m__view" key="root">
              {menus.map((m) => (
                <button key={m.key} type="button" className="nav-m__row nav-m__row--root" onClick={() => setMKey(m.key)}>
                  <span>{m.label}</span>
                  <Chevron size={18} />
                </button>
              ))}
              <Link href={T.pricingHref} className="nav-m__row nav-m__row--root" onClick={closeAll}>
                <span>{T.pricing}</span>
              </Link>
              <Link href={other.href} className="nav-m__row nav-m__row--root" hrefLang={other.lang} lang={other.lang} onClick={closeAll}>
                <span>{other.label}</span>
              </Link>
            </div>
          ) : (
            <div className="nav-m__view" key={`${mMenu.key}-${mCategory?.id || "cats"}`}>
              <button type="button" className="nav-m__back" onClick={() => (mCategory ? setMCat(null) : setMKey(null))}>
                <Chevron dir="left" size={16} />
                {mCategory ? mMenu.label : T.menu}
              </button>
              <p className="nav-m__title">{mCategory ? mCategory.label : mMenu.label}</p>
              {!mCategory ? (
                <>
                  {mAll.map((a) => (
                    <Link key={a.href} href={a.href} className="nav-m__row" onClick={closeAll}>
                      <strong>{a.label}</strong>
                    </Link>
                  ))}
                  {mMenu.cats.map((c) => (
                    <button key={c.id} type="button" className="nav-m__row" onClick={() => setMCat(c.id)}>
                      <strong>{c.label}</strong>
                      <Chevron size={18} />
                    </button>
                  ))}
                </>
              ) : (
                mCategory.items.map((it) => (
                  <Link key={`${it.href}-${it.title}`} href={it.href} className="nav-m__row" onClick={closeAll}>
                    <span className="nav-m__main">
                      <Visual item={it} />
                      <strong>{it.title}</strong>
                    </span>
                    <Chevron size={18} />
                  </Link>
                ))
              )}
            </div>
          )}
          <div className="nav-m__foot">
            <a href={LOGIN_URL} className="btn btn--ghost">
              {T.login}
            </a>
            <a href={SIGNUP_URL} className="btn btn--ink">
              {T.start}
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

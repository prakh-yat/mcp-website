"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Script-driven motion: scroll reveals ([data-reveal] fades up once in view, as on awwtomation.com)
 * and the article contents list marking the section in view.
 * The hero entrance is CSS (runs once on load); hover and press live in the stylesheet.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    // Every section's blocks fade up as they enter, staggered 80ms apart. Blocks already on screen are left alone.
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const fold = window.innerHeight * 0.92;
      document.querySelectorAll<HTMLElement>("main section.sec:not([data-reveal])").forEach((section) => {
        Array.from(section.children).forEach((child, n) => {
          const el = child as HTMLElement;
          if (el.hasAttribute("data-reveal") || el.getBoundingClientRect().top < fold) return;
          el.dataset.reveal = "";
          el.style.setProperty("--reveal-delay", `${Math.min(n, 4) * 0.08}s`);
        });
      });
    }
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal='shown'])"));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.reveal = "shown";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc a"));
    if (!links.length) return;
    const targets = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          links.forEach((a) => a.classList.toggle("on", a.hash.slice(1) === e.target.id));
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Roll } from "./ui";
import { PRICING_PLANS, type PricingPlan } from "@/lib/pricing";
import { SIGNUP_URL } from "@/lib/site";
import { JA_PLANS } from "@/lib/i18n/ja/pricing";
import { useLocale } from "./locale";

const P_EN = { period: "Billing period", monthly: "Monthly", yearly: "Yearly", save: "2 months free", noteY: "Per month, billed yearly. Prices in USD.", noteM: "Billed monthly. Prices in USD.", popular: "Most popular", month: "/month", from: "from", inherits: (t: string) => `Everything in ${t}, plus`, sales: "Talk to sales", free: "Get started free", trial: "Start free trial", salesHref: "/contact/" };
const P_JA: typeof P_EN = { period: "請求の周期", monthly: "月払い", yearly: "年払い", save: "2か月分無料", noteY: "年払い時の月額です。価格は米ドル表記です。", noteM: "毎月の請求です。価格は米ドル表記です。", popular: "いちばん人気", month: "/月", from: "", inherits: (t: string) => `${t}のすべてに加えて`, sales: "営業に相談する", free: "無料で始める", trial: "無料トライアルを始める", salesHref: "/contact/" };

type Billing = "monthly" | "yearly";

const price = (p: PricingPlan, b: Billing) => (typeof p.monthlyUsd !== "number" ? null : b === "yearly" && typeof p.annualMonthlyUsd === "number" ? p.annualMonthlyUsd : p.monthlyUsd);
// Whole dollars, rounded down: a yearly $32.50 a month reads $32.
const fmt = (n: number) => String(Math.floor(n));

/** Five plans from Free to Enterprise, with a monthly or yearly price. Studio is the one to beat. */
export function Plans() {
  const ja = useLocale() === "ja";
  const t = ja ? P_JA : P_EN;
  const plans = ja ? JA_PLANS : PRICING_PLANS;
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <div className="plans-wrap">
      <div className="billing">
        <div className="billing__switch" role="radiogroup" aria-label={t.period}>
          {(["monthly", "yearly"] as const).map((b) => (
            <button key={b} type="button" role="radio" aria-checked={billing === b} onClick={() => setBilling(b)}>
              {b === "monthly" ? t.monthly : t.yearly}
              {b === "yearly" ? <span className="billing__save">{t.save}</span> : null}
            </button>
          ))}
        </div>
        <p className="billing__note">{billing === "yearly" ? t.noteY : t.noteM}</p>
      </div>

      <div className="plans">
        {plans.map((p) => {
          const n = price(p, billing);
          const sales = p.cta === "contact-sales";
          return (
            <article key={p.tier} className={`plan${p.highlight ? " plan--on" : ""}`}>
              {p.highlight ? <span className="plan__flag">{t.popular}</span> : null}
              <h3 className="plan__name">{p.title}</h3>
              <p className="plan__price">
                {n !== null ? (
                  <>
                    ${fmt(n)}
                    <small>{t.month}</small>
                  </>
                ) : (
                  <>
                    {t.from ? <small className="plan__from">{t.from}</small> : null}${p.fromMonthlyUsd}
                    <small>{ja ? "/月〜" : t.month}</small>
                  </>
                )}
              </p>
              <p className="plan__pitch">{p.tagline}</p>
              {p.inheritsFrom ? <p className="plan__inherits">{t.inherits(p.inheritsFrom)}</p> : null}
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check /> {f}
                  </li>
                ))}
              </ul>
              {p.addOnLine ? <p className="plan__addon">{p.addOnLine}</p> : null}
              {sales ? (
                <Link href={t.salesHref} className="btn btn--ghost btn--sm" hrefLang={ja ? "en" : undefined}>
                  <Roll>{t.sales}</Roll>
                </Link>
              ) : (
                <a href={SIGNUP_URL} className={`btn btn--sm${p.highlight ? "" : " btn--ghost"}`}>
                  <Roll>{p.tier === "FREE" ? t.free : t.trial}</Roll>
                </a>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

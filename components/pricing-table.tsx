import { PRICING_TABLE_GROUPS, PRICING_TABLE_TIERS, PRICING_TABLE_TIER_LABELS, PRICING_TABLE_TIER_PRICES, type PricingCellValue } from "@/lib/pricing";
import { JA_TABLE_GROUPS, JA_TIER_PRICES } from "@/lib/i18n/ja/pricing";

function Cell({ v, plan, row, on, ja }: { v: PricingCellValue; plan: string; row: string; on: boolean; ja: boolean }) {
  const cls = `ptable__cell${on ? " is-on" : ""}`;
  if (v === true)
    return (
      <td className={`${cls} is-yes`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m5 12 5 5L20 7" />
        </svg>
        <span className="sr-only">{ja ? `${plan}：${row}あり` : `${plan}: ${row} included`}</span>
      </td>
    );
  if (v === false)
    return (
      <td className={`${cls} is-no`}>
        <span aria-hidden>–</span>
        <span className="sr-only">{ja ? `${plan}：${row}なし` : `${plan}: ${row} not included`}</span>
      </td>
    );
  return <td className={cls}>{v}</td>;
}

/** Every limit and feature by plan, one table per topic so the plan names are never far from the row you are reading. */
export function CompareTable({ lang = "en" }: { lang?: "en" | "ja" }) {
  const ja = lang === "ja";
  const groups = ja ? JA_TABLE_GROUPS : PRICING_TABLE_GROUPS;
  const prices = ja ? JA_TIER_PRICES : PRICING_TABLE_TIER_PRICES;
  return (
    <div className="ptables">
      {groups.map((g) => (
        <section key={g.id} className="ptable" aria-labelledby={`pt-${g.id}`}>
          <header className="ptable__head">
            <h3 id={`pt-${g.id}`}>{g.label}</h3>
            <p>{g.summary}</p>
          </header>
          <div className="ptable__scroll">
            <table>
              <caption className="sr-only">{`${g.label}: ${g.summary}`}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">{g.label}</span>
                  </th>
                  {PRICING_TABLE_TIERS.map((t) => (
                    <th key={t} scope="col" className={t === "STUDIO" ? "is-on" : undefined}>
                      <strong>{PRICING_TABLE_TIER_LABELS[t]}</strong>
                      <small>{prices[t]}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {g.rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">
                      <span>{r.label}</span>
                      {r.note ? <small>{r.note}</small> : null}
                    </th>
                    {PRICING_TABLE_TIERS.map((t) => (
                      <Cell key={t} v={r.values[t]} plan={PRICING_TABLE_TIER_LABELS[t]} row={r.label} on={t === "STUDIO"} ja={ja} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}

import Link from "next/link";
import { Arrow, Crumbs, JsonLd } from "@/components/ui";
import { COMPANY, LEGAL_CATEGORIES, LEGAL_DOCS } from "@/lib/legal";
import { abs, crumbsLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "Legal Center: Terms, Privacy, Security and DPA",
  description: "Awwtomation's terms of service, privacy and cookie policies, security overview, data processing agreement, subprocessors and refund policy in one place.",
  path: "/legal/"
});

const MAILBOXES = [
  { label: "Contracts and these terms", email: "legal@awwtomation.com" },
  { label: "Privacy and data requests", email: "privacy@awwtomation.com" },
  { label: "Report a vulnerability", email: "security@awwtomation.com" },
  { label: "Invoices and refunds", email: "billing@awwtomation.com" }
];

export default function Legal() {
  const list = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Awwtomation legal center",
    url: abs("/legal/"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: LEGAL_DOCS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title, url: abs(d.href) }))
    }
  };
  return (
    <>
      <JsonLd data={[list, crumbsLd([{ name: "Home", path: "/" }, { name: "Legal", path: "/legal/" }])]} />
      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="lhero" data-enter="">
          <div className="head">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Legal" }]} />
            <h1 className="h-hero" id="hero-title">
              Legal center
            </h1>
            <p className="lead">The terms you agree to, how we handle your data, how the platform is secured and how billing works. Plain headings, dated, and the same documents your contract points to.</p>
          </div>
          <dl className="lfacts">
            <div>
              <dt>Operated by</dt>
              <dd>{COMPANY.entity}</dd>
            </div>
            <div>
              <dt>Trading as</dt>
              <dd>{COMPANY.brand}</dd>
            </div>
            <div>
              <dt>ABN</dt>
              <dd>{COMPANY.abn.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, "$1 $2 $3 $4")}</dd>
            </div>
            <div>
              <dt>Registered in</dt>
              <dd>{COMPANY.country}</dd>
            </div>
          </dl>
        </div>
      </section>

      {LEGAL_CATEGORIES.map((c, n) => (
        <section key={c.id} className="sec wrap" data-tone={n % 2 ? "fog" : "paper"} aria-labelledby={`cat-${c.id}`}>
          <div className="lgroup">
            <div>
              <h2 className="h2" id={`cat-${c.id}`}>
                {c.label}
              </h2>
              <p className="lgroup__text">{c.text}</p>
            </div>
            <ul className="ldocs">
              {LEGAL_DOCS.filter((d) => d.category === c.id).map((d) => (
                <li key={d.slug}>
                  <Link href={d.href}>
                    <strong>{d.title}</strong>
                    <span>{d.summary}</span>
                    <small>Updated {d.updatedOn}</small>
                    <Arrow size={20} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="sec wrap" data-tone="ink" aria-labelledby="mail-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="mail-title">
              Write to the right inbox
            </h2>
            <p className="lgroup__text">Each address reaches the people who handle it. We answer privacy requests within the time the law allows, and usually much sooner.</p>
          </div>
          <ul className="lmail">
            {MAILBOXES.map((m) => (
              <li key={m.email}>
                <span>{m.label}</span>
                <a href={`mailto:${m.email}`}>{m.email}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

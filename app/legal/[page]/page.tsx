import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, Crumbs, JsonLd } from "@/components/ui";
import { Inline, LegalBody } from "@/components/legal";
import { COMPANY, LEGAL_DOCS, legalContent, legalDoc } from "@/lib/legal";
import { abs, crumbsLd, meta } from "@/lib/seo";

type P = { params: Promise<{ page: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => LEGAL_DOCS.map((d) => ({ page: d.slug }));

const TONE: Record<string, string> = { customer: "sky", privacy: "green", commercial: "yellow" };

export async function generateMetadata({ params }: P) {
  const d = legalDoc((await params).page);
  return d ? meta({ title: `${d.title} | Awwtomation Legal`, description: d.summary, path: d.href, noTitleSuffix: true }) : {};
}

export default async function LegalPage({ params }: P) {
  const d = legalDoc((await params).page);
  if (!d) notFound();
  const c = legalContent(d.key);
  const others = LEGAL_DOCS.filter((x) => x.slug !== d.slug);
  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: d.title,
    description: d.summary,
    url: abs(d.href),
    dateModified: "2026-12-06",
    publisher: { "@type": "Organization", name: COMPANY.entity, alternateName: COMPANY.brand }
  };
  return (
    <>
      <JsonLd data={[page, crumbsLd([{ name: "Home", path: "/" }, { name: "Legal", path: "/legal/" }, { name: d.title, path: d.href }])]} />
      <section className="hero hero--grid wrap" data-tone={TONE[d.category] || "sky"} aria-labelledby="hero-title">
        <div className="head" data-enter="">
          <Crumbs items={[{ name: "Home", path: "/" }, { name: "Legal", path: "/legal/" }, { name: d.title }]} />
          <p className="eyebrow">{d.categoryLabel}</p>
          <h1 className="h-hero" id="hero-title">
            {d.title}
          </h1>
          {c.intro[0] ? (
            <p className="lead">
              <Inline text={c.intro[0]} />
            </p>
          ) : null}
          <p className="meta">
            <span>
              Last updated <time dateTime="2026-12-06">{c.updatedOn}</time>
            </span>
            <span>
              {COMPANY.entity}, ABN {COMPANY.abn}
            </span>
          </p>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-label={d.title}>
        <LegalBody doc={c} />
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="more-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="more-title">
              Other policies
            </h2>
            <p className="lgroup__text">
              Questions about this document go to <a href="mailto:legal@awwtomation.com">legal@awwtomation.com</a>.
            </p>
          </div>
          <ul className="ldocs ldocs--compact">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={o.href}>
                  <strong>{o.title}</strong>
                  <span>{o.categoryLabel}</span>
                  <Arrow size={20} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

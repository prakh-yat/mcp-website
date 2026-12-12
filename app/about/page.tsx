import Link from "next/link";
import { Arrow, Check, Close, Crumbs, JsonLd } from "@/components/ui";
import { COMPANY } from "@/lib/legal";
import { SUPPORT_EMAIL } from "@/lib/site";
import { abs, crumbsLd, meta, organization } from "@/lib/seo";

export const metadata = meta({
  title: "About Awwtomation and Our Hosted MCP Servers",
  description: "Why Awwtomation hosts MCP servers for business tools, the product decisions you can check, who uses it, where your data lives and the company behind it.",
  path: "/about/"
});

const PROBLEMS = [
  { t: "One account per integration", d: "The connectors built into chat apps usually bind to a single account. Agencies and multi-brand teams run several stores, ad accounts and client environments at once, and there was nowhere to put the second one." },
  { t: "A thin slice of each tool", d: "Most official MCP servers expose a short, curated list of actions. Enough for a demo, rarely enough to run an operation, so the work drops back to tabs and copy-paste right where it gets useful." },
  { t: "Context spent before the work starts", d: "Loading a whole tool catalog into every conversation fills the context window with tools the task will never call. Keeping the common tools ready and searching for the rest leaves room for the job." }
];

const DECISIONS = [
  { t: "Tool calls are never charged", d: "One conversation can run eight to fifteen calls. Pricing that makes you guess a monthly number charges you more for using the product properly, so we charge for connections and workspaces, which you can count before you buy." },
  { t: "Credentials never reach the AI client", d: "Provider secrets stay with us, encrypted at rest with AES-256-GCM. AI clients sign in to Awwtomation with OAuth and reach only the connections you approve. Taking access away never touches the credential underneath." },
  { t: "The catalog, not a curated slice", d: "Official servers often expose a safe subset of what the API can do. Where a provider allows it, we expose the broader catalog, because the action you need is usually the one that was cut." },
  { t: "Several accounts is the normal case", d: "Agencies run a store and an ad account per client. Separate workspaces, connections and usage data are how this was built, and per-member access on every paid plan means a contractor sees one client, not all of them." },
  { t: "Nothing is deleted the day you downgrade", d: "Drop a plan and anything over the new limit is locked, not removed, kept for 90 days and back as soon as you subscribe again. On a paid downgrade you choose what stays live." }
];

const AUDIENCES = [
  { t: "Agencies", d: "A workspace per client, each with its own connections and usage, so one client's numbers never land in another's report." },
  { t: "Ops and revenue teams", d: "People who live in a storefront, an email platform, a CRM and a spreadsheet, and would rather the AI did the pulling and drafting." },
  { t: "Small dev teams", d: "You could build the connector. The question is whether you want to own sign-in, rate limits, token revocation and uptime for a dozen vendors' APIs for good." }
];

const DATA = [
  "Provider credentials are encrypted at rest with AES-256-GCM and never passed to the AI client.",
  "OAuth refresh tokens and client secrets are stored only as SHA-256 hashes, and access tokens expire after an hour.",
  "Every record belongs to a tenant, and every request is checked against the tenant that owns the connection.",
  "Unauthenticated requests to the MCP endpoint are rate limited per IP address.",
  "On Legendary and Enterprise, the account owner can turn on an IP allowlist of up to 50 IPv4 or IPv6 entries.",
  "Telemetry keeps method, tool name, outcome, latency, size, client and a hashed network address. Provider responses are not stored.",
  "Every subprocessor is named, with what it handles and where, and a Data Processing Agreement is published."
];

export default function About() {
  const about = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: abs("/about/"),
    mainEntity: {
      ...organization,
      legalName: COMPANY.entity,
      email: SUPPORT_EMAIL,
      taxID: COMPANY.abn,
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressCountry: "AU" },
      foundingLocation: { "@type": "Place", name: COMPANY.country }
    }
  };
  return (
    <>
      <JsonLd data={[about, crumbsLd([{ name: "Home", path: "/" }, { name: "About", path: "/about/" }])]} />
      <section className="hero hero--grid wrap" data-tone="purple" aria-labelledby="hero-title">
        <div className="head head--split" data-enter="">
          <div>
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "About" }]} />
            <h1 className="h-hero" id="hero-title">
              About Awwtomation MCP
            </h1>
          </div>
          <p className="lead">We host MCP servers for the tools businesses already pay for, so any AI client can use them with permissions a person sets. Awwtomation is run by {COMPANY.entity}, an Australian business.</p>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="why-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="why-title">
              Why this exists
            </h2>
            <p className="lgroup__text">Three problems kept turning up when teams tried to point an AI at the tools they run.</p>
          </div>
          <ul className="ldocs">
            {PROBLEMS.map((p) => (
              <li key={p.t}>
                <div>
                  <strong>{p.t}</strong>
                  <span>{p.d}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="dec-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="dec-title">
              Decisions you can check
            </h2>
            <p className="lgroup__text">Each one is something the product or the published policies already do. If one stops being true, it comes off this page.</p>
          </div>
          <ul className="ldocs">
            {DECISIONS.map((p) => (
              <li key={p.t}>
                <div>
                  <strong>{p.t}</strong>
                  <span>{p.d}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="who-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="who-title">
              Who uses it
            </h2>
          </div>
          <ul className="ldocs">
            {AUDIENCES.map((p) => (
              <li key={p.t}>
                <div>
                  <strong>{p.t}</strong>
                  <span>{p.d}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" data-tone="ink" aria-labelledby="data-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="data-title">
              Where your data lives
            </h2>
            <p className="lgroup__text">
              Every line comes from the <Link href="/legal/security-overview/">security overview</Link> or the <Link href="/legal/subprocessors/">subprocessor list</Link>.
            </p>
          </div>
          <ul className="dfacts">
            {DATA.map((d) => (
              <li key={d}>
                <Check />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" data-tone="lavender" aria-labelledby="co-title">
        <div className="lhero">
          <div>
            <h2 className="h2" id="co-title">
              The company
            </h2>
            <p className="lgroup__text">Awwtomation MCP is a product of {COMPANY.entity}, registered in {COMPANY.country}. Contracts, invoices and data processing terms are with {COMPANY.entity}.</p>
            <div className="actions">
              <Link className="btn btn--ink" href="/legal/">
                Legal center <Arrow />
              </Link>
              <Link className="btn btn--ghost" href="/contact/">
                Contact us <Arrow />
              </Link>
            </div>
          </div>
          <dl className="lfacts">
            <div>
              <dt>Legal entity</dt>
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

      <Close />
    </>
  );
}

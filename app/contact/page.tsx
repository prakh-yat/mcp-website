import Link from "next/link";
import { Arrow, Crumbs, JsonLd, TextLink } from "@/components/ui";
import { MailForm } from "@/components/mail-form";
import { COMPANY } from "@/lib/legal";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";
import { abs, crumbsLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "Contact Awwtomation MCP: Sales, Support, Billing and Security",
  description: "Reach the Awwtomation MCP team for sales, setup help, billing, privacy, legal or a security report. Each mailbox goes to the people who handle it.",
  path: "/contact/"
});

const BOXES = [
  { label: "Setup help and product questions", email: SUPPORT_EMAIL, subject: "Support request", type: "customer support" },
  { label: "Plans, agencies and Enterprise", email: "sales@awwtomation.com", subject: "Sales enquiry", type: "sales" },
  { label: "Invoices, renewals and refunds", email: "billing@awwtomation.com", subject: "Billing question", type: "billing support" },
  { label: "Privacy and data requests", email: "privacy@awwtomation.com", subject: "Privacy request", type: "privacy" },
  { label: "Report a vulnerability", email: "security@awwtomation.com", subject: "Security disclosure", type: "security" },
  { label: "Contracts and legal notices", email: "legal@awwtomation.com", subject: "Legal enquiry", type: "legal" }
];

export default function Contact() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: abs("/contact/"),
    mainEntity: {
      "@type": "Organization",
      name: COMPANY.entity,
      alternateName: COMPANY.brand,
      url: SITE_URL,
      contactPoint: BOXES.map((b) => ({ "@type": "ContactPoint", contactType: b.type, email: b.email, availableLanguage: "English" }))
    }
  };
  return (
    <>
      <JsonLd data={[ld, crumbsLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }])]} />
      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="split split--even split--top">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Contact" }]} />
            <h1 className="h-hero" id="hero-title">
              Contact the Awwtomation MCP team
            </h1>
            <p className="lead">Sales, setup help, a migration or a security review. Use the form or write to the inbox below that fits, and a person replies.</p>
            <div className="mt" style={{ display: "grid", gap: 12, justifyItems: "start" }}>
              <TextLink href="/setup-guides/">Read the setup guides</TextLink>
              <TextLink href="/faq/">Read the FAQ</TextLink>
              <TextLink href="/legal/security-overview/">Read how we handle security</TextLink>
            </div>
          </div>
          <div data-enter-late="">
            <MailForm
              subject="Awwtomation MCP enquiry"
              cta="Send message"
              fields={[
                { name: "name", label: "Name", required: true },
                { name: "company", label: "Company" },
                { name: "msg", label: "How can we help?", textarea: true, required: true }
              ]}
            />
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="ink" aria-labelledby="mail-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="mail-title">
              Write to the right inbox
            </h2>
            <p className="lgroup__text">Each address goes straight to the people who handle it, with the subject filled in.</p>
          </div>
          <ul className="lmail">
            {BOXES.map((b) => (
              <li key={b.email}>
                <span>{b.label}</span>
                <a href={`mailto:${b.email}?subject=${encodeURIComponent(b.subject)}`}>{b.email}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="where-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="where-title">
              Where we are
            </h2>
            <p className="lgroup__text">
              Awwtomation is run by {COMPANY.entity} (ABN {COMPANY.abn}), registered in {COMPANY.country}. We work with teams in every time zone, by email first.
            </p>
          </div>
          <ul className="ldocs ldocs--compact">
            <li>
              <Link href="/legal/">
                <strong>Legal center</strong>
                <span>Terms, privacy, security, the DPA and subprocessors.</span>
                <Arrow size={20} />
              </Link>
            </li>
            <li>
              <Link href="/pricing/">
                <strong>Pricing</strong>
                <span>Plans, limits and add-ons, before you talk to anyone.</span>
                <Arrow size={20} />
              </Link>
            </li>
            <li>
              <Link href="/request-integration/">
                <strong>Request an integration</strong>
                <span>Tell us which tool you need next.</span>
                <Arrow size={20} />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

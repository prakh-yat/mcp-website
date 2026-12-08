import { Crumbs, Faq, JsonLd, TextLink } from "@/components/ui";
import { MailForm } from "@/components/mail-form";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "Request an MCP Integration: Ask for a New MCP Server",
  description: "Need an MCP server for a tool Awwtomation does not cover yet? Send the tool and its API docs. Here is how requests are reviewed and what decides them.",
  path: "/request-integration/"
});

const CRITERIA = [
  { t: "Public, documented API", d: "Stable endpoints we can build a tool catalog on.", level: "Required" },
  { t: "Credentials you can create", d: "An API key, OAuth app or token for an account you own.", level: "Required" },
  { t: "Actions worth automating", d: "Data the AI needs, or changes it can make for you.", level: "Required" },
  { t: "Demand from other teams", d: "Used to choose between tools that meet everything above.", level: "Helps" }
];

const FAQ = [
  { q: "What happens after I send a request?", a: "We check the provider's API, how it signs in and which actions it exposes. You then hear back with a yes, a not yet or a no, and the reason. Approved tools join the catalog and count as a connection on the plan you already have." },
  { q: "Do I need an account to request an integration?", a: "No. Anyone can send a request. You only need an Awwtomation account to connect the tool once it is live." },
  { q: "Does it cost anything to request an integration?", a: "No. Requests are free, and new integrations are never held back for a higher plan. Once live, each one counts as a connection like any other." },
  { q: "Can I request more than one tool?", a: "Yes. Send one request per tool so each can be reviewed on its own." },
  { q: "What decides whether a tool gets added?", a: "The provider needs a public, documented API, credentials you can create for your own account, and actions worth an AI's time. Demand from other teams helps us choose between tools that meet those." },
  { q: "What if the provider's API is private or in beta?", a: "We can only build on public, documented APIs. Send the request anyway: if the provider opens its API later, we already know you need it." },
  { q: "Can you connect an internal or custom-built tool?", a: "The catalog covers tools many businesses use. For an internal system, get in touch and we will tell you whether it is something we can support." },
  { q: "What happens if a tool cannot be added?", a: "We tell you which requirement it does not meet, so you can plan around it." }
];

export default function Request() {
  const page = { "@context": "https://schema.org", "@type": "WebPage", name: "Request an MCP integration", url: abs("/request-integration/"), description: metadata.description };
  return (
    <>
      <JsonLd data={[page, faqLd(FAQ), crumbsLd([{ name: "Home", path: "/" }, { name: "Request an integration", path: "/request-integration/" }])]} />
      <section className="hero hero--grid wrap" data-tone="yellow" aria-labelledby="hero-title">
        <div className="split split--even split--top">
          <div data-enter="">
            <Crumbs items={[{ name: "Home", path: "/" }, { name: "Request an integration" }]} />
            <h1 className="h-hero" id="hero-title">
              Request an MCP server for your tool
            </h1>
            <p className="lead">Tell us the tool and the jobs your AI should do with it. Requests with a clear use case are built first, and we email you when the server is live.</p>
            <div className="mt">
              <TextLink href="/mcp-servers/">Check the directory first</TextLink>
            </div>
          </div>
          <div data-enter-late="">
            <MailForm
              subject="MCP integration request"
              cta="Send request"
              fields={[
                { name: "tool", label: "Tool name", required: true },
                { name: "docs", label: "Link to its API docs" },
                { name: "email", label: "Your email", type: "email", required: true },
                { name: "jobs", label: "What should the AI do with it?", textarea: true }
              ]}
            />
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="crit-title">
        <div className="lgroup">
          <div>
            <h2 className="h2" id="crit-title">
              What we look for
            </h2>
            <p className="lgroup__text">Three things are required. Demand only decides the order.</p>
          </div>
          <div className="legal__table">
            <table>
              <caption className="sr-only">Integration request criteria</caption>
              <thead>
                <tr>
                  <th scope="col">Criterion</th>
                  <th scope="col">What it means</th>
                  <th scope="col">Weight</th>
                </tr>
              </thead>
              <tbody>
                {CRITERIA.map((c) => (
                  <tr key={c.t}>
                    <th scope="row">{c.t}</th>
                    <td>{c.d}</td>
                    <td>
                      <span className={`tag ${c.level === "Required" ? "tag--w" : "tag--r"}`}>{c.level}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Faq items={FAQ} title="Requesting an integration" tone="fog" />
    </>
  );
}

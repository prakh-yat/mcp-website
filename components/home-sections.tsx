import Link from "next/link";
import { Head, JsonLd, TextLink } from "@/components/ui";
import { industries, servers } from "@/lib/data";
import { docs } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** Each industry's tile: its solid tone and where it sits in the bento. */
const TILES: Record<string, { tone: string; size: "xl" | "tall" | "wide" | "sm"; kicker: string }> = {
  ecommerce: { tone: "yellow", size: "xl", kicker: "Ecommerce brands" },
  agencies: { tone: "purple", size: "tall", kicker: "Marketing agencies" },
  "marketplace-sellers": { tone: "sky", size: "sm", kicker: "Marketplace sellers" },
  saas: { tone: "indigo", size: "sm", kicker: "SaaS teams" },
  accounting: { tone: "green", size: "wide", kicker: "Accounting firms" }
};
const ORDER = ["ecommerce", "agencies", "marketplace-sellers", "saas", "accounting"];

/**
 * The industries Awwtomation serves, as a bento of solid tone blocks. Every tile
 * links to its industry page with descriptive text, shows the tools that
 * industry connects and one real prompt from that page, and the list is marked
 * up as an ItemList for search engines.
 */
export function IndustriesBento() {
  const all = industries();
  const list = ORDER.map((slug) => all.find((i) => i.slug === slug)).filter(Boolean) as ReturnType<typeof industries>;
  const logos = new Map(servers().map((s) => [s.slug, s]));
  return (
    <section className="sec wrap" data-tone="paper" aria-labelledby="industries-title">
      <div className="head--row">
        <Head id="industries-title" title="AI for the work your business already does" sub="Teams in these industries connect their own accounts once, then ask Claude or ChatGPT questions that cross every tool they run." />
        <TextLink href="/industries/ecommerce/">See every industry</TextLink>
      </div>
      <ul className="bento mt-l" role="list">
        {list.map((ind) => {
          const tile = TILES[ind.slug] ?? { tone: "fog", size: "sm", kicker: ind.name };
          const prompt = ind.workflows?.[0]?.prompt;
          const tools = (ind.servers ?? []).map((s: string) => logos.get(s)).filter(Boolean).slice(0, tile.size === "sm" ? 4 : 6);
          return (
            <li key={ind.slug} className={`bento__tile bento__tile--${tile.size}`} data-tone={tile.tone}>
              <Link href={`/industries/${ind.slug}/`} className="bento__link" aria-label={`AI for ${tile.kicker.toLowerCase()}: ${ind.h1}`}>
                <span className="bento__kicker">{tile.kicker}</span>
                <h3 className="bento__title">{ind.h1}</h3>
                {tile.size !== "sm" ? <p className="bento__text">{ind.pains?.[0]?.text}</p> : null}
                {prompt && tile.size !== "sm" ? (
                  <p className="bento__prompt">
                    <span aria-hidden className="bento__you">You</span>
                    {prompt}
                  </p>
                ) : null}
                <span className="bento__foot">
                  <span className="bento__logos" aria-hidden>
                    {tools.map((t) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={t!.slug} src={t!.logo} alt="" width={30} height={30} loading="lazy" />
                    ))}
                  </span>
                  <span className="bento__go" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Industries Awwtomation serves",
          itemListElement: list.map((ind, i) => ({ "@type": "ListItem", position: i + 1, name: ind.name, url: `${SITE_URL}/industries/${ind.slug}/` }))
        }}
      />
    </section>
  );
}

const TAG_TONES = ["yellow", "lavender", "sky", "sage", "magenta", "orange"];

/**
 * The newest guides: a featured article on the left as a solid ink block, and a
 * stack of recent ones beside it, each with its topic as a coloured tag, its
 * date and its reading time.
 */
export function BlogResources() {
  const posts = docs("blog")
    .filter((d) => d.lang !== "ja")
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);
  if (posts.length === 0) return null;
  const [lead, ...rest] = posts;
  const topics = [...new Set(posts.map((p) => p.category))];
  const tone = (c: string) => TAG_TONES[topics.indexOf(c) % TAG_TONES.length];
  const day = (d: string) => new Date(d).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section className="sec wrap" data-tone="sage" aria-labelledby="resources-title">
      <div className="head--row">
        <Head id="resources-title" title="Guides for putting AI to work on your tools" sub="Plain-English guides to MCP, AI clients and the business tools your team connects." />
        <TextLink href="/blog/">Read the blog</TextLink>
      </div>
      <div className="reads mt-l">
        <article className="reads__lead" data-tone="ink">
          <Link href={`/blog/${lead.file}/`} className="reads__leadlink">
            <span className="reads__tag" data-tag={tone(lead.category)}>{lead.category}</span>
            <h3 className="reads__leadtitle">{lead.title}</h3>
            <p className="reads__leadtext">{lead.summary}</p>
            <span className="reads__meta">
              <time dateTime={lead.date}>{day(lead.date)}</time> · {lead.minutes} min read
            </span>
            <span className="reads__cta">Read the guide →</span>
          </Link>
        </article>
        <ol className="reads__list" role="list">
          {rest.map((p, i) => (
            <li key={p.file}>
              <Link href={`/blog/${p.file}/`} className="reads__item">
                <span className="reads__num" aria-hidden>{String(i + 2).padStart(2, "0")}</span>
                <span className="reads__body">
                  <span className="reads__tag" data-tag={tone(p.category)}>{p.category}</span>
                  <span className="reads__title">{p.title}</span>
                  <span className="reads__meta">
                    <time dateTime={p.date}>{day(p.date)}</time> · {p.minutes} min read
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

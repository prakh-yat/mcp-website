import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark, Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, Pair, StartBtn, TextLink } from "@/components/ui";
import { ClientWindow } from "@/components/blocks";
import { Steps } from "@/components/setup";
import { aiClient, featured } from "@/lib/data";
import { jaClient } from "@/lib/i18n/ja/data";
import { JA_CLIENTS, jaConnectorPath, type JaClientSlug, type JaConnectorSlug } from "@/lib/i18n/routes";
import { crumbsLd, faqLd, howToLd, meta } from "@/lib/seo";

/** Japanese guides for clients without a Japanese client page. */
const OTHERS: { slug: string; name: string; href: string; note: string }[] = [
  { slug: "claude-desktop", name: "Claude", href: JA_CLIENTS["claude-desktop"], note: "カスタムコネクタで追加" },
  { slug: "chatgpt", name: "ChatGPT", href: JA_CLIENTS.chatgpt, note: "カスタムMCPサーバーで追加" },
  { slug: "claude-code", name: "Claude Code", href: "/jp/blog/claude-code-mcp/", note: "コマンド1行で追加" },
  { slug: "codex", name: "Codex", href: "/jp/blog/codex-mcp-setup/", note: "CLIとアプリで設定" },
  { slug: "cursor", name: "Cursor", href: "/ai-clients/cursor/", note: "設定ガイド（英語）" },
  { slug: "windsurf", name: "Windsurf", href: "/ai-clients/windsurf/", note: "設定ガイド（英語）" }
];
const TOOLS: JaConnectorSlug[] = ["shopify", "hubspot", "google-analytics-4", "notion"];

export function clientMeta(slug: JaClientSlug) {
  const c = jaClient(slug);
  return c ? meta({ title: c.seoTitle, description: c.description, path: c.jaPath, noTitleSuffix: true }) : {};
}

export function JaClientPage({ slug }: { slug: JaClientSlug }) {
  const c = jaClient(slug);
  const en = aiClient(slug);
  if (!c || !en) notFound();
  const path = c.jaPath;
  const tools = featured().slice(0, 4);
  const name = slug === "claude-desktop" ? "Claude" : en.name;
  return (
    <>
      <JsonLd
        data={[
          crumbsLd([{ name: "ホーム", path: "/jp/" }, { name: `${name}でMCPを使う`, path }]),
          faqLd(c.faq),
          howToLd({ name: c.h1, description: c.quickAnswer, path, steps: c.steps, lang: "ja" })
        ]}
      />

      <section className="hero hero--grid wrap" data-tone="lavender" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs lang="ja" items={[{ name: "ホーム", path: "/jp/" }, { name: "AIクライアント" }, { name }]} />
            <Pair a={<Mark src={en.logo} alt={`${name}のロゴ`} size={56} priority />} b={<BrandMark size={56} />} />
            <h1 className={`h1 mt${c.h1.length > 24 ? " h1--long" : ""}`} id="hero-title">
              {c.h1}
            </h1>
            <p className="lead">{c.heroSub}</p>
            <div className="actions">
              <StartBtn label="無料で始める" />
              <Btn href="#setup" variant="ghost">
                設定手順を見る
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            <ClientWindow lang="ja" client={name} logo={en.logo} tools={tools.map((t) => ({ name: t.name, logo: t.logo }))} />
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="setup" aria-labelledby="setup-title">
        <div className="split split--aside split--top">
          <div className="sticky">
            <h2 className="h2" id="setup-title">
              {name}にMCPサーバーを追加する手順
            </h2>
            <aside className="answer mt" aria-label="要点">
              <p className="answer__h">要点</p>
              <p className="answer__p">{c.quickAnswer}</p>
            </aside>
          </div>
          <Steps steps={c.steps} />
        </div>
      </section>

      {c.surfaces?.length ? (
        <section className="sec wrap" data-tone="fog" aria-labelledby="surfaces-title">
          <Head id="surfaces-title" split title={`${name}のどこで使えるか`} sub="利用できる場所と、サインインの方法です。" />
          <div className="prose mt-l" style={{ maxWidth: "none" }}>
            <div className="prose-table" role="region" aria-label="利用できる場所" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th>使う場所</th>
                    <th>設定する場所</th>
                    <th>対応状況</th>
                    <th>認証</th>
                  </tr>
                </thead>
                <tbody>
                  {c.surfaces.map((x) => (
                    <tr key={x.name}>
                      <td>{x.name}</td>
                      <td>{x.where}</td>
                      <td>{x.status}</td>
                      <td>{x.auth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ) : null}

      {c.highlights?.length ? (
        <section className="sec wrap" data-tone="paper" aria-labelledby="why-title">
          <Head id="why-title" split title={`${name}とAwwtomationを組み合わせる理由`} />
          <div className="grid grid--3 mt-l">
            {c.highlights.map((h) => (
              <div key={h.title} className="card">
                <h3 className="h3">{h.title}</h3>
                <p className="muted">{h.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {c.prompts?.length ? (
        <section className="sec wrap" data-tone="fog" aria-labelledby="prompts-title">
          <Head id="prompts-title" split title="接続したら試したい質問" sub="Awwtomationでつないだツールのデータを、そのまま会話で使えます。" />
          <ul className="rows mt-l">
            {c.prompts.map((p) => (
              <li key={p}>
                <span className="rows__main" style={{ padding: "18px 0" }}>
                  <strong>「{p}」</strong>
                </span>
              </li>
            ))}
          </ul>
          <div className="dir mt-l">
            {TOOLS.map((t) => {
              const s = featured().find((x) => x.slug === t);
              return s ? (
                <Link key={t} href={jaConnectorPath(t)} className="dir__item">
                  <Mark src={s.logo} size={44} />
                  <span>
                    <strong>{s.name} MCP</strong>
                    <small>日本語ガイド</small>
                  </span>
                </Link>
              ) : null;
            })}
          </div>
        </section>
      ) : null}

      <Faq lang="ja" items={c.faq} title={`${name}とMCPのよくある質問`} tone="paper" />

      <section className="sec wrap" data-tone="fog" aria-labelledby="others-title">
        <div className="head--row">
          <Head id="others-title" title="ほかのAIクライアント" />
          <TextLink href="/ai-clients/">すべてのAIクライアント（英語）</TextLink>
        </div>
        <div className="dir mt">
          {OTHERS.filter((o) => o.slug !== slug).map((o) => (
            <Link key={o.slug} href={o.href} hrefLang={o.href.startsWith("/jp/") ? undefined : "en"} className="dir__item">
              <Mark src={aiClient(o.slug)?.logo || en.logo} size={44} />
              <span>
                <strong>{o.name}</strong>
                <small>{o.note}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Close lang="ja" title={`${name}に業務ツールをつなぐ`} sub="Freeプランでは読み取り専用の接続を2つまで使えます。URLを1つ追加するだけで、ほかのAIクライアントでも同じツールを使えます。" />
    </>
  );
}

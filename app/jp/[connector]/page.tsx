import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandMark, Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, Pair, StartBtn, TextLink } from "@/components/ui";
import { ChatPanel, PromptChat } from "@/components/blocks";
import { FeaturePin } from "@/components/home";
import { ToolExplorer } from "@/components/interactive";
import { Steps } from "@/components/setup";
import { aiClient, server, servers } from "@/lib/data";
import { JA_CATEGORY, JA_NAME, jaServer, jaServerByPath, jaServerSlugs } from "@/lib/i18n/ja/data";
import { isJaConnector, jaConnectorPath } from "@/lib/i18n/routes";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";
import { MCP_URL, SIGNUP_URL } from "@/lib/site";

type P = { params: Promise<{ connector: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => jaServerSlugs().map((s) => ({ connector: jaConnectorPath(s).split("/")[2] }));

function load(segment: string) {
  const slug = jaServerByPath(segment);
  const ja = slug ? jaServer(slug) : null;
  const en = slug ? server(slug) : null;
  return ja && en ? { ja, en } : null;
}

export async function generateMetadata({ params }: P) {
  const hit = load((await params).connector);
  if (!hit) return {};
  return meta({ title: hit.ja.seoTitle, description: hit.ja.description, path: hit.ja.jaPath, noTitleSuffix: true });
}

/** Tool names joined the Japanese way: a、b と c. */
const codes = (xs: string[]) =>
  xs.map((x, i) => (
    <span key={x}>
      {i ? (i === xs.length - 1 ? "と" : "、") : ""}
      <code>{x}</code>
    </span>
  ));

export default async function JaConnectorPage({ params }: P) {
  const hit = load((await params).connector);
  if (!hit) notFound();
  const { ja, en: s } = hit;
  const name = JA_NAME[s.slug] ? JA_NAME[s.slug].replace(/（.*）/, "") : s.name;
  const path = ja.jaPath;
  const prefix = s.tools[0]?.name.split("_")[0] || s.slug;
  const strip = (n: string) => n.replace(new RegExp(`^${prefix}_`), "");
  const byName = new Map(s.tools.map((t) => [strip(t.name), t]));
  const accessOf = (n: string) => (byName.get(n) || s.tools.find((t) => t.name === n || t.name.endsWith(`_${n}`)))?.access || "read";
  const claude = aiClient("claude-desktop")!;
  const writes = s.stats.write > 0;
  const first = ja.prompts[0];
  const heroCalls = (first?.tools.length ? first.tools : s.tools.filter((t) => t.curated).slice(0, 3).map((t) => strip(t.name))).slice(0, 4);
  const related = servers()
    .filter((x) => x.category === s.category && x.slug !== s.slug)
    .sort((a, b) => Number(isJaConnector(b.slug)) - Number(isJaConnector(a.slug)))
    .slice(0, 8);
  const slides = ja.prompts.slice(0, 3).map((p) => {
    const calls = p.tools.map((n) => ({ logo: s.logo, name: n, access: accessOf(n) }));
    const changing = calls.filter((c) => c.access !== "read").map((c) => c.name);
    const reply = p.answer || (changing.length ? `完了しました。${name}に反映されています。` : `${name}の現在のデータを、アカウントから直接読み取りました。`);
    return {
      title: `「${p.prompt}」`,
      body: changing.length ? (
        <>
          Claudeは{codes(p.tools)}を呼び出します。{changing.length === p.tools.length ? "どの呼び出しも" : <>{codes(changing)}は</>}
          {name}のデータを変更するため、接続で書き込みが許可されている場合にだけ実行されます。
        </>
      ) : (
        <>
          Claudeは{codes(p.tools)}を呼び出します。{p.tools.length > 1 ? "どれも読み取りだけなので" : "読み取りだけなので"}、{name}のデータは変わりません。
        </>
      ),
      visual: <PromptChat lang="ja" clientLogo={claude.logo} ask={p.prompt} calls={calls.slice(0, 5)} reply={reply} />
    };
  });
  const steps = [
    { title: `${name}を接続する`, text: ja.connectStep },
    { title: "AIに使わせる範囲を決める", text: ja.boundaryStep },
    { title: "AIクライアントにURLを追加する", text: "Claude、ChatGPT、Cursorなどに、下のMCP URLを1回だけ追加してサインインします。トークンを貼り付ける必要はありません。", code: { label: "MCP URL", value: MCP_URL } }
  ];

  return (
    <>
      <JsonLd
        data={[
          faqLd(ja.faq),
          crumbsLd([{ name: "ホーム", path: "/jp/" }, { name: "MCP連携", path: "/jp/mcp-integration/" }, { name: `${name} MCP`, path }]),
          { "@context": "https://schema.org", "@type": "SoftwareApplication", name: `${s.name} MCP Server`, applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "ja", url: abs(path), description: ja.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }
        ]}
      />

      <section className="hero hero--grid wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="split split--hero">
          <div data-enter="">
            <Crumbs lang="ja" items={[{ name: "ホーム", path: "/jp/" }, { name: "MCP連携", path: "/jp/mcp-integration/" }, { name: s.name }]} />
            <Pair a={<Mark src={s.logo} alt={`${s.name}のロゴ`} size={56} priority />} b={<BrandMark size={56} />} />
            <h1 className="h1 mt" id="hero-title">
              {ja.h1}
            </h1>
            <p className="lead">{ja.heroSub}</p>
            <div className="actions">
              <StartBtn label={`${name}を接続する`} />
              <Btn href="#tools" variant="ghost">
                ツールを見る
              </Btn>
            </div>
          </div>
          <div data-enter-late="">
            <ChatPanel
              lang="ja"
              clientLogo={claude.logo}
              ask={first?.prompt || `今週の${name}で何が変わりましたか？`}
              calls={heroCalls.map((n) => ({ logo: s.logo, name: n, access: accessOf(n) }))}
              reply={`Awwtomation経由で${name}から読み取りました。${writes ? "書き込みツールは、許可するまでオフのままです。" : "このサーバーのツールはすべて読み取り専用です。"}`}
            />
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="answer" aria-labelledby="answer-title">
        <div className="split split--even split--top">
          <div>
            <h2 className="h2" id="answer-title">
              {s.name} MCPサーバーとは
            </h2>
            <div className="prose mt">
              <p>{ja.answer}</p>
              {ja.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <p>
                {s.stats.read + s.stats.write === s.stats.tools
                  ? `${s.name}で使えるツールは${s.stats.tools.toLocaleString("ja-JP")}個（読み取り${s.stats.read}個・書き込み${s.stats.write}個）です。`
                  : `${s.name}では、読み取り${s.stats.read.toLocaleString("ja-JP")}個・書き込み${s.stats.write.toLocaleString("ja-JP")}個の操作に対応しています。`}
                {writes ? "書き込みツールは、接続ごとに許可するまで使えません。" : "すべて読み取り専用です。"}
              </p>
            </div>
          </div>
          <div>
            <h3 className="h3">接続の手順</h3>
            <div className="mt">
              <Steps steps={steps} />
            </div>
            <p className="muted small mt">
              AIクライアント別の手順は<Link className="under" href="/jp/claude-mcp/">Claude</Link>・<Link className="under" href="/jp/chatgpt-mcp/">ChatGPT</Link>・<Link className="under" href="/jp/blog/claude-code-mcp/">Claude Code</Link>のガイドで解説しています。
            </p>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="tools" aria-labelledby="tools-title">
        <Head id="tools-title" split title={`${s.name} MCPで使えるツール`} sub="読み取りツールはデータを見るだけです。書き込みツールはデータを変更するため、オーナーか管理者が接続で書き込みを許可するまでオフのままです。" />
        <div className="mt-l">
          <ToolExplorer tools={s.tools} groups={s.groups} prefix={prefix} triggers={s.triggers} groupLabels={ja.groups} />
        </div>
        <p className="muted small mt">ツール名と説明は、提供元のAPIに合わせて英語で表示しています。</p>
      </section>

      {slides.length > 1 && <FeaturePin id="prompts" variant="prompts" title={`Claudeで${name}に聞いてみる`} cta={{ label: `${name}を接続する`, href: SIGNUP_URL }} features={slides} />}

      {related.length > 0 && (
        <section className="sec wrap" data-tone="fog" aria-labelledby="more-title">
          <div className="head--row">
            <Head id="more-title" title={`ほかの${JA_CATEGORY[s.category] || s.categoryLabel}のMCPサーバー`} />
            <TextLink href="/jp/mcp-integration/">MCPサーバー一覧を見る</TextLink>
          </div>
          <div className="dir mt">
            {related.map((r) => {
              const jaHref = isJaConnector(r.slug) ? jaConnectorPath(r.slug) : null;
              return (
                <Link key={r.slug} href={jaHref || `/mcp-servers/${r.slug}/`} hrefLang={jaHref ? undefined : "en"} className="dir__item">
                  <Mark src={r.logo} size={44} />
                  <span>
                    <strong>{r.name}</strong>
                    <small>{jaHref ? jaServer(r.slug)?.tagline || r.tagline : `${r.tagline}（英語）`}</small>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <Faq lang="ja" items={ja.faq} title={`${s.name} MCPのよくある質問`} tone="paper" />
      <Close lang="ja" title={`${name}をAIにつなぐ`} sub={`最初は読み取り専用です。AIに${name}のデータを変更させたいときだけ、接続で書き込みを許可してください。`} />
    </>
  );
}

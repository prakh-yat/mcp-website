import Link from "next/link";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn } from "@/components/ui";
import { Directory } from "@/components/interactive";
import { categories, FEATURED, servers, stacks } from "@/lib/data";
import { JA_CATEGORY, JA_NAME, jaServer, jaServerSlugs } from "@/lib/i18n/ja/data";
import { jaConnectorPath, type JaConnectorSlug } from "@/lib/i18n/routes";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "MCP連携一覧｜Awwtomationのホスト型MCPサーバー",
  description: "Shopify、HubSpot、Google広告、Stripeなど320以上の業務ツールに対応したホスト型MCPサーバーの一覧です。どれも1つのURLで、Claude・ChatGPT・Cursorに接続できます。",
  path: "/jp/mcp-integration/",
  noTitleSuffix: true
});

const PATH = "/jp/mcp-integration/";

const FAQ = [
  { q: "MCP連携とは何ですか？", a: "AIアシスタントが、MCP（Model Context Protocol）を通じて業務ツールのデータを読んだり操作したりできるようにする接続のことです。このページのMCPサーバーはすべてAwwtomationがホスト・保守しているため、どれも「URLを1つ追加して、サインインする」という同じ手順で使えます。" },
  { q: "これらのMCPサーバーは無料ですか？", a: "Commonプランでは、読み取り専用のツールで2つまで接続できます。有料プランでは接続数と書き込みツールが増え、ツールの呼び出し回数で課金されることはありません。" },
  { q: "何かインストールする必要はありますか？", a: "ありません。リモートMCPサーバーなので、AIクライアントにURLを1つ追加してサインインするだけです。手元のパソコンでサーバーを動かす必要はありません。" },
  { q: "日本語のページがないツールもありますか？", a: "あります。主要なツールは日本語の解説ページを用意しており、それ以外のツールは英語のページで、使えるツールの一覧と接続方法を確認できます。ツール名やAPIの用語は英語のままですが、AIへの指示は日本語で問題ありません。" },
  { q: "使いたいツールが見つからない場合は？", a: "リクエストしてください。新しいMCPサーバーは毎月追加しており、お客さまからの要望が多いものから優先して作っています。" }
];

/** Japanese headings and summaries for the stack pages, which are in English. */
const STACK: Record<string, [string, string]> = {
  "shopify-store": ["Shopifyストア", "注文、顧客、メール施策、それを動かす広告を1つのエンドポイントで。"],
  "marketplace-seller": ["Amazon・モール出店", "Amazon、Walmart、eBayの出品・売上・広告と、その配送までまとめて。"],
  "paid-ads": ["広告運用", "各広告ネットワークの費用を、実際のコンバージョンと並べて。"],
  "seo-content": ["SEO・コンテンツ", "順位、被リンク、流入と、公開しているサイトをまとめて。"],
  "agency-reporting": ["代理店のクライアントレポート", "毎月聞かれる数字を集めて、スプレッドシートにまとめます。"],
  "email-sms": ["メール・SMSマーケティング", "キャンペーン、フロー、リストと、それぞれが生んだ売上を。"],
  "b2b-sales": ["B2B営業", "パイプライン、見込み客、アプローチ、成約につながる商談を。"],
  "customer-support": ["カスタマーサポート", "問い合わせと、その顧客の注文・請求情報を並べて。"],
  "finance": ["経理・会計", "売上、請求書、経費と、それに合わせるべき帳簿を。"],
  "team-workspace": ["チームのワークスペース", "メール、カレンダー、ドキュメント、チャットをまとめて。"],
  "product-engineering": ["プロダクト・開発", "コード、課題、エラー、デプロイ、プロダクトの使われ方を。"],
  "social-creator": ["SNS・クリエイター", "各チャネルの投稿、オーディエンス、成果をまとめて。"]
};

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function JaServersHub() {
  const ja = new Set<string>(jaServerSlugs());
  const all = servers().map((s) => {
    const j = ja.has(s.slug) ? jaServer(s.slug) : null;
    return {
      slug: s.slug,
      name: JA_NAME[s.slug] || s.name,
      logo: s.logo,
      category: s.category,
      categoryLabel: JA_CATEGORY[s.category] || s.categoryLabel,
      tagline: j ? j.tagline : `ツール${s.tools}個（英語ページ）`,
      href: j ? jaConnectorPath(s.slug as JaConnectorSlug) : `/mcp-servers/${s.slug}/`,
      hrefLang: j ? undefined : "en"
    };
  });
  const cats = categories().map((c) => ({ id: c.id, label: JA_CATEGORY[c.id] || c.label }));
  const jaPages = all.filter((s) => ja.has(s.slug));
  const logo = (slug: string) => all.find((x) => x.slug === slug)?.logo || "";
  return (
    <>
      <JsonLd
        data={[
          faqLd(FAQ),
          crumbsLd([{ name: "ホーム", path: "/jp/" }, { name: "MCP連携", path: PATH }]),
          { "@context": "https://schema.org", "@type": "ItemList", itemListElement: jaPages.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: `${s.name} MCPサーバー`, url: abs(s.href) })) }
        ]}
      />

      <section className="hero hero--grid wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="head--split head" data-enter="" style={{ alignItems: "end" }}>
          <div>
            <Crumbs lang="ja" items={[{ name: "ホーム", path: "/jp/" }, { name: "MCP連携" }]} />
            <h1 className="h-hero" id="hero-title">
              業務ツールのMCP連携一覧
            </h1>
          </div>
          <div>
            <p className="lead">EC、CRM、広告、アクセス解析、会計、サポートのツールに対応したホスト型MCPサーバーです。1つつないでURLをAIクライアントに追加すれば、すぐに使い始められます。</p>
            <div className="actions">
              <StartBtn label="無料で始める" />
              <Btn href="/jp/blog/best-mcp-servers/" variant="ghost">
                おすすめを読む
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec--tight wrap" data-tone="paper" aria-label="MCPサーバーの一覧">
        <Directory items={all} cats={cats} popular={FEATURED} requestHref="/request-integration/" />
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="ja-title">
        <Head id="ja-title" split title="日本語で解説しているMCPサーバー" sub="よく使われるツールは、使えるツールの一覧、AIに頼めること、権限の考え方を日本語でまとめています。" />
        <ul className="stack-rows mt-l">
          {jaPages.map((s) => (
            <li key={s.slug}>
              <Link href={s.href}>
                <span className="stack-rows__logos" aria-hidden>
                  <Mark src={s.logo} size={34} />
                </span>
                <strong>{s.name}</strong>
                <span className="stack-rows__text">{s.tagline}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="stack-title">
        <Head id="stack-title" split title="1つのツールではなく、組み合わせでつなぐ" sub="広告費と注文、商談と請求書のように、AIが複数のツールを横断して読めると回答の質が上がります。組み合わせごとの解説は英語のページです。" />
        <ul className="stack-rows mt-l">
          {stacks().map((st) => (
            <li key={st.slug}>
              <Link href={`/mcp-servers/${st.slug}/`} hrefLang="en">
                <span className="stack-rows__logos" aria-hidden>
                  {st.members.slice(0, 4).map((m) => (
                    <Mark key={m} src={logo(m)} size={34} />
                  ))}
                </span>
                <strong>{STACK[st.slug]?.[0] || st.name}</strong>
                <span className="stack-rows__text">{STACK[st.slug]?.[1] || st.summary}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq lang="ja" items={FAQ} title="MCP連携についてよくある質問" tone="fog" />
      <Close lang="ja" title="使いたいツールがない場合はリクエストを" sub="ツール名と、AIにさせたい作業を教えてください。リクエストの多いMCPサーバーから優先して作ります。" alt={{ href: "/request-integration/", label: "連携をリクエスト（英語）" }} />
    </>
  );
}

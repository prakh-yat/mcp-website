import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Btn, Check, Close, Faq, Head, JsonLd, Mark, StartBtn, TextLink } from "@/components/ui";
import { Plans } from "@/components/pricing";
import { ClientHub, FeaturePin, FloatLogos, HeroChat, LogoStrip, type ChatStep } from "@/components/home";
import { aiClient, servers } from "@/lib/data";
import { isJaConnector, jaConnectorPath, JA_CLIENTS } from "@/lib/i18n/routes";
import { faqLd, meta } from "@/lib/seo";
import { SIGNUP_URL } from "@/lib/site";

/** Full product logos (wordmarks) for the strip, in the order they first appear. */
const WORDMARKS = ["shopify", "hubspot", "stripe", "klaviyo", "slack", "notion", "meta-ads", "xero", "quickbooks", "zendesk", "mailchimp", "salesforce", "intercom", "asana", "airtable", "google-ads", "pipedrive", "gorgias", "linear", "jira", "ahrefs", "pinterest", "etsy", "aliexpress"];
const wordmark = (slug: string) => {
  const dir = path.join(process.cwd(), "public", "logos-full");
  const f = ["webp", "svg", "png"].map((x) => `${slug}.${x}`).find((n) => fs.existsSync(path.join(dir, n)));
  return f ? `/logos-full/${f}` : null;
};

export const metadata = meta({
  title: "ホスト型MCPサーバー｜業務ツールをClaude・ChatGPTに接続",
  description: "Shopify、HubSpot、GA4、Stripeなど400以上の業務ツールを、1つのMCP URLでClaude・ChatGPT・Cursorに接続。最初は読み取り専用で、無料プランから始められます。",
  path: "/jp/",
  noTitleSuffix: true
});

/** A link to the Japanese page for a tool or client when there is one, else the English page. */
const toolHref = (slug: string) => (isJaConnector(slug) ? jaConnectorPath(slug) : `/mcp-servers/${slug}/`);
const clientHref = (slug: string) => (slug in JA_CLIENTS ? JA_CLIENTS[slug as keyof typeof JA_CLIENTS] : slug === "claude-code" ? "/jp/blog/claude-code-mcp/" : slug === "codex" ? "/jp/blog/codex-mcp-setup/" : `/ai-clients/${slug}/`);

const FAQ = [
  { q: "Awwtomation MCPとは何ですか？", a: "ホスト型のMCPゲートウェイです。業務ツールを一度つなげば、あとはClaudeやChatGPT、CursorなどのMCPクライアントにリモートMCPのURLを1つ追加するだけです。AIはツールの最新データを読み取り、書き込みを許可した範囲では操作もできます。" },
  { q: "MCPサーバーとは何ですか？", a: "製品のAPIを、AIアシスタントがModel Context Protocol（MCP）経由で呼び出せる「ツール」として公開するサーバーです。Awwtomationはツールごとのサーバーを運用・保守しているため、インストールやホスティング、更新の作業はありません。" },
  { q: "どのAIクライアントで使えますか？", a: "OAuthでリモートMCPサーバーに接続できるクライアントなら使えます。Claude Desktop、claude.ai、Claude Code、ChatGPT、Cursor、Windsurf、Codex、OpenCode、ZCodeなどです。" },
  { q: "AIが勝手にデータを書き換えることはありませんか？", a: "許可した範囲でしか書き換えません。Commonプランは読み取り専用です。有料プランでも、新しい接続はオーナーか管理者が書き込みを許可するまで読み取り専用で、メンバーごとに読み取りだけに制限することもできます。" },
  { q: "同じツールの複数アカウントをつなげますか？", a: "はい。複数のShopifyストア、HubSpotのポータル、広告アカウントを同じURLの後ろにまとめられ、AIは1つの回答の中でそれらを比較できます。アカウントごとにワークスペースを分けて接続します。" },
  { q: "無料プランはありますか？", a: "はい。Commonプランでは読み取り専用のツールで接続を2つまで使え、どのAIクライアントからでも利用できます。有料プランは$39/月からで、ツールの呼び出し回数による課金はありません。" }
];

export default function JaHome() {
  const all = servers();
  const L = (slug: string) => all.find((s) => s.slug === slug)?.logo || "";
  const C = (slug: string) => aiClient(slug)!;
  const strip = WORDMARKS.map((slug) => ({ slug, src: wordmark(slug), name: all.find((s) => s.slug === slug)?.name || slug }))
    .filter((x) => x.src)
    .map((x) => ({ name: x.name, src: x.src as string, href: toolHref(x.slug) }));
  const floatAt: [string, number, number, number, number?, number?][] = [
    ["shopify", 12, 15, 70, 9, 5],
    ["hubspot", 31, 6, 56],
    ["stripe", 68, 7, 62, 50, 2],
    ["klaviyo", 88, 18, 66, 88, 7],
    ["google-analytics-4", 6, 47, 60],
    ["meta-ads", 94, 50, 58],
    ["google-ads", 79, 34, 50],
    ["mailchimp", 21, 64, 50],
    ["quickbooks", 13, 82, 64, 12, 93],
    ["xero", 34, 92, 56, 50, 97],
    ["slack", 66, 91, 58],
    ["notion", 87, 81, 66, 88, 92]
  ];
  const floating = floatAt
    .map(([slug, x, y, size, mx, my]) => ({ name: all.find((s) => s.slug === slug)?.name || slug, logo: L(slug), href: toolHref(slug), x, y, size, mx, my }))
    .filter((f) => f.logo);
  const hubClient = (slug: string, note: string) => ({ name: C(slug).name, logo: C(slug).logo, href: clientHref(slug), note });
  const hubTop = [hubClient("claude-desktop", "デスクトップのコネクタ"), hubClient("claude-code", "コマンド1行"), hubClient("chatgpt", "カスタムMCPサーバー")];
  const hubBottom = [hubClient("cursor", "MCPの設定"), hubClient("codex", "アプリとCLI"), hubClient("opencode", "コーディングエージェント")];
  const chat: ChatStep[] = [
    { kind: "me", text: "先週売り切れた商品はどれ？その広告はまだ配信中？" },
    { kind: "call", app: "Shopify", logo: L("shopify"), tool: "get_inventory_levels" },
    { kind: "call", app: "Meta Ads", logo: L("meta-ads"), tool: "list_ads" },
    { kind: "ai", text: "売り切れは3点です（リネンシャツ、キャンバストート、フィールドキャップ）。うち2点の広告がまだ配信中で、1日$64を使っています。" },
    { kind: "me", text: "その2つの広告を停止して。" },
    { kind: "call", app: "Meta Ads", logo: L("meta-ads"), tool: "update_ad_status", write: true },
    { kind: "ai", text: "停止しました。在庫が戻るまで2つとも止めておきます。" }
  ];

  const features = [
    {
      title: "同じツールの複数アカウントをまとめて",
      body: "ChatGPTやClaudeのアプリ連携は、1つのアプリにつき1アカウントです。Awwtomationならストアや広告アカウント、クライアントのポータルをすべて追加でき、AIはどの回答がどのアカウントのものかを示します。",
      visual: (
        <div className="mini">
          <p className="mini__h">接続</p>
          {[
            ["shopify", "Shopify・本店"],
            ["shopify", "Shopify・海外ストア"],
            ["shopify", "Shopify・卸売"],
            ["meta-ads", "Meta広告・ブランドA"],
            ["meta-ads", "Meta広告・ブランドB"]
          ].map(([s, n]) => (
            <div key={n} className="client-row">
              <Mark src={L(s)} size={28} />
              <strong>{n}</strong>
              <span className="row">
                <span className="tag tag--r">接続済み</span>
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "一部ではなく、ツールのカタログ全体を",
      body: "公式のMCPサーバーは、使える操作が一部に限られることがよくあります。Awwtomationはツールのカタログ全体を公開するため、注文の確認だけでなく、返金や割引、発送までAIから扱えます。",
      visual: (
        <div className="mini">
          <p className="mini__h">
            <Mark src={L("shopify")} size={24} /> Shopifyのツール
          </p>
          <span className="mini__search">ツールを検索</span>
          {[
            ["get_orders", "read"],
            ["search_customers", "read"],
            ["get_inventory_levels", "read"],
            ["list_discount_codes", "read"],
            ["create_fulfillment", "write"],
            ["create_refund", "write"]
          ].map(([n, a]) => (
            <div key={n} className="trow" style={{ gridTemplateColumns: "1fr auto" }}>
              <code>{n}</code>
              <span className={`tag ${a === "read" ? "tag--r" : "tag--w"}`}>{a === "read" ? "読み取り" : "書き込み"}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "ツールは必要なときにだけ読み込む",
      body: "すべてのツールを毎回読み込むと、作業を始める前にモデルのコンテキストが埋まってしまいます。よく使うツールは最初から用意し、それ以外は質問に必要なときだけAIが検索して使います。",
      visual: (
        <div className="mini">
          <p className="bubble bubble--me">注文1043を返金して。箱が破損して届いたそうです。</p>
          <div className="calls">
            <div className="call">
              <Mark src={L("shopify")} size={24} />
              <span>search_tools(&quot;refund&quot;)</span>
              <span className="tag">2件</span>
            </div>
            <div className="call">
              <Mark src={L("shopify")} size={24} />
              <span>get_order</span>
              <span className="tag tag--r">読み取り</span>
            </div>
            <div className="call">
              <Mark src={L("shopify")} size={24} />
              <span>create_refund</span>
              <span className="tag tag--w">書き込み</span>
            </div>
          </div>
          <p className="bubble bubble--ai">元のカードに$48.00を返金し、注文に破損のメモを残しました。</p>
        </div>
      )
    },
    {
      title: "許可するまでは読み取り専用",
      body: "新しい接続は、書き込みツールがオフの状態で始まります。オーナーが接続ごとに書き込みをオンにし、メンバーごとに「読み取り」か「読み取りと書き込み」を決めるので、レポートを頼んだだけで商品が書き換わることはありません。",
      visual: (
        <div className="mini">
          <p className="mini__h">
            書き込み操作
          </p>
          {[
            ["shopify", "Shopify・本店", true],
            ["hubspot", "HubSpot", false],
            ["quickbooks", "QuickBooks", false],
            ["klaviyo", "Klaviyo", true]
          ].map(([s, n, w]) => (
            <div key={n as string} className="client-row">
              <Mark src={L(s as string)} size={28} />
              <strong>{n as string}</strong>
              <span className="row">
                <span className="tag tag--r">読み取り</span>
                <span className={`tag ${w ? "tag--w" : ""}`}>書き込み {w ? "オン" : "オフ"}</span>
              </span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "すべてのツール呼び出しを記録",
      body: "どのクライアントが、どのアカウントで、どのツールを呼び、読み取りか書き込みかを確認できます。監査の記録にも、同じ処理を繰り返すプロンプトの発見にも役立ちます。",
      visual: (
        <div className="mini">
          <p className="mini__h">利用ログ</p>
          {[
            ["09:41", "shopify", "get_orders", "read"],
            ["09:42", "google-analytics-4", "run_report", "read"],
            ["09:44", "shopify", "set_inventory_level", "write"],
            ["09:47", "hubspot", "search_deals", "read"],
            ["09:52", "klaviyo", "get_campaigns", "read"]
          ].map(([t, s, n, a]) => (
            <div key={t} className="logline">
              <time>{t}</time>
              <Mark src={L(s)} size={22} />
              <code>{n}</code>
              <span className={`tag ${a === "read" ? "tag--r" : "tag--w"}`}>{a === "read" ? "読み取り" : "書き込み"}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "信頼できるネットワークからだけ",
      body: "ScaleとEnterpriseでは、アクセス元をオフィスやVPN、ビルドサーバーに限定できます。それ以外のアドレスからのリクエストは、ツールに届く前に拒否されます。",
      visual: (
        <div className="mini">
          <p className="mini__h">許可するネットワーク</p>
          {[
            ["203.0.113.0/24", "オフィス", true],
            ["198.51.100.24", "ビルドサーバー", true],
            ["192.0.2.77", "不明", false]
          ].map(([ip, n, ok]) => (
            <div key={ip as string} className="trow" style={{ gridTemplateColumns: "1fr auto auto" }}>
              <code>{ip as string}</code>
              <span className="muted small">{n as string}</span>
              <span className={`tag ${ok ? "tag--r" : "tag--w"}`}>{ok ? "許可" : "拒否"}</span>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <>
      <JsonLd data={faqLd(FAQ)} />

      {/* Hero: the same pattern as the English home page, in Japanese */}
      <section className="hero hero--grid hero--brand wrap" data-tone="sky" aria-labelledby="hero-title">
        <div className="hero--brand__copy" data-enter="">
          <h1 className="h-hero" id="hero-title">
            業務ツールのための、ホスト型MCPサーバー
          </h1>
          <p className="lead">Shopify、HubSpot、Stripe、GA4を一度つなぐだけ。Claude・ChatGPT・Cursorから使えるようにして、AIに読ませる範囲と変更させる範囲を自分で決められます。</p>
          <div className="actions">
            <StartBtn label="無料で始める" />
            <Btn href="/jp/mcp-integration/" variant="ghost">
              MCPサーバー一覧を見る
            </Btn>
          </div>
          <p className="fact">
            <span className="row" style={{ gap: 6 }}>
              <Check /> 接続2つまで無料
            </span>
            <span className="row" style={{ gap: 6 }}>
              <Check /> インストールもサーバー運用も不要
            </span>
          </p>
        </div>
        <div className="hero--brand__chat" data-enter-late="">
          <HeroChat steps={chat} client={{ name: "Claude", logo: C("claude-desktop").logo }} />
        </div>
        <div className="hero--brand__works">
          <span className="hero--brand__label">対応クライアント</span>
          <ul>
            {["claude-desktop", "chatgpt", "cursor", "codex", "windsurf", "opencode"].map((s) => (
              <li key={s}>
                <Link href={clientHref(s)} hrefLang={clientHref(s).startsWith("/jp/") ? undefined : "en"}>
                  <Mark src={C(s).logo} size={30} />
                  {s === "claude-desktop" ? "Claude" : C(s).name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Logo strip: a few full logos, each trading places on its own clock */}
      <section className="strip" data-tone="paper" aria-labelledby="strip-title">
        <p className="strip__h" id="strip-title">
          チームがいま使っているツールを、ひとつの場所に
        </p>
        <LogoStrip logos={strip} />
      </section>

      {/* Why Awwtomation: a pinned tour instead of stacked cards */}
      <FeaturePin title="Awwtomationが選ばれる理由" features={features} cta={{ label: "無料で始める", href: SIGNUP_URL }} />

      {/* Pricing */}
      <section className="sec sec--floaty" data-tone="paper" aria-labelledby="catalog-title">
        <FloatLogos logos={floating}>
          <h2 className="h2" id="catalog-title">
            400以上の業務ツールをAIに接続
          </h2>
          <p className="lead">MCPサーバーを1台もデプロイ・保守することなく、ClaudeやChatGPT、Cursorからチームのツールへ安全にアクセスできます。</p>
          <div className="actions">
            <Btn href="/jp/mcp-integration/" variant="ink">
              MCPサーバー一覧を見る
            </Btn>
          </div>
        </FloatLogos>
      </section>

      <section className="sec wrap" data-tone="lavender" aria-labelledby="clients-title">
        <div className="center-head">
          <Head id="clients-title" title="いま使っているAIクライアントに、URLを1つ追加するだけ" sub="ツールの接続は一度だけ。同じホスト型MCPエンドポイントを、Claude、ChatGPT、Cursor、チームのコーディングエージェントで使い回せます。" />
        </div>
        <div className="mt-l">
          <ClientHub top={hubTop} bottom={hubBottom} endpoint="app.awwtomation.com/mcp" />
        </div>
        <div className="actions actions--center">
          <StartBtn label="AIをつなぐ" />
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="price-title" id="pricing">
        <div className="head--row">
          <Head id="price-title" title="まずは1つのツールから。アカウントはあとから増やせます" sub="どのプランもすべてのAIクライアントで使えます。ツールの呼び出し回数で課金されることはありません。" />
          <TextLink href="/jp/mcp-pricing/">プランを詳しく比べる</TextLink>
        </div>
        <div className="mt-l">
          <Plans />
        </div>
      </section>

      <Faq lang="ja" items={FAQ} title="アカウントをつなぐ前によくある質問" tone="paper" />
      <Close lang="ja" />
    </>
  );
}

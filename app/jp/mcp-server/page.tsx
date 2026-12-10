import Link from "next/link";
import { Btn, Close, Crumbs, Faq, Head, JsonLd, Mark, StartBtn } from "@/components/ui";
import { Steps } from "@/components/setup";
import { aiClient, servers } from "@/lib/data";
import { JA_NAME, jaServer, jaServerSlugs } from "@/lib/i18n/ja/data";
import { jaConnectorPath } from "@/lib/i18n/routes";
import { MCP_URL } from "@/lib/site";
import { crumbsLd, faqLd, howToLd, meta } from "@/lib/seo";

const PATH = "/jp/mcp-server/";

export const metadata = meta({
  title: "MCPサーバーとは？インストール不要のホスト型で業務ツールに接続",
  description: "MCPサーバーの仕組みと、ローカル型・ホスト型の違いを解説。AwwtomationならShopifyやHubSpotなど400以上のツールのMCPサーバーを、URLを1つ追加するだけでClaudeやChatGPTから使えます。",
  path: PATH,
  noTitleSuffix: true
});

const STEPS = [
  { title: "ツールをつなぐ", text: "Awwtomationにサインインし、ShopifyやHubSpotなど使いたいツールのアカウントを接続します。新しい接続は読み取り専用で始まります。" },
  { title: "AIクライアントにURLを追加する", text: "ClaudeやChatGPT、Cursorの設定画面で、リモートMCPサーバーとして次のURLを追加し、ブラウザでサインインを許可します。", code: { label: "MCPサーバーのURL", value: MCP_URL } },
  { title: "日本語で頼む", text: "「先週の売上トップ5の商品は？」のように普段の言葉で質問すると、AIが必要なツールを選んで呼び出し、結果をまとめて返します。" }
];

const ROWS: [string, string, string][] = [
  ["動く場所", "自分のパソコン（AIクライアントが起動）", "インターネット上のサーバー"],
  ["始め方", "Node.jsやPythonを入れ、設定ファイルにコマンドを書く", "URLを1つ追加してサインインする"],
  ["認証情報", "APIキーを設定ファイルに書くことが多い", "OAuthでサインインし、キーを手元に置かない"],
  ["更新", "自分でバージョンを上げる", "運営側が更新する"],
  ["使えるクライアント", "主にデスクトップアプリとコーディングツール", "Web版を含む、リモートMCP対応のクライアント"],
  ["向いている用途", "手元のファイルや、社内ネットワーク内のツール", "SaaSの業務ツールを、チームで共有して使う"]
];

const FAQ = [
  { q: "MCPサーバーとは何ですか？", a: "MCP（Model Context Protocol）に対応したAIクライアントに、外部ツールの機能を「ツール」として公開するプログラムです。AIはMCPサーバーを通じて、データの検索や取得、レコードの作成や更新などを行えます。" },
  { q: "MCPサーバーは自分で立てる必要がありますか？", a: "いいえ。ローカルで動かすMCPサーバーもありますが、Awwtomationのようなホスト型なら、サーバーの起動や更新はすべて運営側が行います。利用者はURLをAIクライアントに追加するだけです。" },
  { q: "どのAIクライアントで使えますか？", a: "OAuthでリモートMCPサーバーに接続できるクライアントなら使えます。Claude（デスクトップ版・Web版）、ChatGPT、Claude Code、Cursor、Windsurf、Codexなどです。" },
  { q: "AIにデータを書き換えられるのが心配です", a: "Awwtomationでは、新しい接続は読み取り専用で始まります。書き込みはオーナーか管理者が接続ごとに許可するまで使えず、Commonプランでは読み取り専用のツールだけが使えます。" },
  { q: "料金はかかりますか？", a: "Commonプランでは読み取り専用で2つまで接続でき、無料で使い続けられます。有料プランは$39/月からで、ツールの呼び出し回数による課金はありません。" }
];

const CLIENTS: { slug: string; name: string; href: string; note: string }[] = [
  { slug: "claude-desktop", name: "Claude", href: "/jp/claude-mcp/", note: "カスタムコネクタにURLを追加" },
  { slug: "chatgpt", name: "ChatGPT", href: "/jp/chatgpt-mcp/", note: "プラグインからカスタムMCPサーバーを追加" },
  { slug: "claude-code", name: "Claude Code", href: "/jp/blog/claude-code-mcp/", note: "コマンド1行で追加" },
  { slug: "codex", name: "Codex", href: "/jp/blog/codex-mcp-setup/", note: "アプリとCLIで設定" }
];

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function JaMcpServer() {
  const all = servers();
  const popular = jaServerSlugs().map((slug) => {
    const s = all.find((x) => x.slug === slug);
    const j = jaServer(slug);
    return { slug, name: JA_NAME[slug] || s?.name || slug, logo: s?.logo || "", tagline: j?.tagline || "", href: jaConnectorPath(slug) };
  });
  return (
    <>
      <JsonLd
        data={[
          faqLd(FAQ),
          crumbsLd([{ name: "ホーム", path: "/jp/" }, { name: "MCPサーバー", path: PATH }]),
          howToLd({ name: "ホスト型MCPサーバーをAIクライアントで使う方法", description: "Awwtomationのホスト型MCPサーバーを、ClaudeやChatGPTなどのAIクライアントに追加する手順です。", path: PATH, steps: STEPS, lang: "ja-JP" })
        ]}
      />

      <section className="hero hero--grid wrap" data-tone="green" aria-labelledby="hero-title">
        <div className="head--split head" data-enter="" style={{ alignItems: "end" }}>
          <div>
            <Crumbs lang="ja" items={[{ name: "ホーム", path: "/jp/" }, { name: "MCPサーバー" }]} />
            <h1 className="h-hero" id="hero-title">
              MCPサーバーを、インストールせずに使う
            </h1>
          </div>
          <div>
            <p className="lead">MCPサーバーは、AIが業務ツールのデータを読んだり操作したりするための入り口です。Awwtomationは400以上のツールのMCPサーバーをホストしているので、URLを1つ追加するだけでClaudeやChatGPTから使えます。</p>
            <div className="actions">
              <StartBtn label="無料で始める" />
              <Btn href="/jp/mcp-integration/" variant="ghost">
                MCP連携の一覧
              </Btn>
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="answer" aria-labelledby="answer-title">
        <div className="split split--even split--top">
          <div>
            <h2 className="h2" id="answer-title">
              MCPサーバーとは
            </h2>
            <div className="prose mt">
              <p>MCPサーバーは、MCP（Model Context Protocol）という共通の規格で、外部のツールやデータをAIに公開するプログラムです。AIクライアントはMCPサーバーから「使えるツールの一覧」を受け取り、質問に応じて必要なツールを呼び出します。</p>
              <p>たとえばShopifyのMCPサーバーなら、注文の検索、商品の取得、在庫の更新といった操作がツールとして並びます。AIは「先週売り切れた商品は？」という質問から注文と在庫のツールを選び、結果を日本語でまとめて返します。</p>
              <p>
                規格が共通なので、1つのMCPサーバーをClaude、ChatGPT、Cursorなど複数のAIクライアントで使い回せます。仕組みをもっと詳しく知りたい場合は「<Link className="under" href="/jp/blog/what-is-mcp-server/">MCPサーバーとは</Link>」と「<Link className="under" href="/jp/blog/how-mcp-works/">MCPの仕組み</Link>」の記事で解説しています。
              </p>
            </div>
          </div>
          <div>
            <h3 className="h3">ホスト型MCPサーバーの使い方</h3>
            <div className="mt">
              <Steps steps={STEPS} />
            </div>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" aria-labelledby="types-title">
        <Head id="types-title" split title="ローカル型とホスト型の違い" sub="MCPサーバーには、自分のパソコンで動かすローカル型と、インターネット上で動くリモート（ホスト）型があります。" />
        <div className="prose mt-l" style={{ maxWidth: "none" }}>
          <div className="prose-table" role="region" aria-label="ローカル型とホスト型の比較" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th>項目</th>
                  <th>ローカル型</th>
                  <th>ホスト型（Awwtomation）</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([k, a, b]) => (
                  <tr key={k}>
                    <td>{k}</td>
                    <td>{a}</td>
                    <td>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted small mt">
            リモート接続の仕組みは「<Link className="under" href="/jp/blog/mcp-remote/">リモートMCPサーバー</Link>」、自分で作る方法は「<Link className="under" href="/jp/blog/how-to-build-mcp-server/">MCPサーバーの作り方</Link>」の記事で解説しています。
          </p>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" aria-labelledby="popular-title">
        <Head id="popular-title" split title="日本語で解説している主なMCPサーバー" sub="使えるツールの一覧、AIに頼めること、書き込みの許可の考え方をツールごとにまとめています。" />
        <ul className="stack-rows mt-l">
          {popular.map((s) => (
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

      <section className="sec wrap" data-tone="fog" aria-labelledby="clients-title">
        <Head id="clients-title" split title="AIクライアント別の設定ガイド" sub="同じMCPサーバーのURLを、それぞれのクライアントに追加する手順です。" />
        <ul className="stack-rows mt-l">
          {CLIENTS.map((c) => (
            <li key={c.slug}>
              <Link href={c.href}>
                <span className="stack-rows__logos" aria-hidden>
                  <Mark src={aiClient(c.slug)?.logo || ""} size={34} />
                </span>
                <strong>{c.name}</strong>
                <span className="stack-rows__text">{c.note}</span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Faq lang="ja" items={FAQ} title="MCPサーバーについてよくある質問" tone="paper" />
      <Close lang="ja" />
    </>
  );
}

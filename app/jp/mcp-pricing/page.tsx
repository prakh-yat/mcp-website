import { Btn, Close, Crumbs, Faq, Head, JsonLd, StartBtn } from "@/components/ui";
import { Plans } from "@/components/pricing";
import { CompareTable } from "@/components/pricing-table";
import { PRICING_PLANS } from "@/lib/pricing";
import { JA_ADD_ONS, JA_PRICING_FAQ } from "@/lib/i18n/ja/pricing";
import { SITE_NAME } from "@/lib/site";
import { abs, crumbsLd, faqLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "MCPサーバーの料金プラン｜Awwtomationの価格と上限",
  description: "Awwtomationのホスト型MCPサーバーの料金を比較。Free・Starter・Studio・Scale・Enterpriseのワークスペース数、接続数、メンバー数の上限と価格。14日間の無料トライアルはカード登録不要です。",
  path: "/jp/mcp-pricing/",
  noTitleSuffix: true
});

const PATH = "/jp/mcp-pricing/";

export default function JaPricing() {
  const offer = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${SITE_NAME} ホスト型MCPサーバー`,
    url: abs(PATH),
    inLanguage: "ja-JP",
    description: "業務ツールのためのホスト型MCPサーバー。料金はワークスペース数・接続数・メンバー数で決まり、ツールの呼び出し回数では課金されません。",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: PRICING_PLANS.filter((p) => typeof p.monthlyUsd === "number").map((p) => ({
      "@type": "Offer",
      name: `${p.title}プラン`,
      priceCurrency: "USD",
      price: String(p.monthlyUsd),
      url: abs(PATH),
      availability: "https://schema.org/InStock"
    }))
  };

  return (
    <>
      <JsonLd data={[offer, faqLd(JA_PRICING_FAQ), crumbsLd([{ name: "ホーム", path: "/jp/" }, { name: "料金", path: PATH }])]} />

      <section className="hero hero--grid wrap" data-tone="yellow" aria-labelledby="hero-title">
        <div className="head" data-enter="">
          <Crumbs lang="ja" items={[{ name: "ホーム", path: "/jp/" }, { name: "料金" }]} />
          <h1 className="h-hero" id="hero-title">
            ホスト型MCPサーバーの料金プラン
          </h1>
          <p className="lead">料金はワークスペース数と接続数で決まり、ツールの呼び出し回数では課金されません。どのプランでもすべての連携を使え、新しいアカウントはカード登録なしでStudioプランを14日間試せます。</p>
          <div className="actions">
            <StartBtn label="無料トライアルを始める" variant="ink" />
            <Btn href="/contact/" variant="ghost">
              営業に相談する（英語）
            </Btn>
          </div>
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="plans" aria-labelledby="plans-title">
        <Head id="plans-title" split title="ワークスペースの数に合わせてプランを選ぶ" sub="接続数はアカウント全体で共有されるため、チームの使い方に合わせてワークスペースに自由に割り振れます。" />
        <div className="mt-l">
          <Plans />
        </div>
      </section>

      <section className="sec wrap" data-tone="fog" id="add-ons" aria-labelledby="addons-title">
        <Head id="addons-title" split title="プランを変えずに上限を超える" sub="追加オプションは請求サイクルに合わせて課金され、年払いの割引も同じように適用されます。" />
        <div className="addons mt-l">
          {JA_ADD_ONS.map((a) => (
            <article key={a.label} className="addon">
              <h3>{a.label}</h3>
              <b>{a.price}</b>
              <p>{a.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec wrap" data-tone="paper" id="compare" aria-labelledby="compare-title">
        <Head id="compare-title" split title="プランごとの上限と機能" sub="製品が実際に適用している数値をそのまま載せているので、ここに書かれた内容がアカウントで使える内容です。" />
        <div className="mt-l">
          <CompareTable lang="ja" />
          <p className="scroll-hint">表を横にスワイプすると、すべてのプランを確認できます。</p>
          <p className="muted small mt">価格は米ドル表記で、適用される税金は含みません。メンバーの席数はプランに含まれます。</p>
        </div>
      </section>

      <section className="sec sec--tight wrap" data-tone="paper" aria-label="ほかのサービスとの比較">
        <div className="callout">
          <div>
            <strong>ほかのサービスと比べていますか？</strong>
            <p>比較ページ（英語）では、各社が公開している価格をAwwtomationと並べ、数字ごとに出典を示したうえで、相手のツールのほうが向いているケースも書いています。日本語では、MCPサーバーを選ぶときの観点を「おすすめMCPサーバー」の記事にまとめています。</p>
          </div>
          <div className="actions">
            <Btn href="/jp/blog/best-mcp-servers/" variant="ghost" size="sm">
              おすすめMCPサーバー
            </Btn>
            <Btn href="/compare/" variant="ink" size="sm">
              比較ページ（英語）
            </Btn>
          </div>
        </div>
      </section>

      <Faq lang="ja" items={JA_PRICING_FAQ} title="プランを選ぶ前に" tone="fog" />
      <Close lang="ja" title="いま必要なプランから始める" sub="すでに使っているアカウントをつなぎ、AIに触らせる範囲を決めれば、数分で安全なMCP URLが手に入ります。" />
    </>
  );
}

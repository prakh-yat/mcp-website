import { ADD_ONS, PRICING_FAQ, PRICING_PLANS, PRICING_TABLE_GROUPS, PRICING_TABLE_TIER_PRICES, type PricingCellValue, type PricingPlan, type PricingTableGroup, type PricingTableTier } from "@/lib/pricing";

/**
 * The plans, the comparison table and the pricing FAQ in Japanese.
 * Built FROM the English data: every number, tick and dash is the English value and only the words
 * are swapped, so a limit changed in lib/pricing.ts changes here too. An English string with no
 * translation throws, which fails the build instead of shipping English on a Japanese page.
 */
function tr(map: Record<string, string>, s: string, where: string): string {
  const hit = map[s];
  if (hit === undefined) throw new Error(`lib/i18n/ja/pricing.ts: no Japanese for ${where} "${s}"`);
  return hit;
}

const TAGLINE: Record<string, string> = {
  "For trying Awwtomation with one live workspace, free for good.": "1つのワークスペースで、Awwtomationをずっと無料で試せます。",
  "For one operator looking after a few accounts.": "いくつかのアカウントを1人で運用する方向け。",
  "For a small agency, or a brand with several stores.": "小規模な代理店や、複数のストアを持つブランド向け。",
  "Oversight and control for an agency that keeps growing.": "成長を続ける代理店のための、管理と統制。",
  "Security review, procurement and a scope set with you.": "セキュリティ審査や調達手続き、利用範囲を一緒に決めます。"
};

const FEATURE: Record<string, string> = {
  "1 workspace": "ワークスペース 1つ",
  "2 connections": "接続 2つ",
  "1 team member": "チームメンバー 1人",
  "Read-only tools from the curated set": "厳選セットの読み取り専用ツール",
  "Community support": "コミュニティサポート",
  "7 days usage history": "利用履歴 7日間",
  "3 workspaces": "ワークスペース 3つ",
  "15 connections": "接続 15",
  "2 team members": "チームメンバー 2人",
  "Full tool catalog with write actions": "書き込み操作を含むフルカタログ",
  "Per-member workspace access control": "メンバーごとのワークスペース権限",
  "Email support": "メールサポート",
  "90 days usage history": "利用履歴 90日間",
  "10 workspaces": "ワークスペース 10",
  "60 connections": "接続 60",
  "8 team members": "チームメンバー 8人",
  "Priority email support": "優先メールサポート",
  "180 days usage history": "利用履歴 180日間",
  "25 workspaces": "ワークスペース 25",
  "150 connections": "接続 150",
  "20 team members": "チームメンバー 20人",
  "IP allowlist": "IP許可リスト",
  "1 year usage history": "利用履歴 1年間",
  "Custom workspaces and connections": "ワークスペースと接続数は個別設定",
  "SSO and audit support": "SSOと監査への対応",
  "Custom retention and SLA": "保存期間とSLAは個別設定",
  "Named contact": "専任の担当者"
};

const ADDON_LINE: Record<string, string> = { "Add connections $4/mo, workspaces $12/mo": "接続は$4/月、ワークスペースは$12/月で追加できます" };

export const JA_PLANS: PricingPlan[] = PRICING_PLANS.map((p) => ({
  ...p,
  tagline: tr(TAGLINE, p.tagline, "tagline"),
  features: p.features.map((f) => tr(FEATURE, f, "feature")),
  ...(p.addOnLine ? { addOnLine: tr(ADDON_LINE, p.addOnLine, "add-on line") } : {})
}));

const GROUP: Record<string, { label: string; summary: string }> = {
  "plan-limits": { label: "プランの上限", summary: "各プランに含まれる量と、あとから追加できるもの。" },
  "add-ons": { label: "追加オプションと請求", summary: "プランを変えずに上限を広げられます。" },
  "mcp-servers": { label: "MCPサーバーとツール", summary: "AIクライアントから実際に使える範囲。" },
  security: { label: "セキュリティとアクセス管理", summary: "誰が、どこから、何にアクセスできるか。" },
  visibility: { label: "可視化とサポート", summary: "確認できる情報と、相談できる窓口。" }
};

const ROW: Record<string, string> = {
  Workspaces: "ワークスペース",
  Connections: "接続",
  "Team members": "チームメンバー",
  "Usage history retention": "利用履歴の保存期間",
  "Tool calls": "ツール呼び出し",
  "Extra connection": "接続の追加",
  "Extra workspace": "ワークスペースの追加",
  "Annual billing": "年払い",
  "14-day trial, no card": "14日間の無料トライアル（カード不要）",
  "Hosted Streamable HTTP MCP URL": "ホスト型のStreamable HTTP MCP URL",
  "Every integration in the directory": "一覧にあるすべての連携",
  "Curated tool catalog": "厳選ツールカタログ",
  "Full catalog through tool search": "ツール検索でフルカタログ",
  "Full catalog loaded per teammate": "メンバーごとにフルカタログを読み込み",
  "Write actions": "書き込み操作",
  "On-demand tool search": "必要なときのツール検索",
  "Token trimming": "トークンの節約",
  "Multiple accounts per provider": "同じサービスの複数アカウント",
  "Every supported AI client": "対応するすべてのAIクライアント",
  "Bring your own credentials": "自社の認証情報を使用",
  "OAuth sign-in for AI clients": "AIクライアントのOAuthサインイン",
  "Read-only access": "読み取り専用アクセス",
  "Audit trail": "監査証跡",
  "Per-member workspace access": "メンバーごとのワークスペース権限",
  "IP allowlist": "IP許可リスト",
  "SSO / SAML": "SSO / SAML",
  "Usage analytics": "利用状況の分析",
  "Agent cards": "エージェントカード",
  Support: "サポート",
  Onboarding: "導入支援",
  "SLA and custom contract": "SLAと個別契約"
};

const NOTE: Record<string, string> = {
  "Separate environments for a brand, client, or business unit.": "ブランド、クライアント、事業部ごとに分けて使える環境です。",
  "Pooled account-wide, spread across workspaces however you like.": "アカウント全体で共有し、ワークスペースに自由に割り振れます。",
  "Not metered, not billed, and not capped on any plan.": "どのプランでも計測・課金・上限の対象外です。",
  "Pay for 10 months, get 12.": "10か月分の料金で12か月使えます。",
  "Every new account starts on Epic for 14 days, one trial per email and company domain, then moves to Common.": "新しいアカウントはすべてStudioで14日間始まります。トライアルはメールアドレスと会社のドメインごとに1回で、終了後はCommonに移ります。",
  "Nothing to deploy, host, or keep running.": "デプロイやホスティング、稼働の維持は不要です。",
  "Every operation a provider supports stays reachable, not just the curated set.": "厳選セットだけでなく、提供元が対応するすべての操作を使えます。",
  "The owner loads every tool up front for a chosen teammate and connection.": "オーナーが、選んだメンバーと接続にすべてのツールを最初から読み込ませます。",
  "Common is read-only: write and destructive tools are not exposed at all. On paid plans a new connection starts read-only until an owner or admin allows write actions on it.": "Commonは読み取り専用で、書き込みや削除のツールは一切表示されません。有料プランでも、新しい接続はオーナーか管理者が書き込みを許可するまで読み取り専用です。",
  "Load only the tools the current task needs.": "いまの作業に必要なツールだけを読み込みます。",
  "Each account for the same provider needs its own workspace.": "同じサービスのアカウントは、1つずつ別のワークスペースに接続します。",
  "Claude, ChatGPT, Cursor, Codex, Windsurf, Zed, Cline, and more.": "Claude、ChatGPT、Cursor、Codex、Windsurf、Zed、Clineなど。",
  "Encrypted at rest with AES-256-GCM, never exposed to the AI client.": "AES-256-GCMで暗号化して保存し、AIクライアントには渡しません。",
  "Hides write and destructive tools. An owner or admin sets each teammate to no access, read, or read and write per connection, and can switch write actions off for a whole connection.": "書き込みや削除のツールを隠します。オーナーか管理者が、接続ごとに各メンバーを「アクセスなし」「読み取り」「読み取りと書き込み」に設定でき、接続全体の書き込みを止めることもできます。",
  "Recorded on every plan and included in the owner's account data export. Owners and admins also get an audit log of every write an AI client attempted, whether it ran or was blocked.": "すべてのプランで記録され、オーナーのアカウントデータのエクスポートに含まれます。オーナーと管理者は、AIクライアントが試みたすべての書き込み（実行・ブロックとも）の監査ログも確認できます。",
  "Scope individual teammates to individual workspaces.": "メンバーごとに使えるワークスペースを限定できます。",
  "Restrict MCP access to named IP addresses or ranges.": "MCPへのアクセスを指定したIPアドレスや範囲に限定します。",
  "Requests, outcomes, response time, and activity by connection, teammate and tool.": "リクエスト数、結果、応答時間、接続・メンバー・ツールごとの利用状況。"
};

const CELL: Record<string, string> = {
  Custom: "個別設定",
  "7 days": "7日間",
  "90 days": "90日間",
  "180 days": "180日間",
  "1 year": "1年間",
  Unlimited: "無制限",
  "$4 / mo": "$4/月",
  "$12 / mo": "$12/月",
  "2 months free": "2か月分無料",
  "Custom terms": "個別条件",
  "14 days": "14日間",
  Always: "常時",
  "On request": "ご相談",
  Community: "コミュニティ",
  Email: "メール",
  "Priority email": "優先メール",
  "Named contact": "専任担当",
  "Self-serve": "セルフサービス",
  Guided: "個別サポート"
};

/** Bare counts ("25") read the same in Japanese; every other string is translated. */
const cell = (v: PricingCellValue): PricingCellValue => (typeof v !== "string" || /^\$?[\d,]+$/.test(v) ? v : tr(CELL, v, "table cell"));

export const JA_TABLE_GROUPS: PricingTableGroup[] = PRICING_TABLE_GROUPS.map((g) => {
  const copy = GROUP[g.id];
  if (!copy) throw new Error(`lib/i18n/ja/pricing.ts: no Japanese for table group "${g.id}"`);
  return {
    ...g,
    ...copy,
    rows: g.rows.map((r) => ({
      label: tr(ROW, r.label, "table row"),
      ...(r.note ? { note: tr(NOTE, r.note, "row note") } : {}),
      values: Object.fromEntries(Object.entries(r.values).map(([k, v]) => [k, cell(v)])) as Record<PricingTableTier, PricingCellValue>
    }))
  };
});

export const JA_TIER_PRICES: Record<PricingTableTier, string> = Object.fromEntries(
  Object.entries(PRICING_TABLE_TIER_PRICES).map(([k, v]) => [k, v.replace("/mo", "/月").replace(/^from (.+)$/, "$1〜")])
) as Record<PricingTableTier, string>;

const ADDON_TEXT: Record<string, string> = {
  "Add capacity to the account-wide connection pool without moving up a tier.": "プランを上げずに、アカウント全体で共有する接続の枠を増やせます。",
  "One more environment for a brand, a client, or a second account on the same provider.": "ブランドやクライアント、同じサービスの2つ目のアカウント用に環境を1つ増やせます。"
};
export const JA_ADD_ONS = ADD_ONS.map((a) => ({ label: tr(ROW, a.label, "add-on"), price: tr(CELL, a.price, "add-on price"), text: tr(ADDON_TEXT, a.text, "add-on text") }));

/** The pricing FAQ, written for Japanese readers; one entry per English question, same facts. */
const FAQ: Record<string, { q: string; a: string }> = {
  "What counts as a connection?": {
    q: "「接続」は何を数えますか？",
    a: "Awwtomationで認可したサービスのアカウント1つが、接続1つです。どの接続も同じホスト型MCP URLから使えます。Shopifyのストアを2つつなぐと接続は2つです。プランに含まれる接続数はアカウント全体で共有され、ワークスペースへ自由に割り振れます。"
  },
  "Are tool calls metered or limited?": {
    q: "ツールの呼び出し回数に上限や従量課金はありますか？",
    a: "ありません。どのプランでもツール呼び出しは課金の対象ではないため、上限も超過料金もなく、事前に回数を見積もる必要もありません。1回の会話で8〜15回の呼び出しが起きることもあり、月間の回数を予測してもらうのは公平な料金体系ではないと考えています。料金は、数えやすい接続とワークスペースの数で決まります。"
  },
  "How does the free trial work?": {
    q: "無料トライアルはどのような仕組みですか？",
    a: "新しいアカウントはすべて、クレジットカードなしでStudioを14日間使えます。トライアルはメールアドレスと会社のドメインごとに1回です。終了後は無期限のCommonプランに移り、最も古いワークスペースと、その中で最も古い2つの接続、読み取り専用のツールが残ります。すぐに削除されるものはありません。上限を超えた分は90日間ロックされ、有料プランに申し込むとそのまま戻ります。"
  },
  "What is on the Common plan?": {
    q: "Commonプランでは何が使えますか？",
    a: "ワークスペース1つ、接続2つ、メンバー1人、7日間の利用履歴、読み取り専用のツールです。厳選セットが読み込まれ、それ以外のカタログも検索できます。カードは不要で、期限もありません。書き込み操作はStarterから使えます。"
  },
  "Can I add connections or workspaces without upgrading?": {
    q: "プランを上げずに接続やワークスペースを増やせますか？",
    a: "はい。Rare、Epic、Scaleのどれでも、接続は1つ$4/月、ワークスペースは1つ$12/月で追加できます。追加した分はすぐに使え、料金は残りの期間に応じて日割りになります。"
  },
  "How does annual billing work?": {
    q: "年払いはどのような仕組みですか？",
    a: "年払いでは10か月分を前払いして12か月使えるため、2か月分が無料になります。追加オプションも同じ周期と割引で請求されるので、プランと追加分の更新日は1つにそろいます。"
  },
  "Can I change plans later?": {
    q: "あとからプランを変更できますか？",
    a: "はい。アップグレードはすぐに反映され、日割りで請求されます。請求前に正確な金額を確認できます。ダウングレードもすぐに反映され、日割り分はクレジットとして戻ります。新しいプランの上限を超える場合は、残すものを選べます。上限を超えた分は削除されずにロックされ、90日間保持されます。"
  },
  "When should I talk to sales instead?": {
    q: "どんな場合に営業へ相談すべきですか？",
    a: "ワークスペースや接続を大量に使いたい場合、SSO、個別条件付きのDPA、調達やセキュリティの審査、SLA付きの専任担当が必要な場合は、Enterpriseについてご相談ください。"
  }
};
export const JA_PRICING_FAQ = PRICING_FAQ.map((f) => {
  const hit = FAQ[f.question];
  if (!hit) throw new Error(`lib/i18n/ja/pricing.ts: no Japanese for FAQ "${f.question}"`);
  return hit;
});

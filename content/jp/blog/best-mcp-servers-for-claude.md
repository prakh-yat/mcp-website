---
title: "ClaudeのおすすめMCPサーバー：コネクタとClaude Code向け"
description: "Claudeで使うおすすめのMCPサーバーを、Claudeアプリのコネクタと、Claude Code向けの開発者用サーバーに分けて紹介します。目的別の早見表、追加コマンド、選ぶときの注意点もまとめています。"
h1: "ClaudeのおすすめMCPサーバー：アプリのコネクタとClaude Code向けサーバー"
slug: "/jp/blog/best-mcp-servers-for-claude/"
category: "比較・選び方"
primary_keyword: "claude mcp おすすめ"
secondary_keywords: ["claude code mcp おすすめ", "claude コネクタ おすすめ", "claude mcpサーバー おすすめ", "claude desktop mcp おすすめ"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "Claudeのアプリで使うなら、Anthropicのコネクタディレクトリで「Verified」と表示されたコネクタから選ぶのが近道です。Google Drive・Gmail・Googleカレンダー、Slack、Notion、Atlassian、HubSpotは各提供元が作っています。Claude Codeで開発に使うなら、GitHub、Playwright、Context7、Sentry、Figma、Linearが定番です。広告・分析・EC・経理など多くの業務ツールを1つのコネクタでまとめたい場合は、ホスト型MCPサーバーも候補になります。"
faq:
  - q: "ClaudeのCommonプランでもMCPサーバーは使えますか？"
    a: "使えます。Commonプランでも、URLを指定して追加するカスタムコネクタを1つまで使えます。ディレクトリのコネクタには、HubSpotのようにClaudeの有料プランが必要なものもあるため、各コネクタのページで条件を確認してください。複数のツールを1つの枠で使いたい場合は、ホスト型MCPサーバーを1つ追加する方法があります。"
  - q: "「Verified」のコネクタなら安全ですか？"
    a: "安全の保証ではありません。Verifiedは、Anthropicが品質と互換性をテストしたという意味で、セキュリティ監査ではないとAnthropic自身が説明しています。ツールは提供元が管理しているため、審査の後に内容が変わることもあります。追加する前に、許可する範囲と書き込みのツールを確認してください。"
  - q: "Claudeアプリで追加したコネクタは、Claude Codeでも使えますか？"
    a: "claude.aiのサブスクリプションでClaude Codeにログインしていれば、自動で表示されます。同じサーバーを複数の場所で設定した場合は、local、project、user、プラグイン、claude.aiのコネクタの順に優先されます。Microsoft 365、Gmail、GoogleカレンダーはClaude Codeから直接サインインできないため、claude.aiで接続します。"
  - q: "ClaudeでShopifyやGA4のデータを使うにはどうすればよいですか？"
    a: "Shopifyは、ディレクトリにShopifyが作ったコネクタがあります。GA4や広告、メール配信など複数のツールをまとめて使うなら、Awwtomationのようなホスト型MCPサーバーをカスタムコネクタとして追加する方法もあります。対応ツールは連携一覧で確認できます。"
  - q: "MCPサーバーはいくつまで入れてよいですか？"
    a: "決まった上限はありませんが、少ないほど扱いやすくなります。使わないツールの定義もコンテキストを使い、ツールが増えるほどClaudeの選び間違いも増えます。Anthropicは、有効なコネクタが10個以上あるときは「ツールアクセス」を「オンデマンド」にすることを勧めています。毎日使うものから順に追加してください。"
---
Claudeのアプリで使うなら、Anthropicのコネクタディレクトリで「Verified」と表示されたコネクタから選ぶのが近道です。Claude Codeで開発に使うなら、GitHub、Playwright、Context7、Sentry、Figma、Linearが定番で、どれも`claude mcp add`の1行で追加できます。

ただし、Verifiedはセキュリティ監査ではありません。許可する範囲と書き込みのツールを確かめてから追加してください。Claudeに限らない一覧は[おすすめMCPサーバー](/jp/blog/best-mcp-servers/)にまとめています。

## 目的別の早見表

やりたいことから候補を選べるように、まとめました。

| やりたいこと | 候補 | 主に使う場所 |
|---|---|---|
| 文書・メール・予定を参照する | Google Drive・Gmail・Googleカレンダー、Microsoft 365 | Claudeアプリ |
| チームの会話やナレッジを使う | Slack、Notion、Atlassian | Claudeアプリ |
| 顧客や商談の情報を扱う | HubSpot | Claudeアプリ |
| ストアの商品や在庫を扱う | Shopify | Claudeアプリ |
| コードとIssueを扱う | GitHub、Linear、Sentry | Claude Code |
| ブラウザでの確認とデザインの実装 | Playwright、Figma | Claude Code |
| ライブラリの最新ドキュメントを読む | Context7 | Claude Code |
| 広告・分析・EC・経理など多くのツールをまとめる | Awwtomation | 両方 |

## Claudeでコネクタを選ぶ前に確認すること

### ディレクトリとラベルの意味

Anthropicのコネクタディレクトリは、claude.ai、Claude Desktop、モバイル、Claude Code、Coworkで共通の一覧です。claude.aiでは「カスタマイズ」>「コネクタ」から開けます。各コネクタには、次のラベルが付きます。

| ラベル | 意味 |
|---|---|
| Verified | Anthropicが品質と互換性をテストしたもの。セキュリティ監査や保証ではなく、審査後にツールが変わることもある |
| Community | 簡単な確認は受けているが、詳しい審査は受けていないもの |
| Custom | ユーザーが自分でURLを追加したもの。審査はない |

### アプリとClaude Codeの関係

claude.aiのサブスクリプションでClaude Codeにログインしていれば、アプリで追加したコネクタはClaude Codeにも表示されます。ただし、Microsoft 365・Gmail・GoogleカレンダーはClaude Codeから直接サインインできないため、claude.aiで接続しておきます。

### カスタムコネクタの条件

ディレクトリにないサーバーは、URLを指定してカスタムコネクタとして追加します。Commonプランで使えるのは1つまでです。Claudeはカスタムコネクタに、Anthropicのクラウドから接続します。そのため、社内ネットワークの中だけで動くサーバーには届きません。追加の手順は[ClaudeでMCPを設定する方法](/jp/blog/claude-mcp-setup/)で説明しています。

## 業務向け：Claudeアプリで使うおすすめコネクタ

ディレクトリのコネクタは、「カスタマイズ」>「コネクタ」で選び、提供元のアカウントでサインインして追加します。

| コネクタ | 作成元 | できること | 注意点 |
|---|---|---|---|
| Google Drive | Google | ファイルの検索・読み込み・作成・更新・共有。Docs・Sheets・Slides・PDFに対応 | 共有やゴミ箱への移動のツールもある |
| Gmail | Google | メールの検索・閲覧、下書き、送信・返信・転送 | 送信やゴミ箱への移動のツールがある |
| Googleカレンダー | Google | 予定の確認・作成・変更・削除、候補日時の提案 | 削除のツールがある |
| Microsoft 365 | Anthropic | SharePoint・OneDrive・Outlook・Teamsの検索と読み込み | 職場・学校アカウントでは、Microsoft Entraのグローバル管理者の同意が必要 |
| Slack | Slack | メッセージの検索・閲覧・送信、キャンバスの作成 | 投稿は本人として行われる。管理者がMCPクライアントの連携を承認・管理できる |
| Notion | Notion | 検索、ページの取得・作成・更新、データベースの作成 | ワークスペースのゲストは接続できない |
| Atlassian | Atlassian | Jira・Confluence・Loomなどの検索・閲覧・更新 | 既存の権限の範囲で動く。Jiraの削除などは管理者が有効にするまでオフ |
| HubSpot | HubSpot | コンタクト・会社・取引・チケットの読み書き | Claudeの有料プランが必要。HubSpotのユーザー権限に従う |
| Shopify | Shopify | 商品・コレクションの作成と更新、在庫数の設定、割引コードの作成、注文や顧客の読み取り | 書き込みを承認しても、返金とキャンセルはブロックされる |

Googleの3つは、メールの送信や予定の削除まで扱えます。最初は下書きの作成までに留め、送信は自分の手で行うと安全です。

Microsoft 365はClaudeのすべてのプランで使えますが、TeamとEnterpriseでは職場・学校アカウントだけに対応しています。HubSpotは無料版を含むすべてのエディションで使えますが、最初にスーパー管理者などがセットアップを済ませる必要があります。

## 開発者向け：Claude Codeで使うおすすめMCPサーバー

| サーバー | 提供元 | 認証 | 注意点 |
|---|---|---|---|
| GitHub MCP Server | GitHub | OAuthか個人用アクセストークン（PAT）。ローカル版はDockerで起動 | 旧npmパッケージ`@modelcontextprotocol/server-github`は非推奨 |
| Playwright MCP | Microsoft | 不要（ローカルで起動） | READMEに、セキュリティの境界ではないと明記されている |
| Context7 | Upstash | 無料のAPIキー（利用上限が上がる） | 登録されたドキュメントの正確さや安全性は保証されない |
| Sentry MCP | Sentry | OAuth | 組織単位に範囲を絞れる |
| Figma MCP server | Figma | OAuth | Starterプラン、またはView・Collabシートではツールの呼び出しが月20回まで |
| Linear MCP server | Linear | OAuth、またはAPIキー | 読み取り専用のエンドポイントがある |

追加のコマンドは、各提供元のドキュメントに載っているものです。`YOUR_GITHUB_PAT`などは自分の値に置き換えてください。

GitHub（リモート、PATをヘッダーで渡す）：

```bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp -H "Authorization: Bearer YOUR_GITHUB_PAT"
```

Playwright（ローカルで起動）：

```bash
claude mcp add playwright npx @playwright/mcp@latest
```

Context7（リモート、APIキーをヘッダーで渡す）：

```bash
claude mcp add --scope user --header "Authorization: Bearer YOUR_API_KEY" --transport http context7 https://mcp.context7.com/mcp
```

Sentry、Figma、Linear（いずれもリモート）：

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
claude mcp add --transport http figma https://mcp.figma.com/mcp
claude mcp add --transport http linear-server https://mcp.linear.app/mcp
```

OAuthのサーバーは、追加した後にClaude Codeで`/mcp`を開き、ブラウザでサインインします。スコープや権限の設定は[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)で解説しています。

### 各サーバーのポイント

- **GitHub**：リポジトリ、Issue、プルリクエストを読み書きします。ツールセットで読み込む範囲を絞れ、ローカル版は`--read-only`フラグで書き込みのツールをすべて隠せます。PATは設定ファイルに保存されるため、権限を絞ったものを使ってください。
- **Playwright**：画面の画像ではなく、アクセシビリティツリーでページを読むため、応答が小さく済みます。READMEは、コーディングエージェントにはトークン効率のよいCLIとスキルの組み合わせも勧めています。ブラウザの状態を保ったまま確認を繰り返す使い方なら、MCPサーバーが向いています。
- **Context7**：使っているライブラリの最新ドキュメントを取得し、モデルが古いAPIで書くのを防ぎます。ツールは`resolve-library-id`と`query-docs`の2つです。
- **Sentry**：Issueやエラーの詳細を取得できます。Issueの更新やプロジェクトの作成など、書き込みのツールもあります。
- **Figma**：フレームの背後にあるデザインの情報をモデルに渡します。`claude plugin install figma@claude-plugins-official`でも追加でき、その場合はFigmaのスキルも入ります。キャンバスへの書き込みには、有料プランと編集権限が必要です。
- **Linear**：`https://mcp.linear.app/mcp/readonly`を使うと読み取り専用になります。アクセスはチーム単位に絞れます。

## 多くの業務ツールを1つのコネクタで使うならAwwtomation

ディレクトリに公式のコネクタがない業務ツールは、まだ多くあります。また、ClaudeのCommonプランではカスタムコネクタが1つまでなので、ベンダーのサーバーを1つずつ追加するとすぐに枠が埋まります。

Awwtomationは、320以上の連携をまとめたホスト型MCPサーバーです。Shopify、HubSpot、GA4、Google Ads、Meta Ads、Klaviyo、QuickBooks、Xeroなどを、1つのURL（`https://app.awwtomation.com/mcp`）から使えます。ディレクトリには載っていないため、Claudeでは「Custom」として表示されます。

| 項目 | 内容 |
|---|---|
| 提供元 | 各ツールの提供元が作ったサーバーではない。認証情報はAwwtomationがAES-256-GCMで暗号化して保管し、Claudeには渡らない |
| 追加方法 | 「カスタマイズ」>「コネクタ」>「+」>「カスタムコネクタを追加」でURLを入力し、OAuthクライアントは「自動登録（DCR）」を選ぶ |
| ツールの数 | 例：HubSpotは600ツールのうち55個、Shopifyは234ツールのうち35個が厳選セット。残りは`hubspot_search_tools`などで検索して使える |
| 書き込み | Commonプランは読み取り専用。有料プランでも、新しい接続はオーナーか管理者が書き込み操作をオンにするまで読み取り専用 |
| 注意点 | 書き込みはClaudeが呼んだ時点で実行され、承認待ちの仕組みはない。ClaudeのCommonプランでは、カスタムコネクタの1枠を使う |

Shopifyでは、公式コネクタがブロックしている`shopify_create_order_refund`や`shopify_cancel_order`もカタログにあります。こうした操作は「常に許可」にせず、毎回内容を確認してから承認してください。

Claude Codeでは次のコマンドで追加し、`/mcp`でawwtomationを選んでサインインします。すべてのプロジェクトで使うなら、`add`の後に`--scope user`を付けます。

```bash
claude mcp add --transport http awwtomation https://app.awwtomation.com/mcp
```

Claudeでの使い方は[ClaudeのMCP連携](/jp/claude-mcp/)、対応ツールは[連携一覧](/jp/mcp-integration/)、たとえばGA4なら[GA4 MCP](/jp/ga4-mcp/)、Shopifyなら[Shopify MCP](/jp/shopify-mcp/)で確認できます。新規アカウントはカード登録不要のStudioプラン14日間トライアルから始まり、プランの違いは[料金ページ](/jp/mcp-pricing/)にまとめています。

## 入れすぎないための選び方

1. **毎日使うツールから選ぶ**：使わないツールの定義も、コンテキストを使います。
2. **同じツールを二重に入れない**：Notionを公式コネクタとAwwtomationの両方でつなぐと、どちらが呼ばれたのかわかりにくくなります。
3. **書き込みのツールがあるかを確かめる**：送信や削除のツールがあるサーバーは、読み取りの運用から始めます。
4. **コネクタが増えたら読み込み方を変える**：有効なコネクタが10個以上あるときは、「ツールアクセス」を「自動」から「オンデマンド」に変えると、Claudeは必要なときだけツールを読み込みます。
5. **結果の大きさに気を付ける**：Claude Codeでは、MCPのツールの出力が1万トークンを超えると警告が出て、既定の上限は2万5,000トークンです。

外部のコンテンツを読み込むサーバーは、プロンプトインジェクションの入口になりえます。対策は[MCPのセキュリティ対策](/jp/blog/mcp-security/)をご覧ください。

## 参考資料

- Claude「Connectors directory」（対応アプリ・開き方・組織での管理）: https://claude.com/docs/connectors/directory
- Claude「Connector verification」（Verified・Community・Custom）: https://claude.com/docs/connectors/verification
- Claudeヘルプセンター「リモートMCPを使用したカスタムコネクタ」（日本語）: https://support.claude.com/ja/articles/11175166
- Claudeヘルプセンター「Get started with custom connectors using remote MCP」: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- Claude CodeのMCPドキュメント（日本語、claude.aiのコネクタ・優先順位・出力の上限）: https://code.claude.com/docs/ja/mcp
- Claudeディレクトリ「Google Drive」: https://claude.com/marketplace/connectors/google-drive
- Claudeディレクトリ「Gmail」: https://claude.com/marketplace/connectors/gmail
- Claudeディレクトリ「Google Calendar」: https://claude.com/marketplace/connectors/google-calendar
- Claude「Microsoft 365 connector」（プラン・アカウントの種類・管理者の同意）: https://claude.com/docs/connectors/microsoft/365
- Slack開発者ドキュメント「Slack MCP server」: https://docs.slack.dev/ai/slack-mcp-server
- Notion「Get started with Notion MCP」（ゲストの扱い）: https://developers.notion.com/guides/mcp/get-started-with-mcp
- Claudeディレクトリ「Atlassian」（権限・削除ツールの既定）: https://claude.com/marketplace/connectors/atlassian
- HubSpot「Claude向けHubSpotコネクター」（対応エディション・必要なClaudeのプラン）: https://www.hubspot.jp/claude/connector
- Claudeディレクトリ「Shopify」: https://claude.com/marketplace/connectors/shopify
- GitHub「Install GitHub MCP Server in Claude Applications」: https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-claude.md
- GitHub MCP Server（リポジトリ）: https://github.com/github/github-mcp-server
- Microsoft「Playwright MCP」: https://github.com/microsoft/playwright-mcp
- Upstash「Context7」: https://github.com/upstash/context7
- Sentry MCP Server: https://mcp.sentry.dev/
- Figma「Guide to the Figma MCP server」（プランと書き込みの条件）: https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server
- Figma「Rate limits and access」: https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/
- Linear「MCP server」: https://linear.app/docs/mcp

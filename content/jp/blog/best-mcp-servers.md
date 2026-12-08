---
title: "おすすめMCPサーバー25選【2026年版】用途別に紹介"
description: "2026年版のおすすめMCPサーバー25選を、開発・業務・EC・マーケティング・AIエージェントの用途別に紹介します。提供元、接続URL、読み取り専用の設定、ゲートウェイの選び方も掲載。"
h1: "おすすめMCPサーバー25選【2026年版】用途別の選び方とゲートウェイ"
slug: "/jp/blog/best-mcp-servers/"
en: "/blog/best-mcp-servers/"
category: "比較・選び方"
primary_keyword: "mcp おすすめ"
secondary_keywords: ["mcpサーバー おすすめ", "mcpサーバー 一覧", "claude code mcp おすすめ", "mcp ゲートウェイ", "awesome-mcp-servers", "mcpサーバー 公式"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "2026年のおすすめMCPサーバーは、ほとんどがベンダー自身が運営する公式サーバーです。開発ならGitHub・Playwright・Context7、業務ならNotion・Slack・HubSpot、ECならShopifyとStripe、マーケティングならKlaviyoとMeta Ads、AIエージェントのWeb調査にはFirecrawlやExaが定番です。多くのツールを1つのURLにまとめたいときだけ、ゲートウェイやホスト型サービスを加えます。"
faq:
  - q: "今おすすめのMCPサーバーはどれですか？"
    a: "開発者向けならGitHub、Playwright、Context7、Chrome DevTools。業務ならNotion、Slack、Atlassian、Linear、HubSpotが公式のホスト型サーバーを提供しています。ECはShopifyとStripe、マーケティングはKlaviyoとMeta Ads、AIエージェントのWeb調査はFirecrawl、Exa、Tavilyが候補です。まずはベンダーが公開している公式サーバーを選ぶのが基本です。"
  - q: "Claude Codeで使うならどのMCPサーバーがおすすめですか？"
    a: "IssueとプルリクエストにはGitHub、最新のライブラリドキュメントにはContext7、実ブラウザでの確認にはPlaywrightかChrome DevToolsから始めるのがおすすめです。本番エラーを扱うならSentry、SupabaseでアプリをつくっているならSupabaseを足します。接続したサーバーのツール定義は入力前からコンテキストを使うので、数は絞りましょう。"
  - q: "公式のMCPサーバーとコミュニティ製はどちらを選ぶべきですか？"
    a: "公式があるなら公式を選びます。ベンダーのAPI変更に追随し、ベンダー自身のサインインを使い、責任の所在がはっきりしているからです。公式がない分野ではコミュニティ製が役立ちますが、メンテナンスが続いているか確認し、コードを読み、読み取り専用から始めてください。"
  - q: "MCPサーバーの公式の一覧はありますか？"
    a: "MCPプロジェクトが運営するMCP Registry（registry.modelcontextprotocol.io）が公式のメタデータ登録先です。公開者はGitHub、DNS、HTTPのいずれかで名前空間の所有を証明するため、誰が公開したかを確かめるのに役立ちます。2026年12月6日時点でまだプレビューで、セキュリティの審査は行っていません。"
  - q: "MCPサーバーは無料で使えますか？"
    a: "公式サーバーの多くは追加料金なしで使えますが、ベンダーのアカウントは必要で、有料機能は有料のままです。利用量で数えるものもあり、FigmaはStarterプランやView・Collabシートでツール呼び出しに上限があり、Zapierは2027年1月5日から成功した呼び出し1回を1タスクとして数えます。オープンソースのローカルサーバーは自分のマシンで無料で動かせます。"
  - q: "MCPサーバーはいくつまで接続してよいですか？"
    a: "思っているより少なくするのが無難です。サーバーごとにツール名と説明がコンテキストに読み込まれるため、10個もつなぐと本来の作業に使える余地が減り、ツールの選び間違いも増えます。毎週使う2〜5個に絞り、残りはオフにして、ツールセットや読み取り専用の設定があれば活用してください。"
---
2026年のおすすめMCPサーバーは、ほとんどがベンダー自身が運営する公式サーバーです。開発ならGitHub・Playwright・Context7、業務ならNotion・Slack・HubSpot、ECならShopifyとStripe、マーケティングならKlaviyoとMeta Ads、AIエージェントのWeb調査にはFirecrawlやExaが定番です。多くのツールを1つのURLにまとめたいときだけ、ゲートウェイやホスト型サービスを加えれば十分です。

1年前のMCPサーバーは、npxで手元に立ち上げる個人プロジェクトが中心でした。今は大手ベンダーの多くが自社でサーバーをホストしており、URLを追加してサインインするだけで、AIアプリから自分のアカウントにアクセスできます。この記事では用途ごとにおすすめのサーバーを紹介し、最後に多くのサーバーを1つのアドレスにまとめるゲートウェイを取り上げます。URL、スター数、プランの制限は、特に断りがない限り2026年12月6日時点の確認です。

## おすすめMCPサーバー25選の一覧

| サーバー | 得意なこと | 公式かコミュニティか | 実行形態 |
|---|---|---|---|
| GitHub | リポジトリ、Issue、プルリクエスト | 公式 | リモートとローカル |
| Playwright | ブラウザの自動操作とテスト | 公式（Microsoft） | ローカル |
| Chrome DevTools | デバッグとパフォーマンス計測 | 公式（Chromeチーム） | ローカル |
| Context7 | コーディング中の最新ライブラリドキュメント | 公式（Upstash） | リモートとローカル |
| Sentry | 本番環境のエラー | 公式 | リモートとローカル |
| Figma | デザインのコンテキストとキャンバス編集 | 公式 | リモートとデスクトップ |
| Supabase | Postgres、ログ、Edge Functions | 公式 | リモート |
| MCP Toolbox for Databases | SQLやNoSQLのデータベース | 公式（Google） | 自前でホスト |
| Notion | ドキュメント、Wiki、データベース | 公式 | リモート |
| Slack | メッセージ、検索、キャンバス | 公式 | リモート |
| Atlassian | Jira、Confluence、Bitbucket | 公式 | リモート |
| Linear | Issueとプロジェクト | 公式 | リモート |
| Google Workspace | Gmail、Drive、Docs、Sheets、Calendar | 公式 | リモート |
| HubSpot | CRMのレコードとマーケティングの下書き | 公式 | リモート |
| Shopify | AIツールからのストアデータ利用 | 公式 | リモート |
| Stripe | 決済、顧客、請求 | 公式 | リモート |
| PayPal | 請求書とPayPalアカウントのデータ | 公式 | リモートとローカル |
| Klaviyo | メールとSMSのマーケティングデータ | 公式 | リモートとローカル |
| Meta Ads | FacebookとInstagramの広告キャンペーン | 公式 | リモート |
| Google Analytics | GA4のレポートとファネル | 公式（Google） | 自前でホスト |
| Canva | デザイン、ブランドキット、書き出し | 公式 | リモート |
| Buffer | SNS投稿の予約 | 公式 | リモート |
| Firecrawl | Webのスクレイピングとクロール | 公式 | リモートとローカル |
| Exa | エージェント向けのWeb検索 | 公式 | リモートとローカル |
| Tavily | 検索、抽出、リサーチ | 公式 | リモートとローカル |

「ローカル」は自分のコンピューターでサーバーを動かす方式、「リモート」はURLを追加してサインインする方式です。違いは英語記事の[リモートとローカルのMCPサーバー比較](/blog/remote-vs-local-mcp-servers/)で詳しく解説しています。

## 選んだ基準

来月も安心して使い続けられるかどうかを軸に、次の4点で選びました。

- **ベンダーが公開していること**：公式サーバーはAPIの変更に追随し、ベンダー自身のサインインを使います。コミュニティ製は、公式がない分野に限って取り上げています。
- **リモートを優先すること**：ホスト型のサーバーは手元で何も動かす必要がなく、Web版のAIアプリでも使えます。ただし、ブラウザ操作のようにローカルのほうが向く仕事もあります。
- **制限が文書化されていること**：認証方式、プランごとの条件、利用量の上限を公開しているものを選びました。
- **実際に使われていること**：オープンソースのものは、スター数と最近のリリースを確認しました。

ただし、スター数は人気の目安であって品質の証明ではありません。契約中のベンダーが出している小さなサーバーのほうが、有名なツールより役に立つこともあります。

## 開発者・Claude Code向けのおすすめ

開発やClaude Codeでの作業には、GitHub、Context7、Playwright、Chrome DevTools、Sentryの5つを軸に、必要に応じてデータベースとFigmaを加える構成が定番です。

### GitHub MCP Server

GitHub公式のサーバーで、リポジトリ、Issue、プルリクエスト、Actionsの読み書きができます。リモート版は`https://api.githubcopilot.com/mcp/`にOAuthで接続でき、ローカル版はDockerイメージで動きます。ツールセットの指定で読み込むツールを絞れ、`--read-only`フラグを付けると書き込み系のツールがすべて外れます。スター数は約35,000で、あらゆるMCPサーバーの中でも特によく使われています。

### Context7

UpstashのContext7は、使っているライブラリのバージョンに合った最新ドキュメントを取り込みます。モデルが古いAPIや存在しないAPIを推測で書くのを防ぐのが狙いです。リモートは`https://mcp.context7.com/mcp`、ローカルは`@upstash/context7-mcp`パッケージで、無料のAPIキーを使うとレート制限が緩みます。

### PlaywrightとChrome DevTools

MicrosoftのPlaywright MCPは実際のブラウザを操作し、ページをスクリーンショットではなくアクセシビリティのスナップショットで読み取るため、応答が軽くなります。Chrome DevTools MCPはデバッグに強く、パフォーマンスのトレース、ネットワークリクエスト、コンソールのエラーまで確認できます。

注意点として、PlaywrightのREADMEは、コーディングエージェントにはトークン消費の少ないCLIとスキルの組み合わせのほうが向く場合があると案内しています。ブラウザの状態を保ったまま操作を続けたい場面では、MCPサーバーが向いています。

### Sentry、Figma

Sentryのホスト型サーバーは`https://mcp.sentry.dev/mcp`にOAuthで接続し、1つの組織に範囲を絞ることもできます。エラーの検索、Issueの振り分け、パフォーマンスデータの確認に使えます。

Figmaのサーバーは、フレームの裏にあるデザインのコンテキストをモデルに渡します。キャンバスへの書き込みには有料プランと編集権限が必要で、StarterプランやView・Collabシートではツール呼び出しが月20回までです。

Claude Codeでの使い方の例です。

> Issue #482を読んで、Safariで日付ピッカーが崩れる箇所を探して。Playwrightで再現してから、修正のドラフトのプルリクエストを作って。

## データベース向けのおすすめ

Supabaseのドキュメントは、AIアプリを本番データにつながないよう勧めています。どうしてもつなぐ場合は、読み取り専用モードと対象プロジェクトの限定が前提です。この考え方は、ここで挙げるすべてのサーバーに当てはまります。

- **Supabase**：`https://mcp.supabase.com/mcp`でSQLの実行、テーブルの一覧、ログの確認ができます。`read_only=true`を付けると読み取り専用のPostgresユーザーで実行され、`project_ref`で1つのプロジェクトに限定できます。まずこの2つを設定しましょう。
- **MongoDB MCP Server**：スキーマの調査、クエリや集計の実行、Atlasクラスターの管理ができます。自分で動かすローカル版と、MongoDBがホストするAtlas専用版があります（2026年10月の確認）。
- **MCP Toolbox for Databases**：Googleのオープンソースのサーバーで、Postgres、MySQL、SQL Server、MongoDB、Snowflake、BigQueryなどに対応します。自分でホストする必要があります。MCPプロジェクトのリファレンス版PostgreSQLサーバーはアーカイブ済みなので、素のPostgresならこちらが現実的な選択肢です。

## 業務チーム向けのおすすめ

業務チームには、Notion、Slack、Atlassian、Linear、Google Workspace、HubSpotのホスト型サーバーがおすすめです。OAuthでサインインするだけで、手元で何かを動かす必要がありません。

| サーバー | 接続先 | できること・注意点 |
|---|---|---|
| Notion | `https://mcp.notion.com/mcp` | ページとデータベースの検索・編集。以前のオープンソース版は積極的なメンテナンスが終わっている |
| Slack | `https://mcp.slack.com/mcp` | メッセージとファイルの検索、メッセージの読み書き、キャンバス。使えるのはMarketplaceのアプリと社内アプリだけで、クライアントは管理者が承認する |
| Atlassian | `https://mcp.atlassian.com/v2/mcp` | Jira、Confluence、Jira Service Management、Bitbucket、Loom。各ユーザーの既存の権限の範囲で動く |
| Linear | `https://mcp.linear.app/mcp` | Issueとプロジェクト。読み取り専用のエンドポイント`/mcp/readonly`もある |
| Google Workspace | Googleのリモートサーバー群 | Gmail、Drive、Docs、Sheets、Calendarなど。Google CloudのプロジェクトとOAuthクライアントの設定が必要 |
| HubSpot | `https://mcp.hubspot.com` | CRMレコードの読み書きと、ランディングページ・ブログ記事・マーケティングメールの下書き。すべてのHubSpotシートに含まれる |
| Salesforce | ホスト型MCPサーバー | 2026年4月にEnterprise Edition以上で一般提供。管理者が有効にする必要がある |

Google Workspaceのサーバーは、2026年10月の確認時点ではDeveloper Previewの段階でした。設定が負担なら、Gmail・Calendar・Docs・Sheets・Driveなどに対応したコミュニティ製のサーバーもありますが、Googleの公式サポートはありません。

業務での使い方の例です。

> 今週更新された「billing」タグのJiraチケットを要約して、経理チャンネルに3行の報告を投稿して。

### 公式サーバーがないツールや、複数のクライアントを扱う場合

業務ツールの中には、まだ公式サーバーがないものも多くあります。また、代理店のように同じツールを複数のクライアント分つなぎたい場合もあります。こうした穴を埋めるのがホスト型サービスです。詳しくは後半の「Awwtomationが向いているケース」で説明します。

## EC向けのおすすめ

ECでは、ストアのデータにShopify、決済にStripeが基本です。PayPal、Square、WooCommerceで決済やストアを運営しているなら、それぞれのサーバーを加えます。

- **Shopify**：ストアをClaude、ChatGPT、Gemini、CopilotなどのAIツールにつなげます。AIツールの側からインストールし、1回につき1ストア、読み取り専用か書き込みありかを選んで接続します。Claude用のコネクタは、注文の返金やキャンセルには対応していません（2026年10月の確認）。開発者向けには、サインイン不要でドキュメントを提供するローカルのDev MCPもあります。
- **Stripe**：`https://mcp.stripe.com`にOAuthかエージェント用のAPIキーで接続し、Stripeのオブジェクトを読み書きします。返金や送金などお金が動く操作は、実行前に人の確認を求めます。2027年1月11日からは、フルアクセスのシークレットキーと、Agentタグのない制限付きキーを受け付けなくなります。
- **PayPal**：ホスト型、ローカル、サンドボックスの選択肢があります。
- **Square**：`https://mcp.squareup.com/mcp`でベータ版のリモートサーバーを提供しており、本番データにのみ接続します。サンドボックスで試すならローカル版を使います。
- **WooCommerce**：WordPress Abilities APIを通じて商品と注文の操作を公開しています。自社サイト上で動く開発者プレビューです。
- **Amazon Ads**：有効なAPI認証情報を持つパートナー向けに、オープンベータでMCPサーバーを提供しています。

複数のストアを持つ場合は注意が必要です。Shopifyのストアが3つなら接続も3つになり、プロンプトのたびにどのストアかを指定する必要があります。

> 今月のStripeの返金と、Shopifyで返品扱いになった注文を突き合わせて、片方にしかない注文を一覧にして。

## マーケティング・SNS向けのおすすめ

マーケティングとSNSでは、メールとSMSにKlaviyo、広告にMeta Ads、アクセス解析にGoogle Analytics、デザインにCanva、投稿の予約にBufferが中心です。

- **Klaviyo**：`https://mcp.klaviyo.com/mcp`でキャンペーンとフローの成果を確認し、新しいキャンペーンの下書きもできます。`?read-only=true`を付けると書き込みツールが外れます。接続できるのはOwner、Admin、Managerのロールだけです。
- **Meta Ads**：`https://mcp.facebook.com/ads`で、キャンペーン・広告セット・広告の作成と編集、レポートの取得、カタログの管理ができます。サインインはFacebook Login for Businessで、開発者アプリは不要です。
- **Google Analytics**：Google公式のオープンソースのサーバーで、レポート、ファネル、コンバージョン、リアルタイムのツールがあります。自分でホストし、`--allow-write`を渡さない限り書き込みツールはオフのままです。
- **Google Ads**：GAQLでアカウントを読み取る公式サーバーです。数少ない書き込みは2段階で確認します。
- **Canva**：デザインの作成・編集・検索・書き出しと、ブランドキットの読み取りができます。
- **Buffer**：`https://mcp.buffer.com/mcp`で、各チャネルへの投稿の下書き・編集・予約ができます。SNS向けのMCPサーバーの中では最も実用的ですが、`create_post`はすぐに公開されることがあり、`delete_post`は元に戻せない点に注意してください。

順位、被リンク、Search Consoleのデータについては、英語記事の[おすすめのSEO MCPサーバー](/blog/best-seo-mcp-servers/)で別に紹介しています。

> 先週のMeta Adsの広告費をキャンペーン別に出して、GA4の有料SNS経由のセッションと突き合わせて。セッション単価がいちばん高いキャンペーン向けに、Bufferの投稿を3本下書きして。

## AIエージェント向けのおすすめ（Web検索・スクレイピング）

AIエージェントに最新のWeb情報を渡すなら、スクレイピングにFirecrawl、検索にExaとTavily、独自のインデックスにBrave Searchが向いています。

- **Firecrawl**：`https://mcp.firecrawl.dev/v2/mcp`で、レート制限つきながらAPIキーなしでスクレイピング、検索、解析ができます。クロール、マップ、エージェントのツールにはキーが必要です。
- **Exa**：`https://mcp.exa.ai/mcp`で、無料のレート制限内ならキーなしで検索と取得ができます。エージェントのツールにはOAuthかキーが必要です。
- **Tavily**：`https://mcp.tavily.com/mcp/`で、検索と抽出に加えてクロール、マップ、多段階のリサーチができます。検索と抽出はキーなしでも動きます。
- **Brave Search**：ローカルで動き、Web・ニュース・画像・動画・地域情報を検索できます。APIキーが必要です。

Fetch、Filesystem、Git、MemoryといったMCPプロジェクトのリファレンスサーバーは、プロジェクト自身が本番向けではない参考実装と位置づけています。GitHub、Slack、Postgres向けなどの古いリファレンス版はアーカイブされているので、ベンダー版を使いましょう。

> 中小企業向けの請求書ツール大手5社の料金ページを読んで、プラン・価格・トライアル条件をリンクつきの表にまとめて。

## 複数のサーバーをまとめるMCPゲートウェイ

ゲートウェイは、AIアプリと多数のMCPサーバー（またはAPI）の間に立つ中継役です。アドレス、認証情報の置き場所、アクセスのルールを1か所にまとめられます。どれがよいかは、どこで動かしたいかで決まります。

```
AIアプリ → ゲートウェイ → 多数のMCPサーバーやAPI
```

| ゲートウェイ | 動く場所 | 向いている用途 | 課金の仕組み |
|---|---|---|---|
| Docker MCP Gateway | 自分のマシンのコンテナ | ローカルサーバーを隔離して動かす | 無料、オープンソース |
| IBM ContextForge | 自前でホスト | MCP、A2A、RESTを1つのエンドポイントに集約 | 無料、オープンソース |
| Microsoft MCP Gateway | 自前でホスト（Kubernetes） | Entra IDのロールを使うAzureのチーム | 無料、オープンソース |
| Zapier MCP | ホスト型 | Zapierのアクションで多数のSaaSにつなぐ | 2027年1月5日から成功した呼び出し1回につき1タスク |
| Composio | ホスト型 | 認証を任せたいエージェント開発者 | 無料プランで月10,000回のツール呼び出し |
| Pipedream MCP | ホスト型 | 3,000以上のアプリを使いたい開発者 | 個人利用は無料、開発者向けはConnect |
| Mintive（旧MintMCP） | ホスト型 | 承認済みサーバーと監査ログが必要な企業 | 要問い合わせ |

注意点として、Microsoftのゲートウェイはクライアントとアダプターに2026-07-28のMCPを求めますが、まだ対応していないクライアントも多くあります。ゲートウェイ、ホスト型サービス、自前運用のどれにするか迷っている場合は、英語記事の[MCPプロバイダーの選び方](/blog/how-to-choose-an-mcp-provider/)が参考になります。

## サーバーを探すときに使える一覧とレジストリ

この記事にないサーバーを探すときは、手作業でまとめられた一覧で探し、公式のレジストリで公開者を確かめる、という使い分けが便利です。

- **punkpeye/awesome-mcp-servers**：最大規模の手作業の一覧で、2026年12月6日時点のスター数は約98,900です。カテゴリ、公式かどうか、言語、ローカルかクラウドかで分類され、Glamaに同期したWeb版もあります。
- **wong2/awesome-mcp-servers**：Reference、Official、Communityに分かれた小さめの一覧です。現在はプルリクエストを受け付けておらず、新しいサーバーはmcpservers.orgに案内しています。
- **MCP Registry**：registry.modelcontextprotocol.ioでサーバーのメタデータを管理し、公開者はGitHub、DNS、HTTPのいずれかで名前空間の所有を証明します。まだプレビューで、データがリセットされる可能性があると注意書きがあります。
- **GitHub MCP Registry**：github.com/mcpに2026年12月6日時点で1,142のサーバーが並び、スター数と活動量で並べ替えられ、VS Codeにワンクリックで追加できます。

どれもコードのセキュリティ審査はしていません。Glama、PulseMCP、mcp.so、Smitheryなどの比較は、英語記事の[MCPサーバーディレクトリの比較](/blog/mcp-server-directory-comparison/)にまとめています。

## MCPサーバー選びでよくある失敗

いちばん多い失敗は、一度にたくさんのサーバーをつなぎすぎることです。

- **ツールが多すぎる**：サーバーを足すたびに、ツールの定義がコンテキストに積み上がります。ある量を超えると、モデルの動きが遅くなり、ツールの選び間違いが増えます。詳しくは英語記事の[MCPのトークン上限](/blog/mcp-token-limits/)をご覧ください。
- **初日から書き込みを許可する**：読み取り専用の設定がある場合は、まずそれを使います。GitHubの`--read-only`、Linearの`/mcp/readonly`、Klaviyoの`?read-only=true`、Supabaseの`read_only=true`などです。
- **更新が止まったコミュニティ版を使う**：Notion、Slack、GitHubの古いサーバーは今も検索結果に出てきます。公開者と最終リリースを確認しましょう。
- **期限のないトークンを使う**：可能ならOAuthでサインインする方式を選びます。Stripeはすでにフルアクセスのキーを段階的に廃止しています。ほかの注意点は[MCPのセキュリティ対策](/jp/blog/mcp-security/)にまとめています。
- **従量課金に気づかない**：サーバーやゲートウェイによっては、ツールの呼び出しをプランの利用量として数えます。

## Awwtomationが向いているケース、向いていないケース

Awwtomation MCPはこのサイトの運営元のサービスです。ベンダー自身のサーバーではないので、上の25選には入れていません。その前提で読んでください。

Awwtomationは業務ツール向けのホスト型MCPサービスで、Shopify、Klaviyo、Meta Ads、GA4、Xero、QuickBooks、HubSpotなど320以上のツールを1つのURL（`https://app.awwtomation.com/mcp`）にまとめています。よく一緒に使われるツールはセットにしており、たとえば[Analytics & SEOのセット](/mcp-servers/analytics-seo/)では、GA4、Google Search Console、Ahrefs、Semrush、Microsoft Clarityを同じURLから使えます。

**Awwtomationが向いているケース**

- 同じツールで複数のアカウントを扱う場合。クライアントやブランドごとにワークスペースを分けられます（同じツールの別アカウントはワークスペースを分けて接続し、有料プランが必要です）。
- 10個のツールを別々に設定するより、1回のサインインと共通のアクセス管理で済ませたい場合。オーナーか管理者が、チームメンバーと接続ごとに「アクセスなし」「読み取り」「読み取りと書き込み」を設定できます。
- 厳選されたツールより広くAPIを使いたい場合。たとえばHubSpotは600ツール、QuickBooksは133ツールに対応し、`hubspot_search_tools`や`hubspot_raw_operation`などの補助ツールから必要な操作を呼び出せます。
- 呼び出し回数を気にせず使いたい場合。ツールの呼び出しは従量課金されません。

**ベンダー公式のサーバーが向いているケース**

- 使うツールもアカウントも1つで、そのサーバーのツールで用が足りる場合。ClaudeでShopifyのストアを1つだけ使う、といったケースです。
- 危険な書き込みに、人の承認ステップを挟みたい場合。Stripeのサーバーにはこの仕組みがあります。Awwtomationには書き込みを保留して承認に回す仕組みはなく、書き込みが許可された接続では、モデルが呼び出した時点で実行されます。
- すべてのベンダーにSOC 2レポートを求める場合。AwwtomationはSOC 2レポートを公開していません。

また、Awwtomationはブラウザ操作、ローカルファイルの読み取り、ライブラリドキュメントの取得には対応していません。ワークフロービルダーやエージェントSDKでもなく、対応ツールの数はZapier、Composio、Pipedreamより少なめです。それらが必要なら、上で紹介したサーバーを使ってください。比較は英語記事の[AwwtomationとZapier MCPの比較](/compare/awwtomation-vs-zapier-mcp/)でも確認できます。

## 自社に合ったMCPサーバーの始め方

毎日使うツールの公式サーバーを2〜3個つなぎ、1週間は読み取り専用で使ってみて、実際の作業で必要になったものだけを足していく、という進め方がおすすめです。

1. **毎日使うツールから始める**：つないだサーバーはどれもコンテキストを消費します。
2. **公開者を確認する**：リポジトリの所有者やベンダーのドキュメントで、誰が出しているかを確かめます。
3. **SaaSにはOAuthのリモートサーバーを選ぶ**：ノートPCの設定ファイルにAPIキーを置かずに済みます。
4. **読み取り専用の設定を使う**：書き込みは回答が信頼できると確認してからにします。
5. **コミュニティ製はリリース履歴を見る**：最後のリリースが1年前なら、APIが変わったときに追随できない可能性があります。

使っているツールの大半が業務SaaSなら、ホスト型サービスを使うと十数回のサインインを1回にまとめられます。AwwtomationのFreeプランは読み取り専用の接続が2つまで無料で、有料プランは$39/月からです。有料プランでは、接続ごとにオーナーか管理者が書き込みをオンにします。新規アカウントはStudioプランの14日間無料トライアルから始まり、カードの登録は不要です。すべてのプランですべての連携を使えます。詳しくは[料金プラン](/jp/mcp-pricing/)と[連携一覧](/jp/mcp-integration/)をご覧ください。Claudeで使う場合の候補は[Claudeにおすすめのコネクタ・MCPサーバー](/jp/blog/best-mcp-servers-for-claude/)でも紹介しています。

## 参考資料

- GitHub MCP Server: https://github.com/github/github-mcp-server
- Playwright MCP: https://github.com/microsoft/playwright-mcp
- Chrome DevTools MCP: https://github.com/ChromeDevTools/chrome-devtools-mcp
- Context7: https://github.com/upstash/context7
- Sentry MCP: https://mcp.sentry.dev/
- Figma MCPサーバーのガイド: https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server
- Supabase MCP: https://supabase.com/docs/guides/getting-started/mcp
- MongoDB MCP Serverの概要: https://www.mongodb.com/docs/mcp-server/overview/
- Google MCP Toolbox for Databases: https://github.com/googleapis/mcp-toolbox
- MCPリファレンスサーバー: https://github.com/modelcontextprotocol/servers
- Notion MCP: https://developers.notion.com/docs/mcp
- Slack MCPサーバー: https://docs.slack.dev/ai/mcp-server/
- Atlassianリモートサーバーのはじめ方: https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/
- Linear MCP: https://linear.app/docs/mcp
- Google Workspace MCPサーバー: https://developers.google.com/workspace/guides/configure-mcp-servers
- HubSpot MCP: https://developers.hubspot.com/mcp
- Salesforceのホスト型MCPサーバー: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide
- Shopify、AIツールへのアクセス許可: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/authorizing-access
- Shopify、Claude用コネクタ: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude
- Shopify Dev MCP: https://shopify.dev/docs/apps/build/devmcp
- Stripe MCP: https://docs.stripe.com/mcp
- PayPal MCPサーバー: https://developer.paypal.com/ai-tools/mcp-server
- Square MCP: https://developer.squareup.com/docs/mcp
- WooCommerce MCP: https://developer.woocommerce.com/docs/features/mcp/
- Amazon Ads MCPサーバーのオープンベータ: https://advertising.amazon.com/en-us/library/news/amazon-ads-mcp-server-open-beta/
- Klaviyo MCPサーバー: https://developers.klaviyo.com/en/docs/klaviyo_mcp_server
- Meta Ads MCPサーバー: https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview
- Google Ads MCP: https://github.com/googleads/google-ads-mcp
- Google Analytics MCP: https://github.com/googleanalytics/google-analytics-mcp
- Canva MCP: https://canva.dev/docs/mcp/
- Buffer MCP: https://developers.buffer.com/guides/integrations/mcp.html
- Firecrawl MCP Server: https://github.com/firecrawl/firecrawl-mcp-server
- Exa MCP: https://exa.ai/docs/reference/exa-mcp
- Tavily MCP: https://docs.tavily.com/documentation/mcp
- Brave Search MCP Server: https://github.com/brave/brave-search-mcp-server
- Docker MCP Gateway: https://github.com/docker/mcp-gateway
- Microsoft MCP Gateway: https://github.com/microsoft/mcp-gateway
- IBM ContextForge: https://github.com/IBM/mcp-context-forge
- Zapier MCPの利用量: https://docs.zapier.com/mcp/features/usage
- Composioの料金: https://composio.dev/pricing
- Pipedream MCP: https://pipedream.com/docs/connect/mcp
- Mintive: https://www.mintive.com/
- punkpeye/awesome-mcp-servers: https://github.com/punkpeye/awesome-mcp-servers
- wong2/awesome-mcp-servers: https://github.com/wong2/awesome-mcp-servers
- MCP Registry: https://modelcontextprotocol.io/registry/about
- GitHub MCP Registry: https://github.com/mcp

---
title: "ClaudeでMCPを設定する方法：コネクタの追加手順を解説"
description: "ClaudeのMCP設定は「カスタマイズ > コネクタ」から行います。ディレクトリのコネクタ、ベンダーのMCPサーバー、ホスト型MCPのURLの3つの方法と、プランごとの制限を手順つきで解説します。"
h1: "ClaudeでMCPを設定してビジネスツールにつなぐ方法"
slug: "/jp/blog/claude-mcp-setup/"
en: "/blog/how-to-connect-claude-to-business-tools/"
category: "使い方"
primary_keyword: "claude mcp 設定"
secondary_keywords: ["claude mcp", "claude コネクタ", "claude カスタムコネクタ", "claude desktop mcp", "claude mcp 追加", "claude microsoft ads"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "ClaudeでMCPを使うには、「カスタマイズ > コネクタ」を開き、ディレクトリのコネクタを追加するか、「カスタムコネクタを追加」からリモートMCPサーバーのURLを入力します。カスタムコネクタはFreeを含むすべてのプランで使え、Freeは1つまでです。ホスト型のURLなら、その1枠で多くのツールにつなげます。"
faq:
  - q: "Claudeにカスタムコネクタを追加するには？"
    a: "「カスタマイズ > コネクタ」を開き、「+」から「カスタムコネクタを追加」を選びます。リモートMCPサーバーのURLを入力して「続行」を押し、名前とサインイン方法を確認したら「追加」を押します。TeamとEnterpriseでは、オーナーが「組織設定 > コネクタ」で追加し、メンバーは自分のアカウントで接続します。"
  - q: "Claudeの無料プランでMCPは使えますか？"
    a: "使えます。Anthropicによると、カスタムコネクタはFree・Pro・Max・Ultra・Team・Enterpriseで利用でき、Freeは1つまでです。ディレクトリに掲載されたコネクタは、この上限とは別にすべてのユーザーが使えます。複数のツールを1つのURLにまとめたホスト型サーバーなら、Freeの1枠でも多くのツールにつなげます。"
  - q: "Claude DesktopにMCPサーバーを追加するには？"
    a: "リモートサーバーは「カスタマイズ > コネクタ」からカスタムコネクタとして追加すれば、Desktop・Web・モバイルのすべてで使えます。ローカルサーバーは、デスクトップ拡張機能を入れるか、claude_desktop_config.jsonに書き加えます。ローカルサーバーは自分の権限でパソコン上で動き、Desktopでしか使えません。"
  - q: "ClaudeをMicrosoft Adsにつなぐには？"
    a: "Microsoft公式のMicrosoft Advertising MCPサーバーをカスタムコネクタとして追加するか、Microsoft Adsを含むホスト型のMCP URLを使います。公式サーバーを使う場合は、Microsoft Entra IDにアプリを登録し、ClaudeのコールバックURLをリダイレクトURIに加え、そのアプリのクライアントIDを「独自のOAuthクライアント」として入力します。"
  - q: "ClaudeはlocalhostやプライベートネットワークのMCPサーバーに接続できますか？"
    a: "コネクタとしてはできません。ClaudeはAnthropicのクラウドからコネクタに接続するため、サーバーはHTTPSで公開インターネットから届く必要があります。ファイアウォールでAnthropicのIPアドレス範囲を許可する方法があり、Enterpriseではリサーチプレビューのトンネル機能も使えます。手元のサーバーには、Claude Desktopのローカルサーバー機能かClaude Codeを使ってください。"
  - q: "カスタムコネクタのサインイン設定を変更できないのはなぜですか？"
    a: "Claudeでは、追加したあとのカスタムコネクタの認証設定を編集できない仕様です。OAuthクライアントの種類などを変えたいときは、コネクタをいったん削除し、新しい設定で追加し直してください。Claudeが「Detected」と表示した選択肢は、サーバーのドキュメントに別の指示がない限りそのまま使います。"
---
ClaudeでMCPを設定するには、「カスタマイズ > コネクタ」を開き、Anthropicのディレクトリにあるコネクタを追加するか、「カスタムコネクタを追加」からリモートMCPサーバーのURLを入力します。カスタムコネクタはFreeを含むClaudeのすべてのプランで使え、Freeでは1つまでです。複数のツールをまとめたホスト型のURLを使えば、その1枠で多くの業務ツールにつなげます。

コネクタを有効にすると、「先週の広告費は？」「昨日の未発送の注文は？」と聞くだけで、Claudeが数字を取りに行きます。悩みどころは、どの方法でつなぐかです。プランの制限、サインインの方式、準備の手間が方法ごとに違うため、この記事では3つの方法を比べながら手順を説明します。プランとメニューの内容は、2026年12月時点のAnthropicのヘルプセンターとドキュメントで確認しています。

## Claudeのコネクタ（MCPコネクタ）とは

Claudeのコネクタとは、Claudeのアカウントに追加したリモートMCPサーバーのことです。追加すると、どのチャットからでもそのサーバーのツールを呼び出せます。MCP（Model Context Protocol）そのものについては[MCPとは](/jp/blog/what-is-mcp/)で解説しています。

コネクタへのリクエストは、必ず次の経路を通ります。

```
Claude（Web・Desktop・モバイル） → Anthropicのクラウド → リモートMCPサーバー → ツールのAPI
```

この経路から、押さえておくべき点が2つあります。

- **サーバーは公開されている必要がある**：ClaudeはあなたのPCからではなく、Anthropicのクラウドから接続します。サーバーには443番ポートのHTTPSアドレスが必要で、localhostのURLは使えません。Claude DesktopやCoworkを使っている場合も同じです。
- **コネクタはアカウントについてくる**：リモートのコネクタはClaudeのアカウント経由で仲介されるため、claude.ai、Claude Desktop、Cowork、モバイルアプリで共通です。WebやDesktopで設定したコネクタは、次にログインしたときにiOS・Androidアプリにも表示されます。モバイルからの追加はベータ版のため、カスタムコネクタはWebかDesktopで追加するようAnthropicは案内しています。

## Claudeをビジネスツールにつなぐ3つの方法

方法は、ディレクトリのコネクタ、ベンダーのMCPサーバーをカスタムコネクタとして追加、多くのツールを1つにまとめたホスト型URLの3つです。

| 比べる点 | ディレクトリのコネクタ | ベンダーのサーバー（カスタムコネクタ） | ホスト型のURL1つ |
|---|---|---|---|
| 追加する場所 | 「カスタマイズ > コネクタ」のディレクトリ | 「カスタマイズ > コネクタ」の「カスタムコネクタを追加」 | 「カスタマイズ > コネクタ」の「カスタムコネクタを追加」 |
| サーバーを運営する人 | 多くはベンダー | ベンダー | ホスティング事業者 |
| サインイン | 「接続」を押してベンダーにサインイン | ベンダーのサーバーしだい。自分でOAuthアプリを用意することもある | 事業者に1回サインインし、使う接続を選ぶ |
| Freeのカスタムコネクタ枠（1つ）を使うか | 使わない | 使う（ベンダーごとに1つ） | 使う（背後の全ツールで1つ） |
| 向いているケース | 人気のツールを1〜2個使う | ディレクトリにない公式サーバーを使う | 多くのツールや、コネクタが掲載されていないツールを使う |

ツールがディレクトリにあり、そのコネクタで用が足りるなら、まずディレクトリを使うのがおすすめです。手間が最も少なく、Freeのカスタムコネクタ枠も空いたままにできます。それ以外の場合はカスタムコネクタを使います。

## カスタムコネクタが使えるClaudeのプラン

カスタムコネクタはすべてのプランで使えますが、Freeは1つまでで、TeamとEnterpriseではオーナーが組織全体のために追加します。

| プラン | カスタムコネクタ | 追加する人 |
|---|---|---|
| Free | 1つまで | 自分 |
| Pro・Max・Ultra | 利用可（上限の記載なし） | 自分 |
| Team | 利用可 | オーナーまたはプライマリオーナー（「組織設定 > コネクタ」） |
| Enterprise | 利用可 | オーナー、プライマリオーナー、またはその権限を与えられたカスタムロール |

TeamとEnterpriseのメンバーは、自分でURLを入力しません。「カスタム」のラベルがついたコネクタを見つけて「接続」を押し、自分のアカウントでサインインします。

サインイン設定には、つまずきやすい点がいくつかあります。

- Claudeはサーバーの設定を読み取り、サインイン方式の選択肢に「Detected」と表示します。サーバーのドキュメントに別の指示がなければ、その選択肢のままにします。
- OAuthのとき、Claudeが自分を名乗る方法は3つあります。公開済みの身元情報を使う「CIMD」、自動で登録する「DCR」、そして自分で用意した「独自のOAuthクライアント」です。ベンダーからクライアントID（場合によってはシークレットも）を渡されたときは、独自のOAuthクライアントを選びます。
- 追加したあとでサインイン設定は編集できません。変えたいときは、削除してから追加し直します。
- URLが`/sse`で終わると、Claudeは古いSSEトランスポートで接続します。サーバーにStreamable HTTPのエンドポイントがあれば、そちらを使いましょう。
- ファイアウォールの内側にあるサーバーは、AnthropicのIPアドレス範囲を許可リストに入れる必要があります。Enterpriseでは、プライベートネットワーク向けのMCPトンネル（リサーチプレビュー）も申請できます。

## 方法1：ディレクトリからコネクタを追加する

使いたいツールがディレクトリに掲載されているなら、この方法がいちばん手軽です。ShopifyとHubSpotはどちらも掲載されています。

1. 「カスタマイズ」>「コネクタ」を開きます。デスクトップアプリでは「カスタマイズ」はサイドバーにあります。
2. 「コネクタ」の横の「+」からディレクトリを開きます。Anthropicのドキュメントでは、この画面を「Discover」と呼んでいます。
3. コネクタを選び、「接続」を押します。コネクタによっては「インストール」や「Connect to Claude」と表示されます。
4. ツールにサインインし、求められたアクセスを承認します。
5. チャット画面の入力欄にある「+」から「コネクタ」を開き、そのコネクタをオンにします。

TeamとEnterpriseでは、先にオーナーが「組織設定」>「コネクタ」で「コネクタを参照」を押し、コネクタを選んで「チームに追加」を押します。そのあと各メンバーが自分のアカウントを接続します。

### ShopifyとHubSpotの公式コネクタでできること

| コネクタ | できること | 制限 |
|---|---|---|
| Shopify | 商品・コレクションの作成と更新、在庫数の設定、割引率で指定する割引コードの作成。注文・顧客・ストア分析の読み取り | 書き込みを承認しても、返金とキャンセルはブロックされる。動くのは接続中のストアで、自分が所有する別のストアに切り替えられる |
| HubSpot | コンタクト・会社・取引・チケットの読み書き。メモ・通話・ミーティング・タスク・メールの記録 | HubSpotはすべてのプランで利用可。Claude側は有料プラン（Pro・Max・Team・Enterprise）が必要 |

必要なツールが1つだけで、公式コネクタで用が足りるなら、ここで設定は終わりです。

## 方法2：ベンダーのMCPサーバーをURLで追加する

ディレクトリには載っていないが公式のリモートMCPサーバーがある場合や、ベンダーが自分でOAuthクライアントを用意する前提にしている場合は、この方法を使います。

### Free・Pro・Max・Ultraでの手順

1. ベンダーの開発者向けドキュメントでサーバーのURLを確認します。OAuthクライアントが必要なら、先に作っておきます。ClaudeのリダイレクトURL（コールバックURL）は`https://claude.ai/api/mcp/auth_callback`です。
2. Claudeで「カスタマイズ」>「コネクタ」を開き、「+」から「カスタムコネクタを追加」を選びます。
3. ドキュメントのとおりにURLを入力し、「続行」を押します。Claudeが入れた名前を確認します。
4. 「サインイン方法」でClaudeが検出した選択肢を確認します。ベンダーからクライアントIDとシークレットを受け取っているなら、「OAuth」のまま、OAuthクライアントで「独自のOAuthクライアント」を選んで入力します。
5. 「追加」を押し、ツールにサインインします。

Anthropicのドキュメントによると、このダイアログには複数のバージョンがあり、項目名が少しずつ違います。最後の選択肢が「独自のOAuthクライアントを使用」と表示される版もあります。

TeamとEnterpriseでは、オーナーが「組織設定」>「コネクタ」で「追加」、「カスタム」、「Web」の順に選んでサーバーを登録します。メンバーは「カスタマイズ」>「コネクタ」で「カスタム」ラベルのついたコネクタを探し、「接続」を押します。

### 例：Microsoft AdsをClaudeにつなぐ

Microsoftは2026年6月にMicrosoft Advertising MCPサーバーを発表しました。製品ページでは対応クライアントとしてClaude、ChatGPT、Copilotが挙げられており、サーバーのURLは`https://partner.api.bingads.microsoft.com/ext/mcp/vnext`です。

2026年10月20日に更新されたMicrosoftのセットアップガイドでは、Claudeの利用者に先にAzure側の作業を求めています。Azure CLIでMicrosoft Entra IDにアプリを登録し、ClaudeのコールバックURLをリダイレクトURIとして追加します。そのうえで、Claudeでコネクタを追加するときにOAuthクライアントとして「独自のOAuthクライアント」を選び、そのアプリのクライアントIDを入力します。職場のMicrosoftアカウントでも個人のアカウントでもサインインできます。

2026年12月3日に更新された活用例のガイドは、レポートと分析に絞った内容です。成果のまとめ、キーワードとオーディエンスの見直し、異常値のチェック、変更履歴、Google Adsとの比較などが載っていますが、キャンペーンを編集するシナリオはありません。

| 比べる点 | Microsoftの公式サーバー | ホスト型のMCP URL |
|---|---|---|
| 運営 | Microsoft | ホスティング事業者 |
| Claude側の準備 | 自分のEntraアプリとOAuthクライアントID | 全ツールで共有するカスタムコネクタ1つ |
| 同じコネクタでほかの広告媒体も扱えるか | 扱えない | Google AdsやMeta Adsなども扱える |
| キャンペーンの編集 | ドキュメントはレポートと分析が中心 | 事業者とプランしだい |
| Claude Freeの枠 | カスタムコネクタ1枠を使う | 全ツールで同じ1枠を使う |

ホスト型でもMicrosoft側の準備がなくなるわけではありません。何が必要かは[Microsoft AdsのMCPサーバー](/mcp-servers/microsoft-ads/)のページで確認できます。Microsoft Adsのデータに向いた質問の例です。

> 直近30日のMicrosoft AdsとGoogle Adsの広告費、クリック数、コンバージョン数を比べて、コンバージョン単価を横に並べて。

> 先週50ドル以上使ったのにコンバージョンがゼロだったMicrosoft Adsのキーワードを一覧にして。

この方法の弱点は、同じ作業の繰り返しになることです。ベンダーごとに別のコネクタになり、サインインもツールの一覧も別々で、Claude Freeでは1つしか追加できません。

## 方法3：ホスト型MCPのURLを1つ追加する（Awwtomation）

ホスト型の事業者は、MCPサーバーを運用し、各ツールの認証情報を保管します。Awwtomation MCPでは、接続したツールがすべて`https://app.awwtomation.com/mcp`という1つのURLから提供され、自分でデプロイしたり動かし続けたりするものはありません。

1. Awwtomationのアカウントを作り、[連携一覧](/jp/mcp-integration/)から各ツールを一度だけ接続します。必要なものはツールのAPIによって異なります。[Shopify](/jp/shopify-mcp/)はShopify Dev Dashboardで作ったアプリのクライアントIDとシークレット、[HubSpot](/jp/hubspot-mcp/)はService Key、[Klaviyo](/jp/klaviyo-mcp/)はプライベートAPIキーです。
2. Claudeで「カスタマイズ」>「コネクタ」を開き、「+」から「カスタムコネクタを追加」を選びます。TeamとEnterpriseでは、オーナーが「組織設定」>「コネクタ」で一度だけ追加します。
3. `https://app.awwtomation.com/mcp`を表示どおりに入力して「続行」を押し、Claudeが入れた名前を確認します。
4. サインイン方法は「OAuth」のままにし、OAuthクライアントは「Automatic registration (DCR)」（日本語表示では「自動登録（DCR）」）を選びます。フォームの版によっては「Register automatically」と表示されます。AwwtomationはDCRに対応しており、CIMDには対応していません。貼り付けるトークンやシークレットはありません。
5. 「追加」を押してから「接続」を押し、Awwtomationにサインインします。同意画面で、Claudeに使わせる接続だけにチェックを入れます。
6. チャットの「+」メニューでコネクタをオンにします。最初は「どの接続が見える？」のような読み取りから始めましょう。Claudeが`list_connections`を呼んで、許可された範囲を答えます。

Claude Codeなら、同じURLを1行のコマンドで追加できます。追加したら、Claude Codeの中で`/mcp`を実行してサインインします。

```
claude mcp add --transport http awwtomation https://app.awwtomation.com/mcp
```

### この方法で変わること

- **1枠で全部のツール**：Claude Freeでもカスタムコネクタ1つで、接続したすべてのツールを使えます。ただし、Awwtomation側のCommonプランは2接続までです。
- **厳選セットの外にも届く**：ツールごとに厳選セットを最初に読み込み、残りは`hubspot_search_tools`などの検索ツールから使えます。HubSpotは600ツールのうち55個が厳選セットです。Shopifyのカタログには`shopify_create_order_refund`や`shopify_cancel_order`もあり、Shopify公式のコネクタでブロックされている操作も扱えます。
- **認証情報はClaudeに渡らない**：各ツールの認証情報はAES-256-GCMで暗号化して保管され、Claudeが持つのはAwwtomationへのサインインだけです。
- **呼び出し回数で課金されない**：ツール呼び出しはどのプランでも従量課金されません。

### この方法が向かないケース

- 書き込みには有料プランが必要です。AwwtomationのCommonプランは読み取り専用で、有料プランでもオーナーか管理者が接続ごとに書き込み操作をオンにするまでは読み取り専用です。
- ツール側の準備に手間がかかることがあります。Shopify公式のコネクタはクリックして承認するだけですが、AwwtomationではクライアントIDとシークレットを持つShopifyアプリが必要です。
- 書き込みを許可した接続では、Claudeが呼んだ時点で書き込みが実行されます。Awwtomationに承認待ちの仕組みはないので、確認の役割はClaudeの承認プロンプトが担います。返金のような操作に「常に許可」を選ばないでください。
- ワークフロービルダーではないため、決まった時刻に何かを実行することはありません。ツールが動くのは、チャットの中でClaudeが呼び出したときだけです。

## Claude DesktopでのMCP：コネクタ・拡張機能・ローカルサーバー

Claude Desktopには、MCPでつなぐ方法が3種類あります。Claudeアカウントのリモートコネクタ、デスクトップ拡張機能、設定ファイルに書くローカルサーバーです。

| 比べる点 | リモートコネクタ | デスクトップ拡張機能 | ローカルサーバー |
|---|---|---|---|
| 動く場所 | 事業者のサーバー | 自分のパソコン | 自分のパソコン |
| 追加する場所 | 「カスタマイズ > コネクタ」 | デスクトップアプリの設定 | `claude_desktop_config.json` |
| 形 | URL | ワンクリックで入る.mcpbパッケージ | 自分で書くコマンド |
| Webとモバイルで使えるか | 使える | 使えない | 使えない |
| アクセスの範囲 | サインイン時に許可した範囲 | 自分のユーザー権限 | 自分のユーザー権限 |
| 向いている用途 | クラウドの業務ツール | パッケージ化されたローカルツール | ファイル、スクリプト、開発ツール |

「Claude Desktop 連携」で探している場合、業務アプリが目的ならほとんどはコネクタが正解です。データが手元のパソコンにあるときだけ、ローカルの方法を検討します。各アプリの対応状況は[ClaudeのMCP設定ページ](/jp/claude-mcp/)と、英語の[Claude Web版のガイド](/ai-clients/claude-web/)で確認できます。ローカルとリモートの違いは英語記事の[リモートとローカルのMCPサーバー比較](/blog/remote-vs-local-mcp-servers/)で解説しています。

## 接続したあとの設定：ツールアクセスと承認

接続したあとは、チャットごとに使うコネクタと、承認が必要なツールを決めます。

- コネクタはチャットごとに、入力欄の「+」メニューか「/」からオンにします。
- 有効なコネクタが10個以上ある場合、Anthropicは「ツールアクセス」を「自動」から「オンデマンド」に変えることを勧めています。Claudeは作業に必要なときだけツールを読み込むようになります。
- Claudeはツールを使う前に承認を求めることがあります。「1回だけ許可」はその呼び出しだけを承認し、「常に許可」を選ぶとそのツールでは以後確認が出ません。「常に許可」は、信頼できる読み取りツールに限って使いましょう。
- 各コネクタのページの「ツール権限」で、ツール単位やグループ単位に「常に許可」「承認が必要」「ブロック」を設定できます。TeamとEnterpriseでは、オーナーが組織全体の設定を決められます。
- 例外はリサーチ機能です。リサーチ中のClaudeは、追加の承認なしにコネクタのツールを呼ぶことがあります。Anthropicは、始める前に書き込みのツールをオフにするよう勧めています。

## つないだら最初に試したいプロンプト

最初の質問は、ツール自身の管理画面で答え合わせができる読み取りがおすすめです。

> 昨日のShopifyの注文で、まだ発送していないものは？注文番号、顧客名、合計金額を出して。

> 先週、予算不足でインプレッションシェアを失ったGoogle Adsのキャンペーンは？

> 提案中の段階にあって、14日間動きのないHubSpotの商談を一覧にして。

はじめは1つのアカウントと1つの期間に絞って聞きます。数字が合うことを確認してから、広告費とストアの売上のように、ツールをまたいだ質問に進みましょう。各ツールでできることは、英語の[ShopifyとClaudeの設定ガイド](/mcp-servers/shopify/claude/)、[Google AdsとClaudeの設定ガイド](/mcp-servers/google-ads/claude/)、[HubSpotとClaudeの設定ガイド](/mcp-servers/hubspot/claude/)にまとめています。

## Claudeの接続でよくある失敗

うまくいかない原因の多くは、Claudeが届かないサーバー、サインイン方式の選び間違い、一度にオンにしすぎたツールのどれかです。

- **localhostのURLを入れている**：ClaudeはAnthropicのクラウドから接続するので、あなたのパソコンは見えません。
- **`/sse`のURLを入れている**：サーバーにStreamable HTTPのエンドポイントがあるなら、そちらを使います。
- **サインイン設定を編集しようとしている**：編集はできないので、削除して追加し直します。
- **Freeの1枠を単体ツールのサーバーに使ってしまう**：複数のツールが必要なら、まとめられるURLに使いましょう。
- **書き込みツールに「常に許可」を選ぶ**：データを変える操作の前には、承認のひと手間を残します。
- **設定ファイルに書いたサーバーをclaude.aiで探している**：ローカルサーバーはClaude Desktopでしか動きません。

## どの方法を選ぶべきか

使うツールが1〜2個でディレクトリのコネクタで足りるならディレクトリ、たくさんのツールを1か所にまとめたいならホスト型のURLが向いています。Microsoftの広告レポート用サーバーのように、ベンダー自身のツールとサポートがほしいときは、ベンダーのサーバーを選びます。

ホスト型を試すなら、AwwtomationのCommonプランで読み取り専用の接続を2つまで無料で使えます。新規アカウントはStudioプランの14日間無料トライアルから始まり、カードの登録は不要です。プランごとの違いは[料金プラン](/jp/mcp-pricing/)をご覧ください。ChatGPTも使う場合は、プランの条件と手順が異なるので[ChatGPTでMCPを使う設定方法](/jp/blog/chatgpt-mcp-setup/)を参照してください。Claude Codeでの詳しい使い方は[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)、Claudeと相性のよいサーバーは[Claudeにおすすめのコネクタ・MCPサーバー](/jp/blog/best-mcp-servers-for-claude/)で紹介しています。

## 参考資料

いずれも2026年12月に確認しました。

- Claudeヘルプセンター、リモートMCPを使ったカスタムコネクタ: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- Claudeヘルプセンター（日本語版）、リモートMCPを使ったカスタムコネクタ: https://support.claude.com/ja/articles/11175166
- Claudeヘルプセンター、コネクタでClaudeの機能を拡張する: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- Claudeドキュメント、コネクタの使い始め: https://claude.com/docs/connectors/getting-started
- Claudeドキュメント、ディレクトリにないコネクタの追加: https://claude.com/docs/connectors/custom/add-unlisted
- Claudeドキュメント、コネクタの認証とコールバックURL: https://claude.com/docs/connectors/building/authentication
- Claudeドキュメント、MCPトンネル: https://claude.com/docs/connectors/mcp-tunnels/overview
- Claude CodeのMCPドキュメント: https://code.claude.com/docs/en/mcp
- Shopifyヘルプセンター、Claude用Shopifyコネクタ: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude
- HubSpot、Claude用コネクタ（機能と必要なプラン）: https://www.hubspot.com/claude/connector
- HubSpot、リモートMCPサーバーのドキュメント: https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server
- Microsoft Advertising、MCPサーバー: https://about.ads.microsoft.com/en/solutions/technology/mcp-server
- Microsoft Learn、MCPのセットアップガイド: https://learn.microsoft.com/en-us/advertising/guides/mcp-setup?view=bingads-13
- Microsoft Learn、MCPの活用例: https://learn.microsoft.com/en-us/advertising/guides/mcp-use-cases?view=bingads-13

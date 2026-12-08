---
title: "ChatGPTでMCPを設定する方法：カスタムMCPサーバーの追加手順"
description: "ChatGPTでMCPを使うには、Web版の「プラグイン」からカスタムMCPサーバーを追加します。開発者モードは不要です。対応プラン、追加手順、使える機能、つまずきやすい点を解説します。"
h1: "ChatGPTでMCPを設定してビジネスツールにつなぐ方法"
slug: "/jp/blog/chatgpt-mcp-setup/"
en: "/blog/how-to-connect-chatgpt-to-business-tools/"
category: "使い方"
primary_keyword: "chatgpt mcp 設定"
secondary_keywords: ["chatgpt mcp", "chatgpt カスタムmcpサーバー", "chatgpt コネクタ", "chatgpt mcp 開発者モード", "chatgpt mcp プラン"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "ChatGPTでMCPを使うには、chatgpt.comの「プラグイン」でプラスボタンを選び、リモートMCPサーバーのURLをカスタムMCPサーバーとして追加します。開発者モードをオンにする必要はありません。OpenAIは、読み取りと書き込みを含むMCPの全機能をBusiness・Enterprise・Eduで、読み取りと取得（fetch）をProで提供するとしています。使えるのはWeb版だけです。"
faq:
  - q: "ChatGPTでMCPを使うのに、開発者モードは今も必要ですか？"
    a: "必要ありません。OpenAIの現在のヘルプページでは、chatgpt.comの「プラグイン」からカスタムMCPサーバーを直接追加する手順になっています。サーバーを追加するたびにリスクに関する警告が表示されるので、内容を読んで同意してから作成します。設定画面で開発者モードを探す手順は、以前の案内です。"
  - q: "カスタムMCPサーバーはどのChatGPTプランで使えますか？"
    a: "OpenAIのヘルプページによると、読み取りと書き込みを含むMCPの全機能はBusiness・Enterprise・Eduで使えます。Proは読み取りと取得（fetch）の権限に限って接続できます。Free・Go・Plusについては記載がありません。Businessでは、作成と公開ができるのは管理者とオーナーだけです。"
  - q: "ChatGPTはMCPのツール以外に、リソースやプロンプトも使えますか？"
    a: "基本はツールだけと考えてください。OpenAIのドキュメントは、プラグインが主に使うのはツールだと説明しています。リソースは、ツールがUIのテンプレートとして指定した場合に読み込まれます。MCPのプロンプトに対応するという記載はないため、その内容はツールの説明かサーバーの指示文に移すのが確実です。"
  - q: "ChatGPTからローカルのMCPサーバーにつなげますか？"
    a: "直接はつなげません。ChatGPTはOpenAIのサーバー側から接続するため、公開されたHTTPSのURLを持つリモートサーバーが必要です。手元のパソコンでサーバーを起動することもできません。社内ネットワークにあるサーバーには、OpenAIがSecure MCP Tunnelという接続方法を用意しています。"
  - q: "カスタムGPTからMCPサーバーを使えますか？"
    a: "使えません。カスタムGPTが外部のAPIを呼ぶ仕組みはアクションで、MCPではありません。OpenAIはカスタムGPTを2026年12月11日に終了する予定で、移行先のプラグインにアクションは引き継がれません。同じ連携を作り直すには、カスタムMCPサーバーが必要になる場合があるとOpenAIは説明しています。"
  - q: "スマートフォンのChatGPTアプリでもカスタムMCPサーバーを使えますか？"
    a: "現時点では使えません。OpenAIのヘルプページは、カスタムMCPサーバーをWeb版のみの機能としています。追加も動作確認も、パソコンのブラウザでchatgpt.comを開いて行ってください。モバイル対応は今後変わる可能性があるため、利用前にヘルプページを確認するのが安全です。"
---
ChatGPTでMCPを設定するには、Web版の「プラグイン」でプラスボタンを選び、リモートMCPサーバーのURLを「カスタムMCPサーバー」として追加します。以前のような開発者モードの切り替えは不要です。読み取りと書き込みの両方を使えるのはBusiness・Enterprise・Eduで、Proは読み取りと取得（fetch）に限られます。

この機能は名前が何度も変わっており、「開発者モード」や「コネクタ」と書かれた古い手順が今も検索結果に残っています。この記事では、2026年12月時点のOpenAIの呼び方と画面の流れに合わせて説明します。

## ChatGPTのカスタムMCPサーバーとは

カスタムMCPサーバーとは、ChatGPTがMCPクライアントとして呼び出すリモートMCPサーバーのことです。作成するとChatGPTの中では「プラグイン」として扱われ、チャットからそのサーバーのツールを使えるようになります。

データの流れは次のとおりです。

`ChatGPT（Web） -> OpenAIのサーバー -> MCPサーバー（HTTPS） -> 各ツールのAPI`

ChatGPTはサーバーが公開しているツールの一覧を読み込み、依頼の内容に合うツールを選んで呼び出し、結果を回答にまとめます。接続するのはあなたのパソコンではなくOpenAIのサーバーなので、MCPサーバーには公開されたHTTPSのアドレスが必要です。

MCPそのものの考え方は[MCPとは](/jp/blog/what-is-mcp/)、サーバー側の役割は[MCPサーバーとは](/jp/blog/what-is-mcp-server/)で詳しく説明しています。

## カスタムMCPサーバーを使えるChatGPTのプラン

OpenAIのヘルプページに書かれている内容をまとめると、次のようになります。

| プラン | OpenAIの記載 | サーバーを追加できる人 |
|---|---|---|
| Business | MCPの全機能（読み取りと書き込み） | 管理者とオーナーが作成して公開する |
| Enterprise・Edu | MCPの全機能（読み取りと書き込み） | 管理者とオーナーが作成・テスト・公開する。管理者が選んだメンバーに作成権限を与えることもできる |
| Pro | 読み取りと取得（fetch）の権限のみ | 本人 |
| Plus・Go・Free | 記載なし | 記載なし |

Plusは「使えない」と明記されているわけではありませんが、OpenAIの記事には登場しません。Microsoft Advertisingが2026年10月に公開した設定ガイドのように、開発者モード時代の書き方でPlusを挙げている資料もあります。Plusで使うつもりなら、事前にヘルプページを確認してください。

プランに関係なく、次の条件があります。

- **Web版のみ**：追加も利用もchatgpt.comで行います。スマートフォンアプリでは使えません。
- **リモートサーバーのみ**：ChatGPTはローカルでサーバーを起動できません。社内ネットワーク内のサーバーにはSecure MCP Tunnelを使います。
- **認証方式**：OAuth、認証なし、またはツール一覧の取得だけ認証を省く方式から選べます。
- **トランスポート**：OpenAIのヘルプページはSSEとストリーミングHTTPを挙げています。両方あるサーバーなら、現在の仕様であるStreamable HTTPのエンドポイントを使ってください。
- **deep research**：カスタムMCPのプラグインも使えますが、読み取りと取得の操作に限られます。

## ChatGPTをビジネスツールにつなぐ3つの方法

ChatGPTから業務ツールを使う方法は、大きく3つあります。

| | 組み込みアプリ | ベンダーのMCPサーバー | ホスト型MCPのURL |
|---|---|---|---|
| 追加する場所 | プラグインの一覧 | 「プラグイン」のカスタムMCPサーバー | 「プラグイン」のカスタムMCPサーバー |
| 必要なプラン | アプリごとに異なる | 全機能はBusiness・Enterprise・Edu、Proは読み取りのみ | ベンダーのサーバーと同じ |
| 設定 | インストールしてサインイン | ベンダーのURLとサインイン | URLを1つ追加し、サインインして接続を選ぶ |
| 対象のツール | 1社 | 1社 | 複数社 |
| 向いている場面 | 公式アプリがある定番ツール | 公式のMCPサーバーがあるツール | 多くのツールを1つのプラグインで使いたいとき |

使いたいツールと作業に公式アプリが対応していれば、それが一番手軽です。たとえばShopifyはChatGPT向けのプラグインを追加料金なしで提供しており、ストアへの書き込みはあなたが書き込みアクセスを承認してから行われます。

公式アプリがないツールを使いたいときや、ツールごとにプラグインを増やしたくないときに、カスタムMCPサーバーの出番になります。

## ChatGPTにカスタムMCPサーバーを追加する手順

ここでは、どのMCPサーバーにも共通する手順を説明します。画面のラベルは英語版の表記で、日本語表示では括弧内のように表示されます。

1. 接続したいMCPサーバーのURLを確認します。ベンダーの開発者向けドキュメントに載っていることが多く、たとえばHubSpotのリモートMCPサーバーは`https://mcp.hubspot.com`です。
2. chatgpt.comで「Plugins」（プラグイン）を開き、プラスボタンを選択します。
3. 「Add custom MCP server」（カスタム MCP サーバーを追加）を選びます。
4. 名前と、必要なら説明を入力します。「Connection」（接続）の欄にサーバーのURLを入れます。
5. 認証方式を選びます。サーバーがOAuthに対応していれば、OAuthを選びます。
6. リスクに関する警告を読み、「I understand and want to continue」（理解したうえで続行します）にチェックを入れて、「Create as a plugin」（プラグインとして作成）を選択します。
7. 検出されたツールを確認してプラグインをインストールし、求められたらサービスにサインインします。
8. 新しいチャットを開き、@を入力して作成したプラグインを選びます。

ベンダーによっては、ChatGPTの設定に入る前に、自社の管理画面でOAuthアプリを作成してクライアントIDとシークレットを発行するよう求めるものがあります。その場合は手順5で、それらを入力します。

ワークスペースで使う場合は、手順が少し変わります。Businessでは管理者かオーナーが追加して公開し、公開後にメンバーが使えるようになります。EnterpriseとEduでは、管理者が「Create plugins with MCPs」の権限を与えたメンバーも作成できますが、公開できるのは管理者とオーナーです。管理者は「Plugins」から「Add」、「Create MCP plugin」の順に進むこともできます。

## Awwtomationで複数のツールを1つのURLにまとめる方法

ベンダーのサーバーを1つずつ追加すると、プラグインもサインインもツールの数だけ増えます。ホスト型MCPサーバーのAwwtomationでは、接続したツールがすべて`https://app.awwtomation.com/mcp`という1つのURLから提供されます。

ChatGPT側の条件は、ベンダーのサーバーと同じです。読み取りだけならPro、書き込みも使うならBusiness・Enterprise・Eduで、プラグインを作成できる権限が必要です。

1. [Awwtomationに登録](/jp/mcp-pricing/)し、[連携一覧](/jp/mcp-integration/)からHubSpot、GA4、QuickBooksなど使いたいツールを接続します。
2. chatgpt.comで「Plugins」を開き、プラスボタン、「Add custom MCP server」の順に選びます。開発者モードの設定は要りません。
3. 名前を「Awwtomation」にして、「Connection」に`https://app.awwtomation.com/mcp`を入力します。
4. 認証方式はOAuthを選びます。APIキーやアクセストークンを貼り付ける欄はありません。
5. リスクに関する警告を読み、「I understand and want to continue」にチェックを入れて、「Create as a plugin」を選択します。
6. ツールを確認してプラグインをインストールし、Awwtomationにサインインします。同意画面では、ChatGPTに使わせる接続だけにチェックを入れます。
7. 新しいチャットで@を入力してAwwtomationを選び、「`list_connections`を実行して、使えるツールを教えて」と頼みます。最初は読み取りの依頼から試してください。

AwwtomationのエンドポイントはトランスポートにStreamable HTTPを使っています。

### 1つのURLにまとめると何が変わるか

ChatGPTに追加するカスタムMCPサーバーは、ツールが何個あっても1つで済みます。

各ツールには、よく使う操作を集めた厳選セットが最初から読み込まれます。それ以外の操作も、検索して呼び出せます。たとえばQuickBooksには133のツールがあり、厳選セットにないものは`quickbooks_search_tools`で探せます。

ツールの認証情報はAwwtomationのサーバーにAES-256-GCMで暗号化して保管され、ChatGPTに渡ることはありません。ツールの呼び出し回数は、どのプランでも課金の対象になりません。

### 変わらないこと、事前に知っておくこと

- ChatGPT Proの制限はそのままです。OpenAIがProを読み取りと取得に限っているため、Awwtomation側の設定に関係なく書き込みはできません。
- AwwtomationのCommonプランは読み取り専用で、接続は2つまでです。有料プランでも新しい接続は読み取り専用で始まり、オーナーか管理者が書き込み操作をオンにするまで書き込みはできません。
- Awwtomationには書き込みを保留して承認を待つ仕組みがありません。ChatGPTがツールを呼んだ時点で実行されるため、変更前の確認役はChatGPTの確認画面です。承認する前に、必ず内容を読んでください。

## ChatGPTはMCPのツール以外も使えるか

使えるのは基本的にツールだと考えてください。MCPのサーバーは「ツール」「リソース」「プロンプト」の3種類の機能を提供できますが、OpenAIのドキュメントは、プラグインが主に使うのはツールだと説明しています。

| MCPの機能 | 内容 | ChatGPTの対応（2026年12月時点） |
|---|---|---|
| ツール | モデルが入力を指定して呼び出す関数 | 対応（読み取り・書き込みとも） |
| リソース | クライアントが読み込むデータやコンテンツ | 一部対応。MCP AppsのUIテンプレートとして使われる |
| プロンプト | 再利用できるプロンプトのテンプレート | 記載なし |
| サーバーの指示文 | セッション開始時にサーバーが返す案内 | 対応。ツールの情報とあわせて読まれる |
| searchとfetchのツール | 以前のChatGPTコネクタで必須だった組み合わせ | 現在は必須ではない |

リソースが使われるのは、ツールが画面表示用のUIを持つ場合です。サーバーはUIをMIMEタイプ`text/html;profile=mcp-app`のリソースとして公開し、ツールの`_meta.ui.resourceUri`からそれを指定します。古い`_meta["openai/outputTemplate"]`のキーも引き続き読まれます。

自社でMCPサーバーを作っていて、リソースやプロンプトに頼った設計になっている場合は、次のように調整すると確実です。

- 参照させたい資料は、`get_brand_guidelines`のような読み取り用のツールから返すようにします。
- プロンプトのテンプレートに書いていた内容は、ツールの説明文かサーバーの指示文に移します。
- 読み取り専用のツールには`readOnlyHint`の注釈を付けます。この注釈がないツールは書き込みとして扱われ、ただの読み取りでも確認画面が出ます。

ChatGPTは、プラグインの権限と操作の内容から、確認を求めるかどうかを判断します。承認や拒否の選択は、その会話の間だけ記憶させることもできます。OpenAIは、特にリスクの高い操作をブロックする場合があるとも説明しています。

## ChatGPTに目的のツールを使わせるプロンプトのコツ

ChatGPTは、依頼文とツールの名前や説明を照らし合わせて、呼び出すツールを決めます。そのため、アプリ名・対象のアカウント・期間を具体的に書くほど、狙ったツールが選ばれやすくなります。

まず新しいチャットで@からプラグインを指定し、そのうえで次のように依頼します。

> HubSpotで、今月「Closed Won」に移った取引を、金額と担当者つきで一覧にしてください。

> GA4で、直近28日間とその前の28日間について、チャネル別のセッション数とコンバージョン数を比べてください。

> Meta Adsで、先週の購入単価が40ドルを超えた広告セットはどれですか。

> QuickBooksから、支払期限を30日以上過ぎた請求書を、金額の大きい順に出してください。

ほかにも、次の工夫が役立ちます。

- 使うツールの名前まで書きます。例：「Awwtomationの`hubspot_deals_search`で探してください」
- ほかの手段を除外します。例：「Web検索は使わず、Awwtomationだけを使ってください」
- 書き込みを承認する前に、ツール呼び出しを開いて入力内容を確認します。

ツールごとの設定とプロンプト例は、[HubSpot](/mcp-servers/hubspot/chatgpt/)、[GA4](/mcp-servers/google-analytics-4/chatgpt/)、[Meta Ads](/mcp-servers/meta-ads/chatgpt/)、[QuickBooks](/mcp-servers/quickbooks/chatgpt/)、[Klaviyo](/mcp-servers/klaviyo/chatgpt/)の各ページ（英語）にまとめています。

## カスタムGPTとMCPの関係

カスタムGPTはMCPを使いません。外部のAPIを呼ぶ仕組みは「アクション」で、MCPとは別物です。

さらにOpenAIは、カスタムGPTを2026年12月11日に終了する予定だと案内しています。FedRAMPのワークスペースと、延期が承認されたEnterpriseのワークスペースは2027年2月28日までです。Enterpriseのワークスペースでは、2026年10月26日以降、新しいGPTを作れなくなっています。

GPTはプラグインかプロジェクトに移行し、GPTの指示文は新しいプラグインのスキルになります。ただしカスタムアクションは引き継がれません。

アクションで自社のAPIを呼んでいた場合は、そのAPIをMCPサーバーで包んでカスタムMCPサーバーとして追加するのが自然な移行先です。よくある業務ツールを呼んでいただけなら、コードを書く前に、組み込みアプリかホスト型MCPで代わりになるかを確認してください。

## うまくいかないときの確認ポイント

設定でつまずく原因の多くは、古い手順、プランの違い、ChatGPTから届かないサーバーのどれかです。

- **開発者モードのスイッチを探している**：今は不要です。「プラグイン」から始めてください。
- **Proで書き込みを試している**：Proは読み取りと取得のみです。
- **localhostのURLを入れている**：公開されたHTTPSのURLか、Secure MCP Tunnelが必要です。
- **スマートフォンアプリで試している**：カスタムMCPサーバーはWeb版のみです。
- **読み取りなのに毎回確認が出る**：サーバー側のツールに`readOnlyHint`が付いていない可能性があります。
- **プラグインを指定せずに質問している**：ChatGPTが一般的な知識で答えてしまうことがあります。@でプラグインを選んでから依頼してください。

## まとめ：どの方法から始めるか

使いたいツールに公式アプリがあれば、まずそれを使ってください。公式アプリがない1つのツールには、ベンダーのMCPサーバーをカスタムMCPサーバーとして追加するのが次の選択肢です。複数のツールを1つのプラグインで扱いたくなったら、ホスト型のURLが管理の手間を減らします。

Awwtomationは、Commonプランで読み取り専用の接続を2つまで試せます。新規アカウントにはカード登録不要のStudioプラン14日間トライアルが付き、ツール呼び出しはどのプランでも従量課金されません。プランごとの上限は[料金ページ](/jp/mcp-pricing/)をご覧ください。

ChatGPTの画面と設定の要点は[ChatGPTのMCP連携](/jp/chatgpt-mcp/)にもまとめています。Claudeは手順も対応プランも異なるため、[ClaudeでMCPを設定する方法](/jp/blog/claude-mcp-setup/)を参照してください。複数のストアや取引先のアカウントを扱う場合は、[1つのMCP URLで複数のアカウントを使う方法](/blog/multiple-accounts-one-mcp/)（英語）が参考になります。

## 参考資料

2026年12月8日に確認しました。

- OpenAIヘルプセンター「Connecting custom MCP servers in ChatGPT」: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt
- OpenAIヘルプセンター（日本語版）: https://help.openai.com/ja-jp/articles/12584461
- OpenAI開発者向けドキュメント「Add custom MCP server」: https://developers.openai.com/api/docs/guides/custom-mcp-server
- OpenAI開発者向けドキュメント「MCP server concepts」: https://developers.openai.com/apps-sdk/concepts/mcp-server
- OpenAI開発者向けドキュメント「Add UI to your MCP server」: https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt
- OpenAI開発者向けドキュメント「Build an MCP server」: https://developers.openai.com/plugins/build/mcp-server
- OpenAIヘルプセンター「Custom GPT retirement and migration FAQ」: https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq
- Shopifyヘルプセンター「Shopify plugin for ChatGPT」: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-plugin-for-chatgpt
- Microsoft Learn「Microsoft Advertising MCP setup」: https://learn.microsoft.com/en-us/advertising/guides/mcp-setup?view=bingads-13

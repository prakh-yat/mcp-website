---
title: "MCPとは？Model Context Protocolの意味と仕組み"
description: "MCPとは、ClaudeやChatGPTなどのAIアプリを業務ツールやデータにつなぐオープンな標準規格です。名前の意味、仕組み、対応アプリ、歴史、始め方を順に解説します。"
h1: "MCPとは？意味・仕組み・できることをわかりやすく解説"
slug: "/jp/blog/what-is-mcp/"
en: "/blog/what-is-mcp/"
category: "MCPの基本"
primary_keyword: "mcpとは"
secondary_keywords: ["mcp とは", "mcpとは わかりやすく", "mcpとは ai", "model context protocol とは", "mcp 意味", "モデルコンテキストプロトコル"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "MCP（Model Context Protocol）は、AIアプリが外部のツールやデータを共通の手順で使うためのオープンな標準です。ツールを一度MCPサーバーとして用意すれば、ClaudeやChatGPTなど対応するどのアプリからも使えます。2024年11月にAnthropicが公開し、現在はLinux Foundation傘下で運営されています。"
faq:
  - q: "MCPは何の略ですか？"
    a: "Model Context Protocol（モデルコンテキストプロトコル）の略です。AI以外の分野ではMicrosoft Certified Professionalなど別の意味もありますが、ClaudeやChatGPTの話題で出てくるMCPは、ほぼこの標準規格を指します。"
  - q: "MCPを使うのにプログラミングは必要ですか？"
    a: "不要です。ClaudeやChatGPTでは、設定画面でリモートMCPサーバーのURLを追加し、サインインするだけで使えます。コードが必要になるのは、既存のサーバーがない社内システム向けに自分でMCPサーバーを作る場合です。"
  - q: "MCPはClaude専用の仕組みですか？"
    a: "いいえ。Anthropicが始めた規格ですが、オープンな標準として公開されています。ChatGPT・Cursor・Gemini・Microsoft Copilot・Visual Studio Codeなども採用しており、同じMCPサーバーを複数のアプリから使えます。ただし対応する機能の範囲はアプリごとに異なります。"
  - q: "MCPとAPIは何が違いますか？"
    a: "APIは製品ごとに用意された開発者向けの窓口で、エンドポイントや認証方法は製品によって違います。MCPは、AIアプリがどの製品のツールでも同じ手順で見つけて呼び出せるようにする共通規格です。多くのMCPサーバーは裏側で製品のAPIを呼んでいるので、両者は置き換えではなく組み合わせで使われます。"
  - q: "MCPは無料で使えますか？"
    a: "プロトコル自体はオープンソースで、ライセンス料はかかりません。費用が発生するのは、AIアプリの利用プラン、ホスト型MCPサービスの料金、つなぐ業務ツール側の契約です。たとえばAwwtomationには、2接続まで読み取り専用で使えるCommonプラン（$0）があります。"
  - q: "MCPは安全に使えますか？"
    a: "接続するサーバーと使うアプリしだいです。仕様はツール実行前のユーザー同意を求めていますが、プロトコル自体はそれを強制できません。信頼できるサーバーだけを接続し、最初は読み取り専用で試し、データを変更できるツールを確認してから広げてください。"
---
MCP（Model Context Protocol）とは、ClaudeやChatGPTなどのAIアプリを、社内外のツールやデータにつなぐためのオープンな標準規格です。ツール側は一度MCPサーバーを用意するだけで、MCPに対応したすべてのAIアプリから使えるようになります。2024年11月にAnthropicが公開し、2025年12月からはLinux Foundation傘下のAgentic AI Foundationのプロジェクトとして運営されています。

この記事では、コードを使わずにMCPの全体像を説明します。名前の意味、MCPが解決する課題、動く仕組み、業務での使い方、対応しているAIアプリ、これまでの経緯の順に見ていきます。メッセージ形式やトランスポートなどの技術的な詳細は、[Model Context Protocolの仕組み](/jp/blog/how-mcp-works/)にまとめています。

## MCPとは何の略か：名前が表しているもの

MCPはModel Context Protocolの頭文字で、日本語では「モデルコンテキストプロトコル」と書かれることもあります。3つの単語は、それぞれ次のものを指しています。

| 単語 | 指しているもの | 具体例 |
|---|---|---|
| Model | アプリの中で動くAIモデル | Claude、GPT |
| Context | モデルが仕事をするのに必要な情報と操作 | 今週の受注、顧客のレコード、在庫数 |
| Protocol | やり取りする双方が守る共通のルール | ブラウザとWebサイトが従うHTTPのようなもの |

公式ドキュメントは、MCPをAIアプリ向けのUSB-Cポートにたとえています。1つの端子の形がさまざまな機器に合うように、MCPは1つの接続方法でAIアプリと多くのツールを結ぶことを目指しています。

なお、IT資格の「Microsoft Certified Professional」など、MCPという略語には別の意味もあります。生成AIやAIエージェントの文脈で出てくるMCPは、ほぼ例外なくModel Context Protocolのことです。

## AIの世界でMCPが果たす役割

AIモデルは学習した知識を幅広く持っていますが、あなたの会社のECストア、CRM、広告アカウントの中身は知りません。今朝入った注文や昨日の広告費は、何かがつながっていない限りモデルからは見えません。

MCPは、その「つなぐ部分」を標準化したものです。モデルが「この質問に答えるには直近の受注データが必要だ」と判断すると、AIアプリがMCPを通じて該当するシステムに問い合わせます。返ってきたデータをもとにモデルが回答を書くので、答えは先月書き出したCSVではなく、今のデータにもとづきます。

ある製品が「MCPに対応している」とは、MCPを話せるAIアプリならどれからでもその製品を使える、という意味です。特定のAIベンダーに縛られずに済みます。

## MCPが登場する前の課題

MCP以前は、AIアプリとツールの組み合わせごとに専用の連携を作る必要がありました。Anthropicは公開時の記事で、新しいデータソースを加えるたびに独自の実装が必要になり、つながったシステムを広げていくのが難しいと課題を説明しています。

数で考えるとわかりやすくなります。AIアプリが4つ、業務ツールが10個あれば、組み合わせは最大40通りになり、それぞれに保守が必要です。MCPがあれば、AIアプリ側は一度MCPに対応し、ツール側はMCPサーバーを1つ用意するだけで済みます。

| 比べる点 | MCPがない場合 | MCPがある場合 |
|---|---|---|
| 連携の開発 | アプリとツールの組み合わせごとに1本 | ツールごとにサーバーを1つ、全アプリで共用 |
| AIアプリを乗り換えたとき | 連携を作り直すか、あきらめる | 新しいアプリに同じサーバーを登録するだけ |
| 回答の材料 | 手でコピーした文章やアップロードしたファイル | データを持つシステムから直接読み取った最新の値 |
| 連携を保守する人 | AIアプリの各ベンダー | ツールのベンダーかMCPサーバーの提供事業者 |

仕様書によると、MCPはLanguage Server Protocol（LSP）から着想を得ています。LSPは、1つの言語サポートを多くのコードエディタで使い回せるようにした規格です。MCPは、それと同じ発想をAIアプリとツールの間に持ち込んだものといえます。

## MCPの仕組みをざっくり理解する

MCPでは、AIアプリとツールの間に「MCPサーバー」という小さなプログラムが入り、両者が同じメッセージ形式でやり取りします。流れを1行で書くと次のとおりです。

```
あなた → AIアプリ（ホスト） → MCPクライアント → MCPサーバー → ツールのAPI
```

| 役割 | 中身 | 例 |
|---|---|---|
| ホスト | ユーザーが操作するAIアプリ | Claude Desktop、ChatGPT、Cursor |
| クライアント | ホストの中にある接続部品。サーバー1つにつき1つ | サーバーを追加すると自動で作られる |
| サーバー | 1つのシステムのツールやデータを提供するプログラム | ShopifyのMCPサーバー、GitHubのMCPサーバー |

質問を送った時点で、AIアプリは接続中の各サーバーが何を提供しているかをすでに把握しています。モデルが使うツールを選ぶと、アプリがその呼び出しをサーバーに送ります。サーバーは多くの場合、製品自身のAPIを使って処理し、結果を返します。モデルはその結果を読んで回答を組み立てます。

サーバーが提供できるものは、モデルが呼び出す「ツール」、アプリが読み込む「リソース」、ユーザーが選んで使う「プロンプト」の3種類です。業務利用で中心になるのはツールです。詳しくは[MCPサーバーとは](/jp/blog/what-is-mcp-server/)で解説しています。

サーバーの置き場所には2通りあります。自分のパソコンで動かすローカルMCPサーバーは、手元のファイルや開発ツールに向いています。インターネット上のURLで動くリモートMCPサーバーは、業務アプリやチームでの利用、ブラウザ版のAIアプリに向いています。

## 業務でMCPを使うとどうなるか

業務でのMCPは、ふだんの言葉で質問すると、AIがデータを持っているシステムから答えを取ってくる、という形で使います。部門ごとに例を挙げます。

**EC運営**：セール前の在庫確認。

> 先月40個以上売れたのに、在庫が15個を切っている商品はどれ？

AIがストアの注文と在庫を読み取り、欠品しそうな商品を一覧にします。

**マーケティング**：2つのツールをまたいだ比較。

> 先週のMeta Adsの広告費と、GA4の購入収益をキャンペーン別に並べて。費用が売上を上回ったキャンペーンは？

広告とアクセス解析、2つのMCPサーバーからデータを集め、モデルが数字を突き合わせます。

**営業**：止まっている商談の洗い出し。

> HubSpotで金額が10,000ドルを超えていて、14日間動きがない進行中の商談を出して。

**カスタマーサポート**：問い合わせの傾向分析。

> 今週のZendeskのチケットをテーマ別に分けて、返金に触れているものに印をつけて。

**開発**：バグの整理。

> GitHubで「bug」ラベルが付いていて、checkoutに関係するオープンなIssueを探し、古い順に3件要約して。

タスクの作成や商品情報の編集など、データを変更する依頼もあります。これを書き込み操作と呼びます。読み取りの回答が正しいと確認できるまでは書き込みをオフにしておき、書き込みを細かく制御できるアプリとサーバーを選ぶのが安全です。ECやマーケティングでの具体例は、英語記事の[ECでのMCP活用例](/blog/mcp-use-cases-ecommerce/)と[マーケティングでのMCP活用例](/blog/mcp-use-cases-marketing/)でも紹介しています。

## MCPに対応している主なAIアプリ

Anthropicが2025年12月に公開した記事では、Claudeに加えて、ChatGPT・Cursor・Gemini・Microsoft Copilot・Visual Studio CodeがMCPを採用した製品として挙げられています。ただし、追加の手順や使える範囲はアプリによって異なります。

### Claude

claude.aiとClaude Desktopでは、リモートMCPサーバーを「カスタムコネクタ」として登録します。カスタムコネクタはFree・Pro・Max・Ultra・Team・Enterpriseの各プランで使え、Commonプランは1つまでです。TeamとEnterpriseでは、オーナーが組織の設定からコネクタを追加します。リクエストはAnthropicのクラウドから送られるため、サーバーはインターネットから到達できる必要があります。

Claude Desktopは設定ファイルからローカルサーバーを起動することもでき、Claude Codeでは`claude mcp add`コマンドでサーバーを追加します。画面ごとの手順は[ClaudeでMCPを使う設定方法](/jp/blog/claude-mcp-setup/)で解説しています。

### ChatGPT

ChatGPTでは、Web版の「Plugins」からカスタムMCPサーバーを追加します。以前必要だった開発者モードは、現在は使いません。OpenAIのヘルプによると、読み取りと書き込みの両方を含むMCPの全機能を使えるのはBusiness・Enterprise・Eduで、Proは読み取りと取得のみです。Businessでは、作成と公開ができるのは管理者とオーナーに限られます。手順は[ChatGPTでMCPを使う設定方法](/jp/blog/chatgpt-mcp-setup/)にまとめています。

### 普及を示す数字

日付が明記された公式の数字は次の2つです。

- **2025年12月時点**：稼働中の公開MCPサーバーは10,000以上。PythonとTypeScriptのSDKを合わせた月間ダウンロード数は9,700万回以上（Anthropic）。
- **2026年7月時点**：Tier 1のSDK全体の月間ダウンロード数は5億回近く。TypeScript SDKとPython SDKは、それぞれ累計10億回を超えた（MCPブログ）。

公開サーバー数について、2025年12月より新しい公式発表は確認できませんでした。

## MCPのこれまで：公開から現在まで

| 時期 | 出来事 |
|---|---|
| 2024年11月25日 | AnthropicがMCPをオープンな標準として公開。SDK、オープンソースのサーバー、Claude Desktopでのローカルサーバー対応も同時に提供 |
| 2025年3月 | OpenAIがAgents SDKでMCPに対応。仕様リビジョン2025-03-26で、OAuth 2.1ベースの認可とリモートサーバー向けのStreamable HTTPトランスポートが加わる |
| 2025年5月 | GoogleがGemini APIのSDKにMCPのネイティブサポートを追加したと発表 |
| 2025年6月 | リビジョン2025-06-18で、サーバーがユーザーに入力を求めるelicitationと、構造化されたツール出力が加わる |
| 2025年11月 | リビジョン2025-11-25で、時間のかかる処理向けの実験的な「タスク」と、正式なガバナンス体制が加わる |
| 2025年12月9日 | AnthropicがMCPを、Linux Foundation傘下に設立されたAgentic AI Foundationに寄贈 |
| 2026年7月28日 | リビジョン2026-07-28で、コアプロトコルがステートレスになる |

最新の2026-07-28リビジョンでは、接続時のハンドシェイクとセッションがなくなり、リクエスト1件ごとに処理が完結するようになりました。ロードバランサーの後ろに並べたリモートサーバーのどのインスタンスでも応答できるため、大規模な運用がしやすくなります。あわせて、roots・sampling・loggingの3機能が非推奨になりました。削除までには最低12か月の猶予があります。

### 誰がMCPを運営しているのか

Agentic AI Foundationは2025年12月9日に発足しました。創設プロジェクトは、AnthropicのMCP、Blockのgoose、OpenAIのAGENTS.mdの3つです。プラチナメンバーには、Amazon Web Services・Anthropic・Block・Bloomberg・Cloudflare・Google・Microsoft・OpenAIが名を連ねています。

財団に移ったあとも、技術的な判断を下すのは財団ではなくMCPのメンテナーです。仕様の変更は、公開の提案を通じて決まります。新しいリビジョンは数か月おきに出ており、各AIアプリはそれぞれのペースで取り込みます。使う側がバージョンを追う必要はほとんどありませんが、サーバーを作る開発者は把握しておくべきです。

## MCPについてよくある5つの誤解

**誤解1：MCPはAIモデルの一種である**

MCPは通信の約束事にすぎません。リクエストと結果を運ぶだけで、MCP自体が考えたり判断したりはしません。

**誤解2：MCPがAPIに取って代わる**

ほとんどのMCPサーバーは、裏側で製品のAPIを呼び出しています。MCPが変えるのは「どのAPIをいつ呼ぶかを誰が決めるか」で、APIそのものは引き続き必要です。違いは[MCPとAPIの違い](/jp/blog/mcp-vs-api/)で詳しく比べています。

**誤解3：MCPはエージェントフレームワークである**

MCPはタスクの計画を立てたり、処理を繰り返し実行したりしません。公式ドキュメントでも、MCPが扱うのはコンテキストのやり取りに限られ、モデルの使い方はアプリに任されていると説明されています。計画を立てるのはエージェントフレームワークやAIアプリで、それらがツールに届くためにMCPを使います。関係を整理した記事として[MCPとAIエージェント](/jp/blog/mcp-ai-agents/)も参考にしてください。

**誤解4：MCPは最初から安全である**

仕様は、ツールを実行する前にユーザーの同意を得ることなどを原則として定めています。一方で、プロトコル自体はそれを強制できないとも明記しています。守らせるのはAIアプリとサーバーの役目です。OpenAIのガイドは、信頼できる開発者のサーバーであっても、取得したコンテンツにプロンプトインジェクションが紛れ込む可能性があると注意しています。確認すべき点は[MCPのセキュリティ対策](/jp/blog/mcp-security/)にまとめました。

**誤解5：MCPを使えば答えが正しくなる**

最新のデータが渡されても、どのツールを呼ぶか、結果をどう読むかを決めるのはモデルです。ツールの選び間違いや項目の読み違いは起こりえます。経営判断に使う数字は、元のレポートと照らし合わせてください。毎日同じ集計を決まった形で出したいなら、APIを直接呼ぶスクリプトのほうが向いています。

## MCPの始め方：最初にやる5つのこと

まずは、ふだん使っているAIアプリを1つ選び、毎週確認しているツールを1つ、読み取り専用でつなぐところから始めます。

1. **AIアプリを決める**：Claude、ChatGPT、CursorはいずれもリモートMCPサーバーに対応しています。
2. **質問を1つ決める**：「チャネル別の週次売上」など、今は手作業で集計している質問を選びます。
3. **信頼できるサーバーを選ぶ**：ツールのベンダーが公式に出しているサーバーか、セキュリティの説明が明確なホスト型の提供事業者を選びます。
4. **読み取り専用で始める**：回答が正しいと確認できてから、書き込み操作を検討します。
5. **一度は答え合わせをする**：AIの回答と、いつも見ているレポートの数字を比べます。

開発者であれば、仕様とアーキテクチャの概要を読み、公式SDKで社内システム向けの小さなサーバーを作ってみるのが近道です。作り方は[MCPサーバーの作り方](/jp/blog/how-to-build-mcp-server/)で紹介しています。

### ホスト型サービスでまとめてつなぐ方法

つなぎたいのが業務アプリなら、ホスト型MCPサーバーを使う方法もあります。Awwtomation MCPは、Shopify・HubSpot・GA4など400以上の業務ツールのMCPサーバーを、1つのURLにまとめて提供しています。

```
https://app.awwtomation.com/mcp
```

AIアプリにこのURLを追加してOAuthでサインインし、同意画面でそのアプリに使わせるコネクタにチェックを入れます。トークンを貼り付ける必要はなく、各ツールの認証情報はサーバー側に保管され、AIアプリには渡りません。Commonプランは読み取り専用で、2つの接続まで無料で使えます。有料プランでも新しい接続は読み取り専用で始まり、オーナーか管理者が書き込み操作をオンにするまでデータは変更されません。ツールの呼び出し回数による課金はありません。

新規アカウントはStudioプランの14日間無料トライアルから始まり、カードの登録は不要です。トライアル後はCommonプランに移ります。なお、Awwtomationはワークフロービルダーではないため、決まった時刻に処理を自動実行する機能はありません。ツールが動くのは、AIアプリが会話の中で呼び出したときだけです。対応ツールは[連携一覧](/jp/mcp-integration/)、料金は[料金プラン](/jp/mcp-pricing/)で確認できます。

## 参考資料

- MCPドキュメント「What is the Model Context Protocol」（USB-Cのたとえ）: https://modelcontextprotocol.io/docs/getting-started/intro
- MCPアーキテクチャの概要（ホスト・クライアント・サーバー、プロトコルの範囲）: https://modelcontextprotocol.io/docs/learn/architecture
- MCP仕様の最新リビジョン（LSPからの着想、セキュリティの原則）: https://modelcontextprotocol.io/specification/latest
- MCP仕様 2025-03-26の変更履歴: https://modelcontextprotocol.io/specification/2025-03-26/changelog
- MCP仕様 2025-06-18の変更履歴: https://modelcontextprotocol.io/specification/2025-06-18/changelog
- MCP仕様 2025-11-25の変更履歴: https://modelcontextprotocol.io/specification/2025-11-25/changelog
- MCPブログ、2026-07-28リビジョンの告知（ステートレス化、SDKダウンロード数）: https://blog.modelcontextprotocol.io/posts/2026-07-28/
- MCPブログ、Agentic AI Foundationへの参加（ガバナンス）: https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/
- Linux Foundation、Agentic AI Foundationの設立: https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation
- Anthropic、Model Context Protocolの発表: https://www.anthropic.com/news/model-context-protocol
- Anthropic、MCPの寄贈とAgentic AI Foundationの設立（採用製品、2025年12月の数字）: https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation
- OpenAI Agents SDK v0.0.7のリリースノート（MCP対応）: https://github.com/openai/openai-agents-python/releases/tag/v0.0.7
- Google、I/O 2025でのGeminiのアップデート: https://blog.google/innovation-and-ai/models-and-research/google-deepmind/google-gemini-updates-io-2025/
- Claudeヘルプセンター、リモートMCPを使ったカスタムコネクタ: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- Claude CodeのMCPドキュメント: https://code.claude.com/docs/en/mcp
- MCPドキュメント、ローカルMCPサーバーへの接続: https://modelcontextprotocol.io/docs/develop/connect-local-servers
- OpenAIヘルプセンター、ChatGPTでのカスタムMCPサーバーへの接続: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt
- OpenAI開発者ドキュメント、MCPサーバーの構築（プロンプトインジェクションの注意）: https://developers.openai.com/api/docs/mcp/

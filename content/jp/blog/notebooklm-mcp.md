---
title: "NotebookLMをMCPで操作する方法：公式APIと非公式ツール"
description: "NotebookLM（現Gemini Notebook）をClaudeなどのAIからMCPで扱う方法を整理しました。Google公式サーバーで可能な範囲、企業向けAPI、非公式ツールの危うさを順に説明します。"
h1: "NotebookLM（Gemini Notebook）をMCPでつなぐ：公式サーバーの範囲と非公式ツールのリスク"
slug: "/jp/blog/notebooklm-mcp/"
category: "ツール別ガイド"
primary_keyword: "notebooklm mcp"
secondary_keywords: ["notebooklm mcp サーバー", "notebooklm api", "gemini notebook mcp", "notebooklm claude", "notebooklm mcp 使い方"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "Gemini Notebookへ改名されたNotebookLMには、Google公式のリモートMCPサーバー（`https://notebook.googleapis.com/mcp`）があります。個人アカウント向けのPublic Previewで、扱えるのはノートブックとソースの管理に限られます。AIからノートブックに質問させる手段は、現時点では規約や安全面に不安のある非公式サーバーしかありません。"
faq:
  - q: "NotebookLMをMCPでつなぐ公式の手段はありますか？"
    a: "Googleが提供しています。名称がGemini Notebookに変わった後、Gemini Notebook APIの一部として`https://notebook.googleapis.com/mcp`のリモートMCPサーバーが公開されました。現在は早期アクセスのPublic Previewで、対象は個人のGoogleアカウントに限られます。"
  - q: "公式サーバー経由でAIにノートブックの内容を答えさせられますか？"
    a: "2026年12月8日の時点では対応していません。用意されているツールは、ノートブックとソースを作る、読み出す、一覧にする、更新する操作だけです。ノートブックから情報を取り出す機能は、Googleのロードマップで将来の予定として扱われています。"
  - q: "GitHubにある非公式のNotebookLM MCPサーバーを仕事で使ってもよいですか？"
    a: "おすすめしません。ログイン済みのGoogleアカウントのクッキーをPCに置いて動くため、そのファイルが漏れればセッションを悪用されるおそれがあります。規約に合わない可能性や、ある日動かなくなる可能性についても、作者のREADMEが自ら触れています。"
  - q: "Google Workspaceのアカウントでも公式MCPサーバーを使えますか？"
    a: "2026年12月時点では使えず、Workspaceへの対応はロードマップに載っている段階です。会社で扱うならGoogle CloudのGemini Notebook for businessのAPIが候補ですが、専用のライセンスとIAMロールが要り、Google製のMCPサーバーもありません。"
  - q: "AwwtomationからNotebookLMのノートブックを操作できますか？"
    a: "操作できません。AwwtomationにはNotebookLM（Gemini Notebook）のコネクタがないためです。ノートブックはGoogleの公式MCPサーバーで扱い、元の資料があるGoogleドライブやNotionはAwwtomationでつなぐ、という組み合わせなら1つのAIクライアントにまとめられます。"
---
NotebookLMをMCPで扱うなら、最初の候補はGoogle公式のリモートMCPサーバー（`https://notebook.googleapis.com/mcp`）です。NotebookLMは2026年7月16日にGemini Notebookへ改名されており、このサーバーも新しい名前のAPIの一部として、個人アカウント向けのPublic Previewで提供されています。公式サーバーで操作できるのはノートブックとソースの管理までで、ノートブックへの質問をMCPで行う手段は、今のところリスクを抱えた非公式サーバーしかありません。

## やりたいことから選ぶ

どの方法が合うかは、AIに何をさせたいかと、どのアカウントで使うかで決まります。

- **資料集めを自動化して、ノートブックを作るところまでAIに任せたい（個人アカウント）**：Google公式のMCPサーバーが向いています。ただし、ノートブックの中身についての回答はまだ得られません。
- **ノートブックの中身についてGeminiに相談したい**：MCPを使う必要はありません。Googleの説明では、Geminiアプリの中からノートブックを開いたり新しく作ったりでき、その内容は単体のGemini Notebookと同期されます。
- **会社のGoogle Workspaceアカウントで扱いたい**：公式MCPサーバーはまだ対象外です。Google CloudにあるGemini Notebook for businessのAPIを、IAMで権限を絞って使います。MCPから呼ぶには、そのAPIを包むサーバーを自前で用意します。
- **ClaudeからノートブックにMCPで質問したい**：現状ではコミュニティ製の非公式サーバーしか手段がありません。後半の仕組みとリスクを読んだうえで、個人の検証用にとどめてください。
- **ノートブックに入れる前の元資料をAIに読ませたい**：ノートブックを経由せず、資料が置いてあるサービスをMCPでつなぐ方が近道になることがあります。ドライブやドキュメントについては、Google自身がリモートMCPサーバーを出しています。資料を検索して答える仕組みとMCPをどう使い分けるかは、[MCPとRAGの違い](/jp/blog/mcp-vs-rag/)を読むとつかめます。

## 4つの手段の早見表

2026年12月8日時点の情報で、主な手段を並べると次のようになります。

| 比べる点 | 公式MCPサーバー | for businessのAPI | PleasePrompto版 | jacob-bd版 |
|---|---|---|---|---|
| 提供元 | Google（Gemini Notebook API） | Google Cloud | コミュニティ（非公式） | コミュニティ（非公式） |
| つなぎ方 | リモートMCP（Streamable HTTP） | REST API。Google製のMCPサーバーはない | Chromeをプログラムで操作 | 公開されていない内部APIを直接呼ぶ |
| ログイン | OAuth 2.0のトークン | gcloudのユーザー認証とIAMロール | ブラウザでログインしたセッション | ブラウザから抜き出したクッキー |
| 主な操作 | ノートブックとソースの作成・取得・一覧・更新 | ノートブックの作成・共有・削除、ソース追加、音声解説 | 質問、ソース追加、音声解説 | 質問・生成・共有・削除など55個のツール |
| 注意点 | Public Preview、個人アカウントのみ、質問と生成は不可 | Preview、専用ライセンスが必要 | 2026年9月にアーカイブ済み | サポートなし、クッキーを数週間ごとに再取得 |

左の2列が公式の手段です。業務で使う前提なら、この2つから選ぶのが基本になります。

## 改名と提供状況

NotebookLMという名前は、2026年7月16日のGoogleの発表でGemini Notebookに切り替わりました。この記事では、旧名のNotebookLMと新しい名前を併記します。

Google for Developersには、ノートブックをプログラムから扱うためのGemini Notebook APIが掲載されており、同じ機能をMCPで呼べるリモートサーバーも用意されています。位置づけはどちらも早期アクセスのPublic Previewです。プレビューの間は個人のGoogleアカウントが対象で、Google Workspaceのアカウントからは利用できません。

## 公式MCPサーバーで扱える7つのツール

トランスポートはStreamable HTTPです。ツールを対象ごとに分けると次のとおりです。

**ノートブックを扱うツール**

- `create_notebook`：新しいノートブックを作ります
- `get_notebook`：1冊分の情報を読み出します
- `list_notebooks`：手持ちのノートブックを並べて返します
- `update_notebook`：ノートブックの名前を変えます

**ソースを扱うツール**

- `create_source`：ソースを足します。受け付ける形式は、WebページのURL、YouTube動画、プレーンテキスト、Markdownです
- `get_source`：ソースの詳細と、取り込みがどこまで進んだかを確かめます
- `list_sources`：ノートブックに入っているソースを一覧にします

PDFのようなファイルを入れるツールは、MCP側にはありません。ファイルを足したいときは、REST APIに用意されたアップロード用のエンドポイントを別に呼び出します。

役立つ場面の例を挙げます。新製品の発表前に関連記事を集めるとき、AIに「『価格改定の反応』というノートブックを作って、今日見つけた記事のURLを全部ソースに入れて」と頼めば、ノートブックの準備までを任せられます。読み込んだ内容について尋ねる段階は、今のところGemini Notebookの画面に戻って行います。

## 接続の手順：Claude Codeに登録する例

公式サーバーの認証はOAuth 2.0だけで、APIキーには対応していません。スコープは次の2種類です。

- `https://www.googleapis.com/auth/notebook`：読み書きの両方
- `https://www.googleapis.com/auth/notebook.readonly`：読み取りだけ

もう1つの前提として、接続に使うGoogleアカウントで、Gemini Notebookに一度サインインを済ませておきます。

ローカルで動きを確かめるだけなら、Googleのドキュメントに載っているgcloud CLIの手順が手軽です。1行目でプロジェクトIDを変数に入れ、2行目でGemini Notebook APIを有効にし、3〜4行目でnotebookのスコープを含めてApplication Default Credentialsにログインし、最後の行でアクセストークンを取り出します。

```bash
export PROJECT_ID="YOUR_PROJECT_ID"
gcloud services enable notebook.googleapis.com --project="$PROJECT_ID"
gcloud auth application-default login \
  --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/notebook"
export ACCESS_TOKEN=$(gcloud auth application-default print-access-token)
```

取り出したトークンをClaude Codeに渡すには、`--header`でAuthorizationヘッダーと、使うプロジェクトを示す`x-goog-user-project`ヘッダーを付けて登録します。

```bash
claude mcp add gemini-notebook-api \
  --transport http https://notebook.googleapis.com/mcp \
  --header "Authorization: Bearer $ACCESS_TOKEN" \
  --header "x-goog-user-project: $PROJECT_ID"
```

運用でつまずきやすいのはトークンの寿命です。このトークンは1時間で使えなくなるため、そのたびに取り直してヘッダーを書き換えなければなりません。長時間の作業やチームでの常用には向かない手順だと考えておくとよいでしょう。Claude Code側のヘッダー指定やスコープの考え方は、[Claude CodeのMCP設定](/jp/blog/claude-code-mcp/)にまとめています。

## これから増える予定の機能

Googleが公開しているロードマップには、次の項目が予定として並んでいます。ただし、情報提供が目的で中身は変わりうる、という断り書きが付いています。

- Google Workspaceのアカウントで使えるようにする
- ノートブックとソースを削除できるようにする
- Googleドライブ上のファイルをソースにする
- ノートブックから情報を取り出す
- 成果物を生成する

AIからノートブックに質問できるようになるかどうかは、4つ目の項目の実装しだいです。

## Workspaceで使う場合：Gemini Notebook for businessのAPI

会社の環境で使いたい場合、公式MCPサーバーの代わりになるのが、Google Cloudで提供されている企業向けGemini Notebook for businessのAPIです。こちらもPreviewで、ドキュメントのURLには旧名NotebookLM Enterpriseの名残として`notebooklm-enterprise`という文字列が入っています。

呼び出せるのは、Gemini Notebook for businessのライセンスが有効なユーザーアカウントに限られます。そのうえで、IAMの`roles/discoveryengine.notebookLmUser`（表示名はCloud NotebookLM User）を管理者から割り当ててもらう必要があります。

APIで行える操作は次のとおりです。

- ノートブック：作成、取得、一覧表示、削除、共有
- ソース：追加、アップロード、削除
- 音声解説：作成（同じノートブックで同時に作れるのは1つまで）

気をつけたいのは、このAPIに対応するGoogle製のMCPサーバーがドキュメントに見当たらない点です。ClaudeなどからMCPで呼びたいなら、内部でAPIを呼ぶMCPサーバーを自社で書くことになります。TypeScriptやPythonでサーバーを組み立てる流れは、[MCPサーバーの作り方](/jp/blog/how-to-build-mcp-server/)を参考にしてください。

## コミュニティ製の非公式サーバー

GitHubで名前を見かけることの多い2つのNotebookLM用MCPサーバーは、どちらもGoogleが公開しているAPIを使っていません。公式には存在しない「ノートブックに質問する」機能を、ブラウザ操作や非公開の内部APIで補っています。便利さとリスクは、どちらもこの仕組みから生まれています。

### PleasePrompto/notebooklm-mcp

Patchrightというツールで実際のChromeを動かし、人が画面を触るのと同じ形でノートブックに話しかけたり、ソースを足したり、音声解説を作ったりします。最初に`setup_auth`を実行するとChromeが立ち上がり、そこでGoogleにログインすると、そのクッキーがユーザー別のChromeプロファイルに残ります。READMEによれば、認証情報を暗号化して保存する機能はなく、フォルダを分けて管理しているだけです。

リポジトリは2026年9月にアーカイブされました。READMEでは、更新もサポートも終了したこと、外部サービスの変更で動かなくなりうることが告知されています。

### jacob-bd/gemini-notebook-mcp-cli

以前はnotebooklm-mcp-cliという名前でした。`nlm`コマンドとMCPサーバーを組み合わせた構成で、MCPから呼べるツールは55個あります。`nlm login`を実行すると専用のブラウザプロファイルが開き、ログインが終わるとクッキーを自動で抜き出します。このクッキーは2〜4週間ほどで切れるとされています。

READMEの免責事項は率直です。呼び出している内部APIは公開されておらず予告なく変わる可能性があること、ブラウザのクッキーを抜き出す必要があること、Googleの利用規約に合っていない可能性があることを挙げ、個人の実験に限って自己責任で使うよう求めています。

## 非公式サーバーで気をつける3つの点

**ログイン状態そのものを預けることになります。** 2つのサーバーはどちらも、Googleにログインした後のクッキーをPC上に置いて動きます。Google自身も、盗まれたセッションクッキーを使えば本人になりすましてWebのセッションを奪えることを、管理者向けヘルプで注意点として挙げています。保存場所のファイルやプロファイルが流出した場合、影響はノートブックにとどまらず、そのGoogleアカウントのセッション全体に及ぶおそれがあります。

**規約に照らして問題ないかが曖昧です。** 個人アカウントでGemini Notebookを使うときにはGoogleの利用規約が、仕事のアカウントではGoogle Cloudの規約などが適用されます。Googleの利用規約には、機械可読の指示に反して自動化された手段でコンテンツにアクセスすることや、保護のための仕組みをかいくぐることを禁じる条項があります。非公式サーバーがこれに該当するとGoogleが個別に示したわけではありませんが、jacob-bd版の作者自身が規約に合わない可能性を認めています。会社のアカウントで試す前に、社内のセキュリティ担当者の判断を仰いでください。

**動き続ける保証がありません。** 内部APIや画面の作りは、Googleの都合で予告なく変わります。広く使われていたPleasePrompto版が更新を終えたように、業務の流れに組み込んだ後で急に止まることも起こりえます。

MCPサーバーを選ぶときの一般的な確認事項は、[MCPのセキュリティ対策](/jp/blog/mcp-security/)を参考にしてください。

## Awwtomationとの関係

Awwtomation MCPにはNotebookLM（Gemini Notebook）のコネクタがありません。非公式サーバーのように、ブラウザのクッキーを使ってつなぐこともしません。

役に立つのは、ノートブックに入れる前の資料を扱う場面です。[連携一覧](/jp/mcp-integration/)には、資料の置き場所になりやすい[Googleドライブ（英語）](/mcp-servers/google-drive/)、[Googleドキュメント（英語）](/mcp-servers/google-docs/)、[Notion](/jp/notion-mcp/)が入っています。GoogleドライブとGoogleドキュメントは自社のGoogle CloudのOAuthクライアントを使って、Notionはインテグレーションのシークレットを使って接続します。これらの認証情報はAwwtomationのサーバー側で暗号化して保管され、AIクライアントの側は`https://app.awwtomation.com/mcp`というURLにOAuthでサインインするだけで済みます。

1つのAIクライアントに、Googleの公式MCPサーバーとAwwtomationの両方を登録して使い分けることもできます。まず試すなら、0ドルのCommonプランで2つまで接続でき、この段階では読み取りだけが許可されます。ほかのプランは[料金プラン](/jp/mcp-pricing/)で確認できます。

## 参考資料

- NotebookLMからGemini Notebookへの名称変更（Google公式ブログ、2026年7月16日）: https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/
- Gemini Notebookの詳細（NotebookLMヘルプ日本語版）: https://support.google.com/gemininotebook/answer/16164461?hl=ja
- Gemini Notebookのプライバシーと利用規約（NotebookLMヘルプ日本語版）: https://support.google.com/gemininotebook/answer/17004255?hl=ja
- Gemini Notebook APIの概要（Google for Developers）: https://developers.google.com/notebook/docs
- Gemini Notebook APIのMCPサーバー（Google for Developers）: https://developers.google.com/notebook/docs/mcp
- Gemini Notebook APIの認証（Google for Developers）: https://developers.google.com/notebook/docs/authentication
- Gemini Notebook APIのロードマップ（Google for Developers）: https://developers.google.com/notebook/docs/roadmap
- ノートブックを作成して管理する（API）（Gemini Notebook for business、Google Cloudドキュメント日本語版）: https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/api-notebooks?hl=ja
- ノートブックのソースの管理（API）（Gemini Notebook for business、Google Cloudドキュメント）: https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/api-notebooks-sources
- ノートブックの音声解説を管理する（API）（Google Cloudドキュメント日本語版）: https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/api-audio-overview?hl=ja
- Google利用規約（日本語版）: https://policies.google.com/terms?hl=ja
- セッションのバインドでクッキーの盗難を防ぐ（Google Workspace管理者ヘルプ）: https://knowledge.workspace.google.com/admin/security/prevent-cookie-theft-with-session-binding
- GoogleのリモートMCPサーバーの対応プロダクト一覧（Google Cloudドキュメント）: https://docs.cloud.google.com/mcp/supported-products
- PleasePrompto/notebooklm-mcp（GitHub）: https://github.com/PleasePrompto/notebooklm-mcp
- jacob-bd/gemini-notebook-mcp-cli（GitHub）: https://github.com/jacob-bd/gemini-notebook-mcp-cli

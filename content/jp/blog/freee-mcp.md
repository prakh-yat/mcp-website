---
title: "freee MCP入門：公式freee-mcpの導入と安全な使い方"
description: "freeeの会計や人事労務のデータをClaudeやCodexから扱える公式MCPサーバー「freee-mcp」について、リモート版とOSS版の選び方、登録方法、誤登録を防ぐ設定をまとめました。"
h1: "freee MCP入門：公式freee-mcpでfreeeのデータをClaudeやCodexから扱う手順"
slug: "/jp/blog/freee-mcp/"
category: "ツール別ガイド"
primary_keyword: "freee mcp"
secondary_keywords: ["freee-mcp", "freee mcp claude", "freee mcp 設定", "freee リモートmcp", "freee api mcp"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "freee-mcpはフリー株式会社の公式MCPサーバーです。接続先は同社が運用する`https://mcp.freee.co.jp/mcp`で、ClaudeやCodexに登録してfreeeアカウントで認可すれば動きます。Awwtomationはfreeeに対応していないため、freeeだけは公式サーバーを使います。"
faq:
  - q: "freee-mcpに利用料はかかりますか？"
    a: "freee-mcp本体はApache-2.0で公開されたOSSで、freeeの発表や解説記事に本体の料金は書かれていません。気をつけたいのはfreee側の契約で、プランや契約内容によってはfreee APIそのものが使えないとfreeeは説明しています。AIクライアントの利用料も別途必要です。"
  - q: "リモート版とOSS版、迷ったらどちらですか？"
    a: "迷ったらリモート版です。エンドポイントを登録してログインすれば済み、アップデートもfreeeに任せられます。OSS版が必要になるのは、freeeサインやファイルの送信を扱いたいときと、自社で登録したfreeeアプリの権限に絞って動かしたいときです。"
  - q: "ChatGPTからfreee-mcpを呼び出せますか？"
    a: "2026年12月8日時点で、freeeが公開している手順はClaude・Claude Code・Codex向けで、ChatGPT用の案内は見つかりませんでした。試す場合はOpenAIの手順でリモートMCPサーバーとして登録し、読むだけの依頼で挙動を見てから本格的に使ってください。"
  - q: "顧問先が複数ある場合はどう切り替えますか？"
    a: "`freee_list_companies`で所属先の事業所を確認し、`freee_set_current_company`で対象を変えます。リクエストに含まれる`company_id`と選択中の事業所が食い違うとエラーが返るため、登録や更新を頼む前に今どの事業所を見ているかを確かめる習慣をつけてください。"
  - q: "仕訳の誤登録や誤削除はどう防ぎますか？"
    a: "AIクライアント側で、データを書き換えるツールを「承認が必要」に、使う予定のないツールを「ブロック」に設定します。さらにAI用のfreeeユーザーには業務に要る権限だけを与え、AIが入れた内容は担当者がチェックしてから確定させます。"
  - q: "Awwtomation経由でfreeeにつなげますか？"
    a: "つなげません。Awwtomationのカタログにfreeeは入っていないためです。freeeは公式のfreee-mcpで、SlackやNotion、HubSpotといったほかの業務ツールはAwwtomationで、と分けて同じAIクライアントに登録する使い方になります。"
---
freeeのデータをAIから扱うには、フリー株式会社が公式に公開しているMCPサーバー「freee-mcp」を使うのが基本です。Claudeなどのクライアントに`https://mcp.freee.co.jp/mcp`を登録し、freeeアカウントでログインして許可を与えれば、会計や人事労務のAPIを呼び出せる状態になります。作成・更新・削除までこなせるサーバーなので、はじめは閲覧だけの依頼で試し、書き込みの前には承認を求める設定にしておきましょう。

なお、Awwtomation MCPはfreeeのコネクタを持っていません。この記事で紹介する接続方法は、すべてfreeeの公式サーバーを使うものです。

## 最初に決めること：リモート版かOSS版か

freee-mcpには、freeeのサーバー上で稼働するリモート版と、手元のPCで起動するOSS版の2つの形があります。READMEがすすめているのはリモート版で、たいていの用途はこちらで足ります。

| 比較の観点 | リモート版を選ぶと | OSS版を選ぶと |
|---|---|---|
| 起動する場所 | freee社が用意したサーバー上 | 利用者自身のPC。Node.js v18以上が推奨 |
| 初期設定 | エンドポイントを登録し、freeeにサインイン | freeeアプリストアでアプリを登録し、`npx freee-mcp configure`を実行 |
| ブラウザ版のclaude.aiから | 呼び出せる | 呼び出せない |
| 片方だけが持つ機能 | サーベイ、開業、人事評価 | `freee_file_upload`によるファイル送信、`freee-sign-mcp`によるfreeeサイン |
| アップデート | freeeに任せられる | 利用者が自分で対応 |

freeeサインについては、2026年12月8日時点でリモート版がまだ準備中です。今すぐ使いたいなら、ローカルで`freee-sign-mcp`を起動する以外に方法はありません。また、申告・サーベイ・開業・人事評価のAPIは、契約しているプランや操作するユーザーの権限といった条件がそろって初めて使えます。

手元で動かすサーバーと外部にホストされたサーバーの一般的な違いは、[リモートMCPサーバーとローカルMCPサーバーの比較（英語）](/blog/remote-vs-local-mcp-servers/)で整理しています。

## freee-mcpの成り立ちと対応範囲

freee-mcpは2つの部品でできています。1つ目のMCPサーバーは、freee APIへのリクエストを組み立てて送り、認証や入力値のチェックも受け持ちます。2つ目のAgent Skillsは、APIリファレンスと作業手順をAIに読ませるための資料で、数多くのエンドポイントから目的に合うものを選ぶ手助けをします。

出発点はfreeeのエンジニアが個人で作ったOSSで、のちにfreeeが公式プロジェクトとして引き取り、Apache-2.0ライセンスで配布しています。歩みを日付順に並べると次のようになります。

- **2026年3月2日**：OSSとしての公開日です。対象は会計・人事労務・請求書・工数管理・販売の5領域で、APIはおよそ270本でした。
- **2026年3月27日**：freeeが運用するリモート版がスタートしました。
- **2026年7月**：Claudeのコネクタディレクトリに、freee K.K.が提供するコネクタとして載りました。
- **2026年12月8日時点**：READMEの記載では、扱えるのは13のfreee APIとfreeeサインで、操作の数は640です。

13のAPIの内訳は、会計、人事労務、請求書、工数管理、販売、IT管理、固定資産、債権管理、業務委託管理、サーベイ、開業、人事評価、申告です。範囲は更新のたびに増えているので、導入前にGitHubのREADMEで最新の一覧を見ておくと確実です。MCPサーバーの基本から知りたい場合は、先に[MCPサーバーとは](/jp/blog/what-is-mcp-server/)をお読みください。

## クライアントごとの登録方法

### Claude（Web版・デスクトップ版）

Claudeでは、コネクタディレクトリからfreeeを選ぶのがもっとも手数の少ない方法です。

1. 「カスタマイズ」の中の「コネクタ」を開き、ディレクトリの一覧からfreeeを見つけます。
2. 「接続」を押すとfreeeのログイン画面に移るので、サインインしてアクセスを認めます。
3. 会話で使うときは、入力欄の「+」からコネクタのメニューを開いてfreeeを有効にします。

ディレクトリ経由で入れたfreeeは、Commonプランに設けられたカスタムコネクタ1つの上限には数えられません。

ディレクトリを通さずURLで登録したいときは、「コネクタ」画面の「+」から「カスタムコネクタを追加」を選び、名前を`freee`、URLを`https://mcp.freee.co.jp/mcp`として保存します。続けて連携ボタンを押し、freee側での認可を済ませます。

URLは一文字ずつ確認してください。freeeは公式以外のアドレスを入れないよう注意喚起しています。似せたURLを登録してしまうと、会計データを第三者に渡すことになりかねないためです。

Agent Skillsも追加しておくと、AIがエンドポイントを選び違える場面が減ります。GitHubのReleasesにある`freee-api-skill.zip`を取得し、「カスタマイズ」内の「スキル」から読み込ませます。コネクタの追加や管理をClaude全体で見直したい場合は、[ClaudeでMCPを設定する方法](/jp/blog/claude-mcp-setup/)が参考になります。

### Claude Code

freeeが配布しているプラグインを入れれば、リモート版への接続とAgent Skillsが一度にそろいます。マーケットプレースの登録とプラグインの導入は、次の2行で終わります。

```bash
claude plugin marketplace add freee/freee-mcp
claude plugin install freee-mcp@freee-mcp-marketplace
```

導入が済んだら、Claude Codeの中で`/mcp`を実行し、一覧の`freee`を選んでブラウザからログインします。スキルは要らず、サーバーへの接続だけでよい場合は、プラグインを使わずに次のコマンドで登録できます。

```bash
claude mcp add --transport http freee https://mcp.freee.co.jp/mcp
```

スコープの選び方や権限ルールの書き方は、[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)にまとめました。

### Codex

Codexでは、最初にCLIからfreeeのマーケットプレースを登録します。

```bash
codex plugin marketplace add freee/freee-mcp
```

次にCodexを立ち上げて`/plugins`を開き、一覧から`freee-mcp`を選んで「Install plugin」を実行すれば完了です。config.tomlを使った設定方法は[CodexのMCP設定](/jp/blog/codex-mcp-setup/)で扱っています。

### OSS版を手元で起動する

自社で登録したfreeeアプリを通して動かしたい場合は、次の流れで準備します。

1. [freeeアプリストア](https://app.secure.freee.co.jp/developers)でアプリを新規登録し、コールバックURLに`http://127.0.0.1:54321/callback`を指定します。
2. 発行されたClient IDとClient Secretを保管し、権限（スコープ）は使うものにだけチェックを付けます。
3. 設定ウィザードを起動するコマンド`npx freee-mcp configure`を実行します。対話形式で、認証情報の入力、OAuthでの認可、操作する事業所の選択まで案内されます。
4. 仕上げに、`configure`が表示する設定をClaude Desktopの設定ファイルへ書き写します。内容は次のとおりです。

```json
{
  "mcpServers": {
    "freee": {
      "command": "npx",
      "args": ["freee-mcp"]
    }
  }
}
```

### ChatGPTやそのほかのクライアント

ここに挙げた以外のAIツールについて、READMEは各ツールの説明に沿ってリモートMCPサーバーとして登録するよう案内するにとどめています。2026年12月8日の時点で、ChatGPT向けの手順をfreee自身が出している例は見当たりませんでした。ChatGPTでリモートサーバーを登録する一般的な流れは、[ChatGPTでMCPを設定する方法](/jp/blog/chatgpt-mcp-setup/)を参照してください。

## ツールの構成と、最初に試したい依頼

freee-mcpのツールは、操作の土台を整えるものと、freee APIを実際に呼ぶものの2系統に分かれます。

- **土台を整えるツール**：事業所を一覧する`freee_list_companies`、選択中の事業所を返す`freee_get_current_company`、対象を切り替える`freee_set_current_company`、ログイン状態を調べる`freee_auth_status`などです。
- **APIを呼ぶツール**：GETからDELETEまで、HTTPメソッドに対応した`freee_api_get`・`freee_api_post`・`freee_api_put`・`freee_api_patch`・`freee_api_delete`がそろっています。複数件を一度に扱う`freee_api_bulk_get`と`freee_api_bulk_write`、呼べるエンドポイントを確かめる`freee_api_list_paths`も用意されています。

指定したAPIパスはOpenAPIのスキーマと突き合わせて自動でチェックされます。それでも初回は読むだけの依頼にしておくのが無難です。たとえば経理担当者が月初に確認したいことを、次のように頼んでみます。

> 10月に計上した取引で、入金がまだのものを取引先別に一覧にしてください。

毎月同じ形のデータを作る作業については、過去の実績を手本として読ませるやり方がREADMEで紹介されています。

> 9月分の出張旅費の精算申請を見本にして、10月分の申請を下書きしてください。freeeへの登録はしないでください。

見本を渡すと、勘定科目や税区分、取引先の選び方がぶれにくくなります。登録そのものは、下書きを人が確認したあとに改めて頼めば十分です。

## 会計データを守るための設定

帳簿や給与の情報は、誤って書き換えたときの影響が大きいデータです。導入の段階で次の5点を決めておきましょう。

1. **書き換えるツールは承認制にする。** 作成・変更・削除にあたるのは`freee_api_post`・`freee_api_put`・`freee_api_patch`・`freee_api_delete`・`freee_api_bulk_write`です。Claudeならコネクタの画面でツールごとに「承認が必要」か「ブロック」を指定できるので、これらを「常に許可」にはしないでください。
2. **AI用のfreeeユーザーの権限を絞る。** freee APIは、リクエストしたユーザーに許されていない操作をエラーで拒否します。言い換えると、AIにできることの上限はログインに使ったアカウントの権限です。OSS版なら、アプリ側の権限も「参照」と「作成・更新」に分けて設定できます。freeeも、漏えいや誤操作を防ぐために必要な項目だけを許可するよう求めています。
3. **事業所を確かめてから書き込む。** 複数の事業所に属していると、リクエストの`company_id`と選択中の事業所が一致していなければなりません。顧問先を行き来する会計事務所では、登録を頼む前に`freee_get_current_company`で対象を確認する手順を決めておくと安心です。
4. **契約とリクエスト数の上限を把握する。** 契約によってはfreee APIが使えないことがあります。また、短時間に大量のデータを取得すると、リクエスト数の上限にかかる場合もあります。
5. **確定は人が行う。** AIが選んだ勘定科目や税区分は、担当者が目を通してから確定させてください。業務でMCPを使う際のリスクと備えは、別記事の[MCPのセキュリティ対策](/jp/blog/mcp-security/)にまとめました。

## Awwtomationと組み合わせる場合

Awwtomation MCPのカタログにfreeeは含まれていないため、freeeへの接続は前述の公式サーバーで行ってください。Awwtomationで扱える会計ソフトは[QuickBooks（英語）](/mcp-servers/quickbooks/)、[Xero（英語）](/mcp-servers/xero/)、MYOB、FreshBooks、Sage、Zoho Books、Waveです。会計事務所での活用例は[会計・記帳業務向けのページ（英語）](/industries/accounting/)にあります。

freeeと、それ以外の業務ツールを同じAIから使いたい場合は、freeeの公式サーバーに加えてAwwtomationのURL（`https://app.awwtomation.com/mcp`）も登録します。Awwtomationは[Slack](/jp/slack-mcp/)、[Notion](/jp/notion-mcp/)、[HubSpot](/jp/hubspot-mcp/)をはじめ320を超えるビジネスツールを1本のURLにまとめており、AIクライアントからはOAuthでサインインするだけで使えます。ClaudeのCommonプランでも、freeeをディレクトリから、Awwtomationをカスタムコネクタの1枠で追加すれば両方を並べられます。

料金面では、AwwtomationのCommonプランが読み取り専用で2接続まで使えます。新規登録時にはStudioプランをカード不要で14日間試せます。プランごとの違いは[料金プラン](/jp/mcp-pricing/)で確認できます。

## 参考資料

- freee-mcp（GitHubリポジトリ・README）: https://github.com/freee/freee-mcp
- freee-mcp（npmパッケージ）: https://www.npmjs.com/package/freee-mcp
- freee、MCPサーバー「freee-mcp」をOSSとして公開（フリー株式会社、2026年3月2日）: https://corp.freee.co.jp/news/20260302freee_mcp.html
- freee、「freee-mcp」のリモート版の提供を開始（フリー株式会社のプレスリリース、2026年3月27日）: https://digitalpr.jp/r/131610
- freee-mcpとは（freee公式のバックオフィス基礎知識、OSS版とリモート版の比較・導入手順）: https://www.freee.co.jp/kb/kb-ai/freee-mcp/
- freee-mcp（リモート版）を設定して利用する（freeeヘルプセンター）: https://support.freee.co.jp/hc/ja/articles/56390747520537
- エラーレスポンス（freee Developers Community、ユーザー権限とアプリ権限のエラー）: https://developer.freee.co.jp/reference/40x-checkpoint
- Claudeのコネクタディレクトリに掲載されたfreee: https://claude.com/marketplace/connectors/freee
- リモートMCPを使用したカスタムコネクタの開始（Claudeヘルプセンター日本語版）: https://support.claude.com/ja/articles/11175166
- コネクタを使用してClaudeの機能を拡張する（Claudeヘルプセンター日本語版、ツール権限）: https://support.claude.com/ja/articles/11176164
- Claude CodeでMCPを使う（Claude Codeドキュメント日本語版）: https://code.claude.com/docs/ja/mcp

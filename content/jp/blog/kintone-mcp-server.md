---
title: "kintone MCPサーバー入門：公式版の認証設定とツール一覧"
description: "サイボウズ公式のkintoneローカルMCPサーバーをClaudeやCursorにつなぐ手順です。APIトークンとパスワードのどちらを使うか、3つの導入方法、29のツールと使えない操作を整理しました。"
h1: "kintone MCPサーバー入門：サイボウズ公式版をClaudeやCursorにつなぐ認証設定と導入手順"
slug: "/jp/blog/kintone-mcp-server/"
category: "ツール別ガイド"
primary_keyword: "kintone mcpサーバー"
secondary_keywords: ["kintone mcp", "@kintone/mcp-server", "kintone mcp 設定", "kintone claude", "kintone apiトークン"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "サイボウズがOSSで公開している公式のローカルMCPサーバーを使うと、kintoneのレコードやアプリをAIから扱えます。導入はClaude Desktopの拡張機能、Docker、npmの3通りで、起動時にkintoneのURLと認証情報（APIトークンか、ログイン名とパスワード）を渡します。"
faq:
  - q: "kintoneのMCPサーバーを使うのに費用はかかりますか？"
    a: "サーバー本体はApache 2.0ライセンスで公開されたオープンソースなので無料です。ただしkintone自体の契約は必要です。また、APIサポート窓口で扱う対象には入っていないため、不具合の報告や機能の要望はGitHubのIssuesに出します。"
  - q: "ブラウザ版のclaude.aiやChatGPTからkintoneのデータを触れますか？"
    a: "公式のMCPサーバーは利用者のPC上で動く形式なので、Claude Desktop、Claude Code、Cursorのようにサーバーを起動できるクライアントが前提です。Web版から登録できるのはドキュメント検索専用のkintone Documentation MCPサーバーで、こちらは実際のkintone環境には一切触れません。"
  - q: "複数のアプリをAPIトークンで扱うにはどうしますか？"
    a: "トークンはアプリ単位で発行されるので、対象のアプリごとに1つずつ用意します。そのうえで`KINTONE_API_TOKEN`にカンマで区切って並べます。1つのサーバーに渡せるトークンは9個までです。"
  - q: "添付ファイルの読み書きはできますか？"
    a: "取り出すことはできます。保存先のフォルダを`KINTONE_ATTACHMENTS_DIR`で決めておけば、`kintone-download-file`がそこにファイルを書き出します。反対に、レコードを登録・更新する際に添付ファイルフィールドへ値を入れることはできません。"
  - q: "ゲストスペースにあるアプリも対象になりますか？"
    a: "対象外です。READMEの制限事項として、ゲストスペースの中のアプリには届かないことが明記されています。"
  - q: "Awwtomation経由でkintoneにつなげますか？"
    a: "つなげません。Awwtomationのカタログにkintoneが入っていないためです。kintoneはサイボウズ公式のMCPサーバーで接続し、SlackやNotion、Gmailなどカタログにあるツールの分だけAwwtomationを同じAIクライアントに追加する、という使い分けになります。"
---
kintoneのデータをAIに扱わせたいなら、サイボウズがOSSとして公開している公式のローカルMCPサーバーを導入します。Claude Desktopの拡張機能（MCPBファイル）、Docker、npmの3つから導入方法を選び、kintoneのURLと、APIトークンまたはログイン名・パスワードを渡して起動すれば準備は完了です。

用意されているツールは29個あり、レコードの読み書きや削除、フォームの変更、アプリの新規作成まで含まれます。いきなり広い権限を渡さず、必要な操作だけを許したAPIトークンから使い始めるのが安全です。なお、このサーバーはkintoneのAPIサポート窓口の対象外で、Awwtomation MCPにもkintoneのコネクタはありません。

## サイボウズ公式MCPサーバーの基本

「kintoneローカルMCPサーバー」のリリースが告知されたのは2025年8月28日です。コードの置き場所はGitHubの`kintone/mcp-server`で、誰でもApache 2.0ライセンスの条件で利用できます。主な特徴は次の5点です。

- **提供元**：サイボウズです。GitHubでは`kintone`という組織名で公開されています。
- **動作する場所**：利用者のPCです。AIクライアントとはstdioでやり取りするローカル型のサーバーです。
- **入手できる形式**：MCPBファイル、Dockerイメージの`ghcr.io/kintone/mcp-server`、npmの`@kintone/mcp-server`の3種類があります。
- **認証方法**：APIトークンか、ログイン名とパスワードの組み合わせのどちらかです。
- **サポート体制**：APIサポート窓口では受け付けていません。不具合や要望はGitHubのIssuesに書き込みます。

MCPという仕組みの基本は[MCPとは](/jp/blog/what-is-mcp/)、手元で動かすサーバーとクラウドのサーバーの違いは[リモートMCPサーバーとローカルMCPサーバーの比較（英語）](/blog/remote-vs-local-mcp-servers/)にまとめています。

## 導入前に決めること：認証をどちらにするか

インストールより先に、AIにどこまで任せるかを考えて認証方法を選んでおくと、あとで設定をやり直さずに済みます。

| 判断のポイント | ログイン名とパスワード | APIトークン |
|---|---|---|
| AIが届く範囲 | そのユーザーがkintone上で行える操作の全部 | トークンを発行したアプリの中だけ |
| 権限を決めるもの | ユーザーに付いているアクセス権 | トークンに付けたアクセス権で、アプリ側の設定よりこちらが優先 |
| 事前の作業 | とくに要らない | アプリごとに発行し、1つのアプリで20個まで |
| 気をつけたい点 | 設定ファイルにパスワードを書くことになる | ライトコースでは使えない |
| 合っている用途 | アプリを作ったりスペースを操作したりする作業まで任せる | 特定のアプリでレコードを読み書きする |

判断がつかないときはAPIトークンから始めましょう。発行はアプリの画面で行います。

1. 対象のアプリで「設定」タブを開き、「カスタマイズ／サービス連携」の中の「APIトークン」に進みます。
2. 「生成する」を押してトークンを作り、AIに許す操作のアクセス権にだけチェックを付けて保存します。
3. 「アプリを更新」を押すまで変更は反映されないので、忘れずにクリックします。

kintoneヘルプの説明では、トークンに付けたアクセス権は、アプリに設定したアクセス権がどうなっていても優先して適用されます。レコードを読ませるだけの用途なら、「レコード閲覧」以外のチェックは外しておきましょう。

## 導入方法1：MCPBファイルをClaude Desktopに入れる

使うクライアントがClaude Desktopだけなら、設定ファイルに触れずに済むこの方法がもっとも簡単です。

1. GitHubのリリース一覧を開き、いちばん新しい`kintone-mcp-server.mcpb`を入手します。
2. Claude Desktopの設定画面で、「デスクトップアプリ」にある「拡張機能」のページへ移動します。
3. 入手したファイルをそのページにドラッグ＆ドロップし、表示される確認で「インストール」を選びます。
4. 続く設定画面に、kintoneのベースURL（`https://example.cybozu.com`のような形）とユーザー名、パスワードを入れます。

## 導入方法2：Docker（Claude Code・Cursor）

Claude CodeとCursorの場合は、どうやってサーバーを起動するかをJSONで記述します。ファイルについてはREADMEに例があり、Claude Codeは`.mcp.json`、Cursorは`.cursor/mcp.json`を使う形で紹介されています。Dockerのコンテナとして起動し、APIトークンで認証する場合は次のように書きます。

```json
{
  "mcpServers": {
    "kintone": {
      "type": "stdio",
      "command": "docker",
      "args": [
        "run", "-i", "--rm",
        "-e", "KINTONE_BASE_URL",
        "-e", "KINTONE_API_TOKEN",
        "ghcr.io/kintone/mcp-server:latest"
      ],
      "env": {
        "KINTONE_BASE_URL": "https://example.cybozu.com",
        "KINTONE_API_TOKEN": "your-api-token"
      }
    }
  }
}
```

`.mcp.json`は、リポジトリにコミットして共有されることが多いファイルです。トークンやパスワードをそのまま書き込むのではなく、Claude Codeであれば`"KINTONE_API_TOKEN": "${KINTONE_API_TOKEN}"`と書いておくと、読み込み時に手元の環境変数の値へ置き換わります。ログイン名とパスワードで認証したい場合は、`KINTONE_API_TOKEN`を外し、代わりに`KINTONE_USERNAME`と`KINTONE_PASSWORD`を設定してください。

## 導入方法3：npm

Dockerを使わない場合は、Node.js 22以上を用意したうえで`npm install -g @kintone/mcp-server`を実行し、パッケージをグローバルに入れます。Claude Codeへの登録は1行で済みます。

```bash
claude mcp add --env KINTONE_BASE_URL=https://example.cybozu.com --env KINTONE_API_TOKEN=your-api-token --transport stdio kintone -- kintone-mcp-server
```

このコマンドでは、サーバー名の前に`--transport stdio`を入れています。`--env`のすぐ後にサーバー名を書くとエラーになるためです。スコープの使い分けなど、Claude Code側の設定は[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)で詳しく説明しています。

### 環境変数を目的別に整理する

- **必ず指定するもの**：接続するkintoneのベースURLを`KINTONE_BASE_URL`に入れます。
- **認証に使うもの**：パスワードで認証するなら`KINTONE_USERNAME`と`KINTONE_PASSWORD`、トークンで認証するなら`KINTONE_API_TOKEN`です。トークンはカンマで区切れば9個まで並べられます。
- **Basic認証をかけている環境**：認証用のIDを`KINTONE_BASIC_AUTH_USERNAME`、パスワードを`KINTONE_BASIC_AUTH_PASSWORD`として渡します。
- **セキュアアクセスを使っている環境**：クライアント証明書のファイルを`KINTONE_PFX_FILE_PATH`、そのパスワードを`KINTONE_PFX_FILE_PASSWORD`で渡します。このときのベースURLは、`.s.cybozu.com`で終わるものに変わります。
- **社内プロキシを通る環境**：プロキシのURLを`HTTPS_PROXY`に入れます。
- **添付ファイルを取り出す場合**：`kintone-download-file`の保存先として`KINTONE_ATTACHMENTS_DIR`を指定します。

優先順位にも決まりがあります。パスワードとトークンの両方が設定されていればパスワード認証が使われます。同じ項目をコマンドライン引数と環境変数の両方で渡した場合は、引数の値が採用されます。

## 29のツールと、慎重に扱いたい操作

どのツールも、読み取り専用なのか、元に戻せない操作なのかを、MCPのツール注釈としてクライアントに知らせます。対象ごとに、読むツールと変えるツールを分けて並べます。

- **レコード**
  - 読む：`kintone-get-records`、`kintone-get-record-comments`、`kintone-download-file`
  - 変える：`kintone-add-records`、`kintone-update-records`、`kintone-delete-records`、`kintone-update-statuses`、`kintone-add-record-comment`
- **アプリ**
  - 読む：`kintone-get-apps`、`kintone-get-app`、`kintone-get-general-settings`、`kintone-get-process-management`、`kintone-get-customization`、`kintone-get-app-deploy-status`
  - 変える：`kintone-add-app`、`kintone-deploy-app`、`kintone-update-general-settings`
- **フォーム**
  - 読む：`kintone-get-form-fields`、`kintone-get-form-layout`
  - フィールドを変える：`kintone-add-form-fields`、`kintone-update-form-fields`、`kintone-delete-form-fields`
  - レイアウトを変える：`kintone-update-form-layout`、`kintone-patch-form-layout`
- **スペース**：中身の確認は`kintone-get-space`で行い、変更にはテンプレートから作る`kintone-add-space-from-template`、設定を変える`kintone-update-space`、消してしまう`kintone-delete-space`の3つを使います。
- **横断検索**：`kintone-search`がkintone全体を検索します。この分類に変更系のツールはありません。

アプリの作成が2段階になっている点は覚えておきましょう。`kintone-add-app`で作られるアプリは動作テスト環境に置かれるだけで、運用環境で使えるようにするには別ツールの`kintone-deploy-app`を呼ぶ必要があります。`kintone-deploy-app`と削除系のツールは破壊的な操作に分類されるため、クライアント側の承認設定を「常に許可」にするのは避けてください。

使い始めは、読むだけの依頼がおすすめです。営業チームの案件管理アプリを想定すると、たとえば次のように頼めます。

> 案件管理アプリから、受注予定日が今月なのにステータスが「見積中」で止まっているレコードを抜き出して、担当者ごとに件数を教えて。

## READMEに書かれた制限とAPIの上限

できないことも把握しておきましょう。READMEには3つの制限が挙がっています。

- 添付ファイルフィールドは、レコードを登録・更新するときに指定できません。
- ユーザー選択、組織選択、グループ選択のフィールドに値を入れられるのは、そのフィールドに選択肢を設定してある場合に限られます。
- ゲストスペースの中にあるアプリには届きません。

このMCPサーバーの通信は、kintoneのREST APIを経由します。cybozu developer networkの共通仕様では、1つのアプリに対する1日のリクエスト数に上限があり、スタンダードコースで10,000件、ワイドコースで100,000件と定められています。この枠はほかの連携サービスと共有なので、AIに大量のレコードを処理させる日は残りの枠にも目を配ってください。

## 開発者向け：ドキュメントを調べるリモートMCPサーバー

サイボウズはもう1つ、「kintone Documentation MCPサーバー」を`https://mcp.cybozu.dev/mcp`で公開しています。こちらが検索するのはcybozu developer networkのドキュメントで、実際のkintone環境のデータには一切アクセスしません。

ツールとしては、API仕様を探す`search_docs`、ドキュメントのページを取ってくる`get_page`、APIリクエストに入れるクエリを検証する`check_query`などがあります。インターネット上にあるサーバーなので、Claudeでは「カスタマイズ」の「コネクタ」から登録できます。Claude Codeなら次の1行で追加できます。

```bash
claude mcp add --transport http kintone-docs https://mcp.cybozu.dev/mcp
```

kintoneのカスタマイズやプラグインを作る場面で、仕様を確かめながらAIにコードを書かせたいときに役立ちます。

## Awwtomationとの併用

kintoneはAwwtomation MCPのカタログに入っていません。Awwtomationを通してkintoneのデータを読むことはできないので、kintoneには本記事で紹介した公式サーバーを使ってください。

一方、kintoneと並行して[Slack](/jp/slack-mcp/)、[Notion](/jp/notion-mcp/)、[Gmail](/jp/gmail-mcp/)、[Airtable（英語）](/mcp-servers/airtable/)などを使っているなら、それらはAwwtomationの1つのURL（`https://app.awwtomation.com/mcp`）からまとめて呼び出せます。Claude DesktopやClaude Codeには、kintoneのローカルサーバーとAwwtomationを同時に登録しておけます。

Awwtomationはクラウド上で動くサーバーで、AIクライアントはOAuthでサインインし、同意画面でどのコネクタを使わせるかを選びます。接続先サービスの認証情報はAwwtomationのサーバー側で暗号化して保管されるため、kintoneのAPIトークンのように手元の設定ファイルへ書き込む必要はありません。Commonプランは読み取り専用で、2接続まで使えます。詳しくは[料金プラン](/jp/mcp-pricing/)をご覧ください。

## 参考資料

- kintone MCPサーバー（cybozu developer network）: https://cybozu.dev/ja/kintone/ai/kintone-mcp-server/
- kintoneローカルMCPサーバー リリースのお知らせ（cybozu developer network）: https://cybozu.dev/ja/kintone/news/api-updates/2025-08-mcp/
- kintone/mcp-server（GitHub）: https://github.com/kintone/mcp-server
- kintone/mcp-serverのリリース一覧: https://github.com/kintone/mcp-server/releases
- npmパッケージ「@kintone/mcp-server」: https://www.npmjs.com/package/@kintone/mcp-server
- APIトークンを生成する（kintoneヘルプ）: https://jp.kintone.help/k/ja/app/api/api_token.html
- kintone REST APIの共通仕様（cybozu developer network）: https://cybozu.dev/ja/kintone/docs/rest-api/overview/kintone-rest-api-overview/
- kintone Documentation MCPサーバー（cybozu developer network）: https://cybozu.dev/ja/kintone/ai/kintone-documentation-mcp-overview/
- Claude CodeでMCPに接続する（Claude Codeドキュメント）: https://code.claude.com/docs/ja/mcp

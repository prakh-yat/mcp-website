---
title: "Backlog MCPの設定ガイド：APIキーで課題をAIから操作"
description: "Backlogの課題やWikiをClaudeやCursorから扱える、ヌーラボ公開のbacklog-mcp-serverの導入ガイドです。APIキーの準備、クライアントごとの登録、ツールの絞り込みと削除のブロックを説明します。"
h1: "Backlog MCPの設定ガイド：ヌーラボのbacklog-mcp-serverをClaude・Cursorに登録する"
slug: "/jp/blog/backlog-mcp/"
category: "ツール別ガイド"
primary_keyword: "backlog mcp"
secondary_keywords: ["backlog mcp server", "backlog-mcp-server", "backlog mcp 設定", "backlog claude", "backlog apiキー"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "ヌーラボがGitHubで配布する`backlog-mcp-server`を手元で起動し、スペースのドメインとAPIキーを環境変数で渡すと、Claude DesktopやClaude Code、CursorからBacklogの課題やWikiを操作できるようになります。AwwtomationはBacklogに対応していません。"
faq:
  - q: "backlog-mcp-serverの利用に費用はかかりますか？"
    a: "MITライセンスで公開されたオープンソースなので、サーバーそのものは無料です。別途Backlogの契約とアカウントが要ります。ヌーラボによる公式サポートは提供されていないため、困ったときはGitHubのREADMEが頼りになります。"
  - q: "ブラウザ版のclaude.aiからBacklogを操作できますか？"
    a: "stdioで起動する標準の構成では操作できません。claude.aiはAnthropic側のクラウドからサーバーへ接続しに行くので、インターネット上に公開されたサーバーが必要です。HTTPモードとOAuthで自分で公開する手はありますが、サーバーの用意やTLS、日々の運用は自分たちで担うことになります。"
  - q: "課題の削除だけをAIに禁止できますか？"
    a: "ツールセットの切り替えでは禁止できません。`delete_issue`が`issue`ツールセットの一部だからです。Claude Codeの場合は拒否リストを使います。`mcp__backlog__delete_issue`を書き足しておけば、AIが削除を試みても実行前に止まります。"
  - q: "取引先ごとに分かれた複数のスペースを1つのサーバーで扱えますか？"
    a: "v0.10.0以降は扱えます。既定の組織を`BACKLOG_DEFAULT_ORG`で決め、組織ごとに`BACKLOG_ORG_<名前>_DOMAIN`と`BACKLOG_ORG_<名前>_API_KEY`を設定すれば、ツールを呼ぶときに`organization`で切り替えられます。ただしOAuthモードとの組み合わせはできません。"
  - q: "Awwtomationを経由してBacklogにつなげますか？"
    a: "つなげません。AwwtomationのカタログにBacklogがないためです。Backlogはbacklog-mcp-serverで接続し、GitHubやJira、Asanaなどカタログにあるツールの分はAwwtomationを同じAIクライアントに追加する、という分担になります。"
---
Backlogの課題やWikiをAIから扱いたいときは、ヌーラボがGitHubで配布している`backlog-mcp-server`を自分のPCで起動するのが近道です。スペースのドメインを`BACKLOG_DOMAIN`、APIキーを`BACKLOG_API_KEY`という環境変数で渡すだけで、Claude DesktopやClaude Code、Cursorからつながります。起動はDockerでもnpxでもでき、`ENABLE_TOOLSETS`を使えば読み込む機能を減らせます。

ひとつ注意したいのは、MITライセンスで公開されたオープンソースであり、ヌーラボの公式サポートは付かないことです。また、Awwtomation MCPにはBacklogのコネクタがないため、Backlogに限ってはこのサーバーを直接設定する必要があります。

## まず知っておきたいbacklog-mcp-serverの特徴

ヌーラボがBacklog用のMCPサーバーをブログで発表したのは2025年5月です。以来、GitHubの`nulab/backlog-mcp-server`で開発が続いており、2026年12月8日に確認した最新リリースは、同年12月3日に出たv0.24.2でした。押さえておきたい特徴を挙げます。

- **提供元**：GitHub上の`nulab`、つまりヌーラボです。
- **ライセンスとサポート**：MITライセンスです。READMEには、保証も公式サポートも一切ない旨がはっきり書かれています。
- **入手方法**：コンテナで動かすなら`ghcr.io/nulab/backlog-mcp-server`を、Node.jsで直接動かすならnpmに公開された同名のパッケージを取得します。
- **通信方式**：基本はstdioで、v0.11.0以降はStreamable HTTPでも起動できます。
- **認証**：通常はAPIキーです。HTTPで動かすときに限り、v0.12.0からOAuth 2.0も使えます。
- **READMEで設定例が示されているクライアント**：Claude Desktop、Cline、Cursorなどです。

MCPサーバーというもの自体を知りたい場合は、[MCPサーバーとは](/jp/blog/what-is-mcp-server/)から読むと流れがつかめます。

## 用意するもの

### APIキー：AIの権限はキーの持ち主と同じになる

APIキーは、Backlogの個人設定の中にあるAPIのページから発行します。キーは発行したユーザーにひもづくため、AIが課題を読んだり書いたりできる範囲は、そのユーザーが持つ権限とまったく同じです。

たとえば全プロジェクトに参加している管理者のキーを使うと、AIもすべてのプロジェクトに手が届きます。AIに見せるプロジェクトを限りたいなら、そのプロジェクトにだけ参加させたユーザーを用意し、そのユーザーでキーを発行するのがもっとも確実です。

### 12月15日から変わるAPIキーの扱い

Backlogの告知では、2026年12月15日以降、APIキーについて次の3点が変わります。

- 発行直後の画面を閉じると、キーの全文は二度と表示されません。
- 新たに発行するキーは、先頭が`backlog_pak_`の形式になります。
- プレミアムプラン以上のスペースでは、メンバーの個人APIキーを管理者が一覧で確認し、無効化できるようになります。

キーを発行したら、画面を閉じる前にMCPの設定へ貼り付け、パスワード管理ツールなどにも控えておきましょう。MCPのために発行したキーも管理者の一覧に表示されるので、どのキーをAI用に使っているかを記録しておくと、問い合わせを受けたときに慌てずに済みます。

### ドメインと実行環境

ドメインには、スペースのURLに含まれる`your-domain.backlog.com`の部分を使います。サーバーを動かす環境としてはDockerかNode.jsのどちらかが必要で、npmパッケージを使う場合はNode.js 22以上が前提です。

## Claude Desktopに登録する

Claude Desktopの設定ファイルは、「Settings」から「Developer」に進み、「Edit Config」を押すと開きます。ファイルの置き場所はOSによって異なります。

- macOS：`~/Library/Application Support/Claude/claude_desktop_config.json`
- Windows：`%APPDATA%\Claude\claude_desktop_config.json`

Dockerを使う構成では、READMEに載っている次の内容を`mcpServers`に加えます。

```json
{
  "mcpServers": {
    "backlog": {
      "command": "docker",
      "args": [
        "run", "--pull", "always", "-i", "--rm",
        "-e", "BACKLOG_DOMAIN",
        "-e", "BACKLOG_API_KEY",
        "ghcr.io/nulab/backlog-mcp-server"
      ],
      "env": {
        "BACKLOG_DOMAIN": "your-domain.backlog.com",
        "BACKLOG_API_KEY": "your-api-key"
      }
    }
  }
}
```

引数の`--pull always`は、起動するたびに最新のイメージを取得させる指定です。Dockerを入れていないPCでは、`command`に`npx`、`args`に`["backlog-mcp-server"]`を指定し、`env`には上と同じ2つを書けば動きます。どちらの場合も、書き換えたあとはClaude Desktopをいったん完全に終了させてから立ち上げ直してください。

## Claude Codeに登録する

Claude Codeでは、コマンド1行で登録できます。

```bash
claude mcp add --env BACKLOG_DOMAIN=your-domain.backlog.com --env BACKLOG_API_KEY=your-api-key --transport stdio backlog -- npx -y backlog-mcp-server
```

気をつけたいのはオプションの並び順です。`--env`の直後にサーバー名を書くと、その名前まで環境変数の一部として解釈され、エラーで止まります。Claude Codeのドキュメントにあるように、`--transport stdio`を間に入れておけば問題ありません。

何も指定しなければ、設定は現在のプロジェクト専用の`local`スコープに保存されます。チームで共有したい場合は`--scope project`を付けると`.mcp.json`に書き出されます。ただしこのファイルはリポジトリに入るので、キーは書かずに`"BACKLOG_API_KEY": "${BACKLOG_API_KEY}"`のように環境変数を参照させます。登録後のスコープ管理や権限ルールの書き方は、[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)を参照してください。

## Cursor（Grok Build）に登録する

Cursorも`mcpServers`という同じ書式を読み込みます。1つのプロジェクトだけで使うなら`.cursor/mcp.json`、どのプロジェクトでも使うなら`~/.cursor/mcp.json`に書きます。なお、Cursorは2026年11月にGrok Buildのデスクトップアプリへ移行し、MCPに関するドキュメントもGrokのサイトで公開されるようになりました。初期状態では、MCPのツールが動く前に承認を求める画面が出ます。

## 使わない機能を外す：ENABLE_TOOLSETS

何も指定しないと値は`all`になり、すべてのツールがAIに渡されます。ツールの数が多すぎるときは、不要なツールセットを外すと動きが安定する場合があるとREADMEは述べています。ツールセットごとに、読むだけのツールとデータを変えるツールを分けて並べると次のようになります。

- `space`（スペースとユーザー）：`get_space`、`get_users`、`get_myself`の3つで、どれもデータを変えません。
- `project`（プロジェクト）
  - 読むツール：`get_project_list`、`get_project`
  - 変えるツール：`add_project`、`update_project`
- `issue`（課題）
  - 読むツール：`get_issues`、`count_issues`
  - 変えるツール：`add_issue`、`update_issue`、`add_issue_comment`、そして削除の`delete_issue`
- `wiki`（Wiki）
  - 読むツール：`get_wiki_pages`、`get_wiki`
  - 変えるツール：`add_wiki`
- `git`（Gitリポジトリとプルリクエスト）
  - 読むツール：`get_git_repositories`、`get_pull_requests`
  - 変えるツール：`add_pull_request`、`update_pull_request`
- `notifications`（お知らせ）：`get_notifications`で読み、`mark_notification_as_read`で既読にします。変更できるのは既読の状態だけです。
- `document`（ドキュメント）
  - 読むツール：`get_document_tree`、`get_documents`、`get_document`
  - 変えるツール：`update_document`。使うには、スペース側でドキュメント更新APIを有効にしておく必要があります。

どのツールセットを読み込むかは、`ENABLE_TOOLSETS`という環境変数、または起動時に渡す`--enable-toolsets`で決めます。課題の状況確認にしか使わないチームなら、`env`に`"ENABLE_TOOLSETS": "space,project,issue"`を足す形です。プロジェクトの情報を手がかりに動くツールが多いので、どんな組み合わせでも`project`は残しておくようREADMEは強くすすめています。

## 消されたくない操作をブロックする

ツールセットで切り替えられるのは機能の単位までで、読み取りだけを残すといった分け方はできません。`issue`を入れた時点で、`get_issues`と並んで`delete_issue`もAIから呼べる状態になります。

v0.20.6以降は、各ツールに読み取り専用かどうか、破壊的な操作かどうかを示すヒントが付くようになりました。クライアントはこの情報をもとに確認を挟めますが、絶対に実行させたくない操作は、クライアントの設定で拒否しておくのが確実です。Claude Codeでは拒否リストを使います。置き場所は`.claude/settings.json`の`permissions.deny`で、ツールは`mcp__<サーバー名>__<ツール名>`という名前で指定します。次の例では、課題の削除とプロジェクトの更新を止めています。

```json
{
  "permissions": {
    "deny": ["mcp__backlog__delete_issue", "mcp__backlog__update_project"]
  }
}
```

拒否ルールでも足りないと感じるなら、前述のように権限を限ったユーザーのキーに切り替えるのが根本的な対策になります。

## 長い応答への対策

課題の一覧を取ると、結果がかなりの分量になることがあります。READMEに用意されている調整用の設定は3つです。

- `MAX_TOKENS`：1回の応答の上限で、初期値は50,000トークンです。上限を超えた部分は切り落とされます。確実な制限ではなく「ベストエフォート」の対策だと、READMEも断っています。
- `OPTIMIZE_RESPONSE=1`：一覧系のツールに`fields`パラメータが追加され、欲しい項目だけを指定して受け取れるようになります。
- `PREFIX`：全ツールの名前の頭に付ける文字列で、たとえば`backlog_`とします。別のサーバーと名前が重なる場合の回避策です。

## スペースが複数ある場合

制作会社のように、取引先ごとに別のスペースを使い分けている場合も、v0.10.0からは1つのサーバーでまとめて扱えます。既定にする組織を`BACKLOG_DEFAULT_ORG`で決め、組織ごとに`BACKLOG_ORG_<名前>_DOMAIN`と`BACKLOG_ORG_<名前>_API_KEY`を用意すると、ツールの呼び出し時に`organization`で対象を選べるようになります。この複数組織の機能は、次に説明するOAuthモードとは同時に使えません。

## チームで共有するならHTTPとOAuth

stdioの構成では、AIクライアントが利用者のPC上でサーバーを起動します。ネットワーク越しに使わせたい場合は、起動時に`--transport http`を渡すか、環境変数`MCP_TRANSPORT=http`を設定します。こうするとサーバーはStreamable HTTPで動きます。既定のアドレスは`127.0.0.1`、ポートは3333番、パスは`/mcp`です。

このポートを、認証もTLSもないまま信頼できないネットワークへ公開してはいけないとREADMEは警告しています。APIキーに与えられた権限を、MCPのツール経由で誰でも使えてしまうからです。

v0.12.0から使えるOAuth 2.0モードでは、全員で1つのAPIキーを共有する代わりに、メンバーが各自のBacklogアカウントでサインインします。準備は3段階です。

1. アプリを登録します。場所はBacklogの「個人設定」内の「アプリケーションの登録」で、リダイレクトURIは`<MCP_SERVER_BASE_URL>/callback`とします。
2. 必要な環境変数は4つで、ドメイン用の`BACKLOG_DOMAIN`、アプリの資格情報である`BACKLOG_OAUTH_CLIENT_ID`と`BACKLOG_OAUTH_CLIENT_SECRET`、公開URLを示す`MCP_SERVER_BASE_URL`です。このモードでは`BACKLOG_API_KEY`を使いません。
3. 外部から届くよう`0.0.0.0`でリッスンさせるときは、`--http-allowed-hosts`に公開用のホスト名を入れます。READMEの書きぶりからすると、事実上欠かせない設定です。

OAuthモードには制約もあります。対応する組織は1つだけです。登録されたクライアントの情報や発行したトークンはメモリ上にしか残らないため、再起動すれば消えます。サーバーをどこに置き、どう保守するかも利用者が決めて担うことになります。

## Awwtomationと組み合わせる

Awwtomation MCPのカタログにBacklogは入っていません。そのため、Awwtomationを経由してBacklogにつなぐことはできません。

とはいえ、Backlogと並行して[GitHub](/jp/github-mcp/)、[Jira（英語）](/mcp-servers/jira/)、[Asana（英語）](/mcp-servers/asana/)、[Linear（英語）](/mcp-servers/linear/)などを使っているチームなら、それらはAwwtomationの1つのURL（`https://app.awwtomation.com/mcp`）でまとめて扱えます。同じAIクライアントに、backlog-mcp-serverとAwwtomationを両方登録しておけばよいわけです。

両者は仕組みが異なるので、違いを整理しておきます。

| 観点 | Awwtomation | backlog-mcp-server |
|---|---|---|
| 稼働場所と方式 | Awwtomationのサーバー上でStreamable HTTP | 利用者のPC上でstdio |
| クライアントからの認証 | OAuthでサインインするだけで、キーの貼り付けはない | 環境変数にAPIキーを設定 |
| 書き込みの止め方 | 新しい接続は読み取り専用で始まり、オーナーか管理者が接続ごとに書き込みを許可 | クライアントの拒否ルールと、キーの持ち主の権限で制御 |

Awwtomationでは、同意画面でそのクライアントから使えるコネクタを選びます。Commonプランは読み取り専用で2接続まで使え、有料プランの内容は[料金プラン](/jp/mcp-pricing/)にまとめています。

## 参考資料

- nulab/backlog-mcp-server（GitHub）: https://github.com/nulab/backlog-mcp-server
- backlog-mcp-server README日本語版: https://github.com/nulab/backlog-mcp-server/blob/main/README.ja.md
- backlog-mcp-serverのリリース一覧: https://github.com/nulab/backlog-mcp-server/releases
- npmパッケージ「backlog-mcp-server」: https://www.npmjs.com/package/backlog-mcp-server
- ヌーラボブログ「BacklogのMCPサーバーを公開しました」: https://nulab.com/ja/blog/backlog/released-backlog-mcp-server/
- Backlog APIの認証と認可（Nulab Developer）: https://developer.nulab.com/ja/docs/backlog/auth/
- Backlogブログ「管理者が個人APIキーを一覧で確認し、無効化できるようになります」: https://backlog.com/ja/blog/backlog-update-api-key-management/
- Claude CodeでMCPに接続する（Claude Codeドキュメント）: https://code.claude.com/docs/ja/mcp
- Claude Codeの権限設定（Claude Codeドキュメント）: https://code.claude.com/docs/ja/permissions
- ローカルMCPサーバーに接続する（MCPドキュメント）: https://modelcontextprotocol.io/docs/develop/connect-local-servers
- Grok Build（旧Cursor）のMCP設定（Grokドキュメント）: https://docs.grok.com/build/agents-window/mcp
- CursorがGrok Buildになったお知らせ（Grok）: https://grok.com/news/cursor-is-now-grok-build
- リモートMCPを使用したカスタムコネクタの開始（Claudeヘルプセンター日本語版）: https://support.claude.com/ja/articles/11175166

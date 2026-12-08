---
title: "Claude Code MCP設定ガイド：追加・共有・権限"
description: "Claude CodeへのMCPサーバー登録を、claude mcp addの例で説明します。HTTPとstdioの使い分け、スコープと.mcp.jsonでのチーム共有、/mcpでの認証、権限ルール、出力上限の調整まで扱います。"
h1: "Claude CodeでMCPを使いこなす：claude mcp addからチーム共有、権限ルールまで"
slug: "/jp/blog/claude-code-mcp/"
category: "使い方"
primary_keyword: "claude code mcp"
secondary_keywords: ["claude mcp add", "claude code mcp 設定", "claude code mcpサーバー", ".mcp.json", "claude mcp add-json"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "MCPサーバーはclaude mcp addでClaude Codeに登録します。URLのあるサーバーには--transport http、ローカルで起動するサーバーには--transport stdioを使い、OAuthが必要なら/mcpからブラウザで認証します。共有範囲はlocal・project・userのスコープで決まります。"
faq:
  - q: "claude mcp addの基本の書き方を教えてください。"
    a: "URLで公開されたサーバーなら`claude mcp add --transport http <名前> <URL>`、手元で動かすサーバーなら`claude mcp add --transport stdio <名前> -- <起動コマンド>`と書きます。実行後に`claude mcp list`を開けば、登録と接続の状態がわかります。"
  - q: "local・project・userの3つのスコープはどう使い分けますか？"
    a: "まず試すならlocal（初期値）のままで問題ありません。手元の全プロジェクトで共通に使いたければuser、リポジトリを通じてチーム全員にそろえたければprojectにします。projectの設定はリポジトリ直下の.mcp.jsonに保存されます。"
  - q: "チームで.mcp.jsonを共有したら、自分のログイン情報も相手に渡りますか？"
    a: "渡りません。共有されるのはサーバーの定義で、OAuthのトークンはメンバーそれぞれのClaude Codeが手元に保管します。APIキーをヘッダーで送るタイプは、キーそのものではなく`${API_KEY}`のように環境変数の参照を書いておきます。"
  - q: "ツールの返す結果が大きく、途中で切れてしまいます。"
    a: "初期設定でClaude Codeが受け取る出力は25,000トークンまでで、それを超えた分はファイルに書き出されます。`MAX_MCP_OUTPUT_TOKENS`で上限は変更できますが、取得する件数や期間を絞って頼むほうがコンテキストを無駄にしません。"
  - q: "Claude CodeからAwwtomationに接続する手順は？"
    a: "ターミナルで`claude mcp add --transport http awwtomation https://app.awwtomation.com/mcp`を実行してから、Claude Codeの`/mcp`でブラウザ認証を済ませます。APIキーの入力はなく、同意画面でClaude Codeに開放するコネクタを選ぶだけです。"
---
Claude CodeにMCPサーバーをつなぐ操作の中心は、ターミナルで打つ`claude mcp add`コマンドです。URLがあるリモートのサーバーなら`--transport http`、自分のマシンで起動させるサーバーなら`--transport stdio`を付けて登録し、OAuthが必要なものはClaude Codeで`/mcp`を開いてブラウザで認証します。

このあとは、登録コマンド、スコープによる共有範囲の決め方、認証、権限ルール、出力上限の順に見ていきます。claude.aiのWeb版やデスクトップアプリで使う「コネクタ」は設定する場所が別なので、そちらは[ClaudeでMCPを設定する方法](/jp/blog/claude-mcp-setup/)で扱っています。

## 前提：Claude Codeが使えるアカウント

claude.aiを無料プランで使っている場合、Claude Codeは利用対象外です。利用できるのは、有料のPro、Max、Ultra、Team、Enterpriseのどれかを契約している人か、Consoleのアカウントを持つ人です。

ログインにclaude.aiのサブスクリプションを使っている人には便利な点があります。claude.ai側で追加済みのコネクタが、設定し直さなくてもClaude Codeに現れるのです。`/mcp`を開くと、該当するものには「claude.ai」と書かれているので区別がつきます。反対に、APIキーなどサブスクリプション以外の方法でログインした場合、それらのコネクタは読み込まれません。

## 3種類のトランスポートと登録コマンド

どのトランスポートを選ぶかは、サーバーがどこで動いているかで決まります。

- **HTTP**：インターネット上にあり、URLで接続するサーバー向けです。リモートのサーバーにはこれを使うよう、Claude Code自身のドキュメントが推奨しています。書式は`--transport http <名前> <URL>`です。
- **stdio**：自分のマシン上でプロセスとして起動するサーバー向けです。書式は`--transport stdio <名前> -- <起動コマンド>`です。
- **SSE**：以前の方式で、今は非推奨です。v2.1.265以降なら`--transport http`で登録しておけば、必要に応じて自動でSSEへ切り替わります。v2.1.265より前のClaude Codeを使っている場合に限り、`--transport sse`と書く必要があります。

いちばん手軽なのは、認証をサーバー側のOAuthに任せるリモートサーバーです。名前とURLを並べるだけで登録できます。

```bash
claude mcp add --transport http docs-search https://mcp.example.com/mcp
```

決まったトークンをヘッダーで送る方式のサーバーには、`--header`を足します。トークンをコマンドに直書きせず環境変数の参照にしておけば、シェルの履歴に値が残りません。

```bash
claude mcp add --transport http billing-api https://api.example.com/mcp \
  --header "Authorization: Bearer ${BILLING_TOKEN}"
```

stdioのサーバーでは、APIキーなどを`--env`で渡し、起動コマンドを最後に置きます。

```bash
claude mcp add --env SAMPLE_API_KEY=xxxx --transport stdio sample-db \
  -- npx -y <MCPサーバーのパッケージ名>
```

stdioの登録には、つまずきやすい点が2つあります。

1. `--`（ハイフン2つ）は区切りの役目をします。これより前にはClaude Code自身のオプションを、後ろにはサーバーを起動するコマンドを置きます。
2. `--env KEY=value`のすぐ後にサーバー名を書くと、名前まで環境変数の指定とみなされてエラーになります。例のように、`--env`と名前の間には`--transport`など別のオプションを入れておきます。

## 設定をどこに保存するか：スコープ

`--scope`オプションで、設定の保存場所と、どのプロジェクトから見えるかが変わります。何も付けなければ`local`扱いです。

| スコープ | こんなときに | 保存されるファイル | 他の人から見えるか |
|---|---|---|---|
| `local` | 自分だけでまず試す（初期値で、今のプロジェクトでだけ有効） | `~/.claude.json` | 見えない |
| `user` | 手元のどのプロジェクトでも同じサーバーを使う | `~/.claude.json` | 見えない |
| `project` | リポジトリを通じてチームで設定をそろえる（今のプロジェクトでだけ有効） | リポジトリ直下の`.mcp.json` | コミットすれば見える |

同名のサーバーが複数のスコープにあるとき、採用される定義は1つだけです。強い順に並べると`local`、`project`、`user`、プラグイン、claude.aiのコネクタとなり、設定項目単位のマージは行われません。たとえば`local`の定義にヘッダーが書かれていなくても、`user`の定義からヘッダーを借りてくることはない、ということです。

`.mcp.json`で共有されたサーバーは、最初に使う前に承認を求められます。リポジトリをクローンしただけで知らないサーバーが動き出すのを防ぐためです。一度選んだ承認や拒否は記憶されるので、考えを変えたときは`claude mcp reset-project-choices`でその記憶を消し、改めて選び直します。

## .mcp.jsonを手で書くときの注意

`.mcp.json`は、コマンドを使わずにエディターで直接書き換えても問題ありません。ただしリポジトリにコミットされるファイルなので、パスワードやトークンの値そのものは書かず、環境変数の参照にしておきます。

```json
{
  "mcpServers": {
    "inventory": {
      "type": "http",
      "url": "${INVENTORY_MCP_URL:-https://mcp.example.com}/mcp",
      "headers": {
        "Authorization": "Bearer ${INVENTORY_TOKEN}"
      }
    }
  }
}
```

展開のルールは2つです。`${VAR}`は変数の中身に置き換わり、`${VAR:-既定値}`は変数が空のときに既定値が使われます。この展開に対応しているフィールドは次の5つです。

- `command`・`args`・`env`（stdioの起動まわり）
- `url`・`headers`（HTTPの接続先と認証）

よくあるミスが`type`の書き忘れです。`url`だけがあって`type`のない項目はstdioのサーバーとして読まれ、設定エラーになります。HTTPのサーバーには`"type": "http"`を必ず添えてください。

## JSONの断片から登録する・Claude Desktopから移す

サーバーのREADMEにJSONの設定例しか載っていない場合は、`claude mcp add-json`を使うと、その断片を書き換えずに登録できます。渡すのは1台分の定義だけで、外側を囲む`mcpServers`のキーは付けません。

```bash
claude mcp add-json sample-db '{"command":"npx","args":["-y","<MCPサーバーのパッケージ名>"]}'
```

Claude Desktopの設定をClaude Codeでも使い回したいときは、`claude mcp add-from-claude-desktop`を実行します。表示された一覧から、移したいサーバーを選ぶ形です。名前にスペースを含むサーバーは対象外なので、Claude Desktop側で名前を変えてから実行します。

## OAuthで認証する

OAuthで認証するサーバーは、登録しただけでは使える状態になりません。Claude Codeで`/mcp`を開いてサーバーを選ぶと、ブラウザにログイン画面が出ます。そこで認証を済ませれば、トークンはClaude Codeが安全に保管し、有効期限が近づくと自動で更新します。

ターミナルにいるなら、Claude Codeを開かずに`claude mcp login <名前>`で同じ認証を始められます。認証をやり直す場合も、このコマンドか`/mcp`を使います。

なかには動的クライアント登録（Dynamic Client Registration）をサポートしないサーバーもあります。その場合は、あらかじめ発行しておいたOAuthクライアントのIDとシークレットを、`--client-id`と`--client-secret`で指定します。シークレットは設定ファイルに平文で残らず、macOSならキーチェーン、ほかのOSでは認証情報ファイルに保存されます。

## 登録済みサーバーの管理

```bash
claude mcp list
claude mcp get docs-search
claude mcp remove docs-search
```

1行目は登録済みのサーバーを一覧にし、2行目は1台分の設定を詳しく表示し、3行目は登録を外します。`claude mcp list`の出力には、`✔ Connected`（接続できている）や`! Needs authentication`（認証が必要）のような状態がサーバーごとに付きます。

`remove`でリモートサーバーを外すと、手元に保存されたトークンは消えます。しかしトークンを発行した側では有効なままです。発行元が対応しているなら、外す前に`claude mcp logout <名前>`で無効化を依頼しておきましょう。

## 権限ルールでMCPツールを制御する

権限ルールの中では、MCPのツールを`mcp__<サーバー名>__<ツール名>`という名前で指定します。末尾にワイルドカードが使えるので、`mcp__inventory__*`ならinventoryサーバーの全ツール、`mcp__inventory__get_*`なら`get_`から始まる名前のツールだけが対象です。

ルールを足す場所は、Claude Codeの`/permissions`画面と、`settings.json`への直接の記述の2つがあります。

```json
{
  "permissions": {
    "allow": ["mcp__awwtomation__list_connections"],
    "deny": ["mcp__inventory__delete_*"]
  }
}
```

上の設定では、Awwtomationの接続一覧を返すツールだけを確認なしで通し、inventoryサーバーの削除系ツールはすべて止めています。

評価の順番はdeny、ask、allowで、最初に当てはまったルールが採用されます。したがって、denyで止めたツールをallow側で部分的に解除することはできません。サーバー名を指定しない`"mcp__*"`のようなallowルールは、書いても効きません。

## 大きな結果とツール検索

1回のツール呼び出しで大量のデータが返ってくると、その分だけ会話に使える領域が減ります。Claude Codeはこれを避けるため、出力が10,000トークンを超えた時点で警告を出し、初期設定では25,000トークンを上限にしています。上限を超えた結果は、画像を含まないものならファイルに保存され、会話にはそのファイルのパスだけが入ります。

上限を変えたいときは、Claude Codeを起動する前に環境変数`MAX_MCP_OUTPUT_TOKENS`を設定します。

```bash
export MAX_MCP_OUTPUT_TOKENS=50000
claude
```

ツール検索は最初から有効になっています。起動時に読み込まれるのはツール名とサーバーの説明までで、個々のツールの定義は使う段階になってから読み込まれます。挙動は環境変数`ENABLE_TOOL_SEARCH`で変えられ、`auto`ならツール定義がコンテキストウィンドウの10%以上を占めるときだけ有効、`false`なら無効です。ツール定義のトークン消費については[MCPのトークン上限（英語）](/blog/mcp-token-limits/)で詳しく扱っています。

## 例：AwwtomationをClaude Codeにつなぐ

Awwtomation MCPは、320以上のビジネスツールへの接続を`https://app.awwtomation.com/mcp`という1つのリモートURLにまとめたホスト型MCPサーバーです。Streamable HTTPで動き、Claude CodeからはOAuthで認証するので、APIキーをコピーする作業はありません。

1. Awwtomationにサインインして、Claude Codeで扱いたいツール（Shopify、HubSpot、Stripeなど）を先に接続しておきます。
2. ターミナルで次のコマンドを実行します。全プロジェクトで使うなら`--scope user`、リポジトリで共有するなら`--scope project`を`add`の後ろに足します。

```bash
claude mcp add --transport http awwtomation https://app.awwtomation.com/mcp
```

3. Claude Codeで`/mcp`を開き、一覧の`awwtomation`を選んでブラウザで認証します。
4. 続いて表示されるAwwtomationの同意画面で、Claude Codeに使わせたいコネクタにだけチェックを付けて承認します。
5. `claude mcp list`で状態が接続済みになったら、Claude Codeに`list_connections`を呼ばせて、どの接続が見えているかを確認します。

`--scope project`で共有しても、`.mcp.json`に書かれるのはURLだけです。認証は各メンバーが自分のAwwtomationアカウントで行うため、何にアクセスできるかは人ごとに分かれます。

ツールの読み込み方にも工夫があります。最初に読み込まれるのは接続ごとに選び抜いたツールセットだけで、それ以外の操作は`hubspot_search_tools`のような`<ツール名>_search_tools`で探してから実行します。接続を増やしても、コンテキストが一気に埋まることはありません。

書き込みの権限は段階的に開きます。Commonプランではすべて読み取り専用です。有料プランで新しく作った接続も最初は読み取りしかできず、オーナーか管理者がその接続の書き込み操作を有効にして初めて書き込めます。さらにオーナーと管理者は、チームメンバーと接続の組み合わせごとに「アクセスなし」「読み取り」「読み書き」を割り当てられます。

注意したいのは、書き込みが有効になったあとの動きです。AwwtomationにはAIからの呼び出しを保留して承認を待つ機能がないので、確認なしで通す`allow`には読み取り系のツールだけを入れ、書き込み系はClaude Codeの確認を経由させてください。また、Claude Codeは取得したデータをリポジトリ内のファイルに書き出すことがあります。顧客の個人情報がコミットに紛れ込まないよう気をつけましょう。安全面の考え方は[MCPのセキュリティ対策](/jp/blog/mcp-security/)で整理しています。

プランごとの料金は[Awwtomationの料金プラン](/jp/mcp-pricing/)に載っており、新しいアカウントならカード登録なしでStudioプランを14日間使えます。Codexで同じ設定をするなら[CodexのMCP設定](/jp/blog/codex-mcp-setup/)を、英語でよければClaude Code専用の案内（[Claude Code](/ai-clients/claude-code/)）もご覧ください。

## 参考資料

- MCPを使用してClaude Codeをツールに接続する（Claude Codeドキュメント日本語版）: https://code.claude.com/docs/ja/mcp
- Connect Claude Code to tools via MCP（Claude Codeドキュメント）: https://code.claude.com/docs/en/mcp
- 権限の設定（Claude Codeドキュメント）: https://code.claude.com/docs/en/permissions
- セットアップと必要なプラン（Claude Codeドキュメント）: https://code.claude.com/docs/en/setup

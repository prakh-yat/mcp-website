---
title: "Codex MCP設定の手順：CLI・IDE・アプリ共通"
description: "OpenAIのCodexにMCPサーバーを登録する方法を、codex mcp addとconfig.tomlの両方で説明します。OAuthでのログイン、タイムアウトや承認モードの調整、CLIとアプリの間の設定共有も扱います。"
h1: "CodexにMCPサーバーをつなぐ：codex mcp addの使い方とconfig.tomlの各キー"
slug: "/jp/blog/codex-mcp-setup/"
category: "使い方"
primary_keyword: "codex mcp 設定"
secondary_keywords: ["codex mcp", "codex mcp add", "codex config.toml mcp", "codex mcp login", "codex mcpサーバー"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "Codexでは、MCPサーバーの定義が`~/.codex/config.toml`の`[mcp_servers.<名前>]`にまとまります。`codex mcp add`を使えば書き込みは自動で、OAuthが必要なサーバーは`codex mcp login`でブラウザ認証します。同じ設定をCLI、IDE拡張機能、ChatGPTデスクトップアプリが共有します。"
faq:
  - q: "Codexの設定ファイルはどのパスにありますか？"
    a: "全プロジェクト共通の設定は`~/.codex/config.toml`に置かれ、MCPサーバーは`[mcp_servers.<名前>]`というテーブルで1件ずつ定義します。信頼済み（trusted）にしたプロジェクトであれば、リポジトリ内の`.codex/config.toml`にもサーバーを書けます。"
  - q: "URLで公開されているMCPサーバーもCodexから使えますか？"
    a: "使えます。Streamable HTTPのサーバーは`url`キーで登録します。OAuth方式なら登録後に`codex mcp login`で認証し、固定トークン方式なら、トークンを入れた環境変数の名前を`bearer_token_env_var`に指定します。"
  - q: "CLIで登録したサーバーを、IDE拡張機能やデスクトップアプリで登録し直す必要はありますか？"
    a: "必要ありません。OpenAIの説明では、同じ環境にあるCodex CLI・IDE拡張機能・ChatGPTデスクトップアプリはMCPの設定を共通で使います。拡張機能やアプリの側で再起動を選べば、追加したサーバーが読み込まれます。"
  - q: "ブラウザ版のChatGPTにも、この設定は反映されますか？"
    a: "反映されません。Web版のChatGPTはPC上のCodexの設定ファイルを参照しないので、使いたいMCPサーバーはChatGPTのPluginsから改めて追加します。"
  - q: "サーバーの起動が間に合わずタイムアウトになります。"
    a: "Codexが起動を待つのは初期設定で10秒です。対象サーバーのテーブルに`startup_timeout_sec = 30`などと書けば待ち時間が延びます。ツールの処理そのものに時間がかかるなら、初期値60秒の`tool_timeout_sec`を見直します。"
  - q: "CodexからAwwtomationに接続するのに、APIキーやヘッダーの設定は要りますか？"
    a: "要りません。`url = \"https://app.awwtomation.com/mcp\"`を登録して`codex mcp login awwtomation`でOAuth認証すれば完了です。ログインが終わらないときは、`--oauth-client-registration dcr`を付けて実行し直してください。"
---
OpenAIのCodexでMCPサーバーを使うときの設定先は、ホームにある`~/.codex/config.toml`です。サーバー1台につき`[mcp_servers.<名前>]`のテーブルを1つ書き、手で編集する代わりに`codex mcp add`で書き込ませることもできます。OAuthを使うサーバーなら、そのあと`codex mcp login <名前>`でブラウザ認証を済ませれば準備完了です。

## 1つの設定がどこまで届くか

Codexを使う場所は複数あります。OpenAIによれば、同じ環境にあるCodex CLI、IDE拡張機能、ChatGPTデスクトップアプリの3つはMCPの設定を共通で使うので、CLIで登録したサーバーは、拡張機能やアプリを再起動すればそのまま現れます。

- **Codex CLI**：登録は`codex mcp add`、認証は`codex mcp login`で行います。
- **IDE拡張機能**：歯車メニューの「MCP servers」から追加し、保存したら「Restart extension」を選びます。認証が要るサーバーでは続けて「Authenticate」を押します。
- **ChatGPTデスクトップアプリ**：「Settings」内の「MCP servers」で「Add server」を選んで追加します。保存後は「Restart」を選び、必要に応じて「Authenticate」で認証します。
- **Web版のChatGPT**：ここだけは例外です。手元にあるCodexの設定ファイルは参照されないため、ChatGPTのPluginsから別途登録します。

Web版での登録の流れは、[ChatGPTでMCPを設定する方法](/jp/blog/chatgpt-mcp-setup/)で説明しています。

## 登録できるサーバーと認証方式

Codexが扱うMCPサーバーを、トランスポートで分けると2種類になります。

- 手元のPCでプロセスを起動する**stdio**のサーバーは、`command`キーが必須です。APIキーなどは環境変数として渡します。
- URLで接続する**Streamable HTTP**のサーバーは、`url`キーが必須です。認証にはベアラートークンかOAuthを使えます。信頼されたファーストパーティのサーバーに限っては、ChatGPTのセッションでも認証できます。

OAuthのクライアント登録について、Codexがサポートしている方式は次の2つです。

- Client ID Metadata Documents（CIMD）
- 動的クライアント登録（DCR）

なお、設定ファイルでクライアントIDを指定してある場合は、登録の手続き自体が省かれ、そのIDが必ず使われます。

## コマンドで登録する：codex mcp add

手で`config.toml`を開かなくても、`codex mcp add`に引数を渡せば該当するテーブルが書き込まれます。

stdioの場合は、起動コマンドを`--`の後に置きます。接続先などの値を環境変数で渡したいときは`--env`を使います。

```bash
codex mcp add sample-db --env DB_URL=postgres://localhost/app -- npx -y <MCPサーバーのパッケージ名>
```

リモートのサーバーは`--url`で登録します。1行目はURLだけを登録する最小の例、2行目は環境変数に入っているトークンをベアラートークンとして送る例です。

```bash
codex mcp add docs-search --url https://mcp.example.com/mcp
codex mcp add billing-api --url https://api.example.com/mcp --bearer-token-env-var BILLING_TOKEN
```

`--url`を指定した時点でHTTPのサーバー扱いになるので、起動コマンドを一緒に書くことはできません。また`--bearer-token-env-var`の値には、トークン本体ではなく、それを保持している環境変数の名前を書きます。こうしておけば、トークンが設定ファイルに書き残されることはありません。

## config.tomlを直接編集する

エディターで書く場合も構造は単純で、サーバー1件ごとにテーブルを1つ作るだけです。下の例では、`sample_db`がstdio、`billing_api`がStreamable HTTPのサーバーです。

```toml
[mcp_servers.sample_db]
command = "npx"
args = ["-y", "<MCPサーバーのパッケージ名>"]

[mcp_servers.sample_db.env]
DB_URL = "postgres://localhost/app"

[mcp_servers.billing_api]
url = "https://api.example.com/mcp"
bearer_token_env_var = "BILLING_TOKEN"
```

使えるキーは、トランスポートによって異なります。

| キー | 対象 | 意味 |
|---|---|---|
| `command` | stdio | 起動するコマンド（必須） |
| `args` | stdio | コマンドに渡す引数 |
| `env` | stdio | 値を決めて渡す環境変数 |
| `env_vars` | stdio | 手元の環境から引き継ぐ変数の名前 |
| `cwd` | stdio | 作業ディレクトリ |
| `url` | HTTP | 接続先のURL（必須） |
| `bearer_token_env_var` | HTTP | ベアラートークンを入れた環境変数の名前 |
| `http_headers` | HTTP | 固定の値で送るヘッダー |
| `env_http_headers` | HTTP | 値を環境変数から読むヘッダー |

### リポジトリ単位で設定する

`~/.codex/config.toml`に書いた内容は、どのプロジェクトでも有効です。あるリポジトリだけで使いたいサーバーがあるなら、そのリポジトリの`.codex/config.toml`に書く方法もあります。条件が1つあり、Codexがプロジェクト内の設定を読み込むのは、そのプロジェクトを信頼済み（trusted）として扱っているときに限られます。

## サーバーごとの調整：待ち時間・ツール・確認

stdioでもHTTPでも、次の共通オプションでサーバーの振る舞いを細かく決められます。

**待ち時間**

- `startup_timeout_sec`：起動完了まで待つ秒数で、初期値は10です。
- `tool_timeout_sec`：ツールの1回の実行に許す秒数で、初期値は60です。

**有効・無効**

- `enabled`：`false`にすると、設定を消さずにサーバーを止めておけます。
- `required`：`true`にすると、このサーバーが用意できない場合はCodex自体が起動に失敗します。

**ツールの範囲**

- `enabled_tools`：使ってよいツールを列挙する許可リストです。
- `disabled_tools`：使わせないツールを列挙する拒否リストで、`enabled_tools`を適用したあとに効きます。

**実行前の確認**

- `default_tools_approval_mode`：このサーバーのツールを実行する前に確認を取るかどうかを、`auto`・`prompt`・`writes`・`approve`から選びます。

```toml
[mcp_servers.billing_api]
url = "https://api.example.com/mcp"
startup_timeout_sec = 30
tool_timeout_sec = 180
disabled_tools = ["refund_payment"]
default_tools_approval_mode = "writes"
```

上の例は、決済系のサーバーに対して起動とツール実行の待ち時間を延ばし、返金ツールを使用禁止にしたうえで、データを変えうるツールの前に確認を挟む設定です。`writes`を選ぶと、読み取り専用と宣言されたツールは確認なしで動き、それ以外は実行前に確認が入ります。

個別のツールだけ扱いを変えたい場合は、`[mcp_servers.<名前>.tools.<ツール名>]`というテーブルを作り、`approval_mode`で上書きします。

## OAuthで認証する：codex mcp login

OAuthに対応したHTTPのサーバーは、登録しただけでは呼び出せません。`codex mcp login <名前>`を実行するとブラウザが開くので、サインインして権限を許可すれば、Codexが認証情報を保存します。ログインには次のオプションがあります。

- `--no-browser`：ブラウザが起動できない環境でログインするときに付けます。
- `--scopes read,write`：このログインで要求するスコープを、自分で指定したいときに使います。
- `--oauth-client-registration`：クライアント登録の方式を`cimd`または`dcr`に決め打ちします。指定しなければ`auto`です。

認証情報を削除するコマンドは`codex mcp logout <名前>`です。認証情報の置き場所を変えたいときは、`mcp_oauth_credentials_store`に`auto`、`file`、`keyring`のどれかを設定します。コールバックを受け取るポートを決まった番号にしたい場合（ファイアウォールの設定に合わせる場合など）は、`mcp_oauth_callback_port`を指定します。

## 登録内容の確認と削除

```bash
codex mcp list
codex mcp get docs-search
codex mcp remove docs-search
```

`list`は登録済みサーバーの一覧、`get`は1件分の設定、`remove`は削除です。`list`と`get`に`--json`を付けると、ほかのツールで処理しやすいJSONで出力されます（`get`では生の設定がそのまま出ます）。

対話画面からも確認できます。CodexのTUIやChatGPTデスクトップアプリの入力欄で`/mcp`と打てば、現在有効なサーバーが表示されます。

## 例：CodexからAwwtomationを使う

Awwtomation MCPは、320以上のビジネスツールを`https://app.awwtomation.com/mcp`というリモートMCP URL 1つで提供するホスト型MCPサーバーです。必要なのはURLとOAuthのサインインだけで、`bearer_token_env_var`やヘッダーの設定はいりません。通信方式はStreamable HTTPです。

1. Awwtomationにサインインし、Codexで扱うツール（Shopify、Stripe、Linearなど）を接続します。作ったばかりの接続は読み取り専用です。
2. `~/.codex/config.toml`に次の2行を書き足します。コマンドで済ませるなら`codex mcp add awwtomation --url https://app.awwtomation.com/mcp`です。

```toml
[mcp_servers.awwtomation]
url = "https://app.awwtomation.com/mcp"
```

3. ターミナルなら`codex mcp login awwtomation`を実行します。IDE拡張機能やデスクトップアプリの場合は、再起動してから「Authenticate」を選びます。
4. ブラウザにAwwtomationの同意画面が出たら、Codexに使わせたいコネクタだけを選んで承認します。
5. `codex mcp list`か`/mcp`でつながったことを確認し、Codexに`list_connections`を呼ばせて、見えている接続を確かめます。

AwwtomationのOAuthは、クライアント登録に動的クライアント登録（DCR）を使っており、CIMDはサポートしていません。初期設定の`auto`でログインが完了しない場合は、`codex mcp login awwtomation --oauth-client-registration dcr`のように方式を明示してください。

書き込みの許可は段階的です。Commonプランでは読み取りのみで、有料プランでも新しい接続は、オーナーか管理者がその接続の書き込み操作を有効にするまで読み取り専用です。オーナーと管理者は、チームメンバーと接続の組み合わせごとに「アクセスなし」「読み取り」「読み書き」を選べます。

書き込みを有効にしたあとは、Awwtomation側で呼び出しを止めて承認を待つことはありません。Codexの`default_tools_approval_mode = "writes"`のように、クライアントの側で確認を残しておくと安全です。Free・Starter・Studio・Scale・Enterpriseの各プランの違いは[料金プラン](/jp/mcp-pricing/)にまとめています。

Claude Code向けの同じ手順は、[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)で解説しています。英語で読める場合は、Codex専用の案内ページ（[Codex](/ai-clients/codex/)）も参考になります。

## 参考資料

- Model Context Protocol（OpenAI Codexドキュメント）: https://learn.chatgpt.com/docs/extend/mcp
- Developer commands：codex mcpのコマンド一覧（OpenAI Codexドキュメント）: https://learn.chatgpt.com/docs/developer-commands
- 設定ファイルのリファレンス（OpenAI Codexドキュメント）: https://learn.chatgpt.com/docs/config-file/config-reference
- 認可（Model Context Protocol仕様）: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- Connecting custom MCP servers in ChatGPT（OpenAIヘルプセンター）: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt

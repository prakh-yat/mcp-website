---
title: "mcp-remoteの使い方：stdio専用クライアントの中継役"
description: "mcp-remoteは、ローカル接続しか扱えないMCPクライアントとリモートMCPサーバーの間を取り持つnpmパッケージです。設定の書き方、オプション、つながらないときの対処、外してよいクライアントを説明します。"
h1: "mcp-remoteの使い方：stdioしか話せないクライアントをリモートMCPサーバーにつなぐ方法と、もう要らない場面"
slug: "/jp/blog/mcp-remote/"
category: "使い方"
primary_keyword: "mcp-remote"
secondary_keywords: ["mcp-remote 使い方", "npx mcp-remote", "mcp-remote claude desktop", "リモートmcpサーバー 接続", "mcp-auth"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "mcp-remoteは、手元で起動するstdio型のサーバーしか扱えないクライアントに、リモートMCPサーバーを中継するnpmパッケージです。2026年12月時点で主要なクライアントはURLで直接つなげるため、出番はstdio専用のクライアントや、接続元を自分のPCにしたい場面に絞られます。"
faq:
  - q: "mcp-remoteは何のためのツールですか？"
    a: "stdio型のサーバーしか扱えないMCPクライアントを、URLで公開されたリモートMCPサーバーにつなぐためのnpmパッケージです。クライアントはmcp-remoteをローカルサーバーとして起動し、mcp-remoteがHTTPでの通信とOAuthのサインインを引き受けます。"
  - q: "mcp-remoteが保存したトークンはどこにありますか？"
    a: "何も設定しなければ`~/.mcp-auth`フォルダです。環境変数`MCP_REMOTE_CONFIG_DIR`を使えば別の場所にできます。サインインからやり直したいときは、このフォルダを削除し、クライアントを起動し直してください。"
  - q: "Claude Desktopでもmcp-remoteを挟む必要がありますか？"
    a: "たいていはありません。Claude DesktopにはリモートサーバーのURLをカスタムコネクタとして登録する機能があります。社内ネットワークの中にしかないサーバーなど、自分のPCから接続させたい事情があるときだけ検討してください。"
  - q: "`http://`で始まるURLにもつなげますか？"
    a: "`--allow-http`を付ければつながります。ただしREADMEは、この設定を盗聴のおそれがない信頼できるプライベートネットワークに限るよう求めています。インターネットをまたぐ通信でこのオプションを使うのは避けてください。"
  - q: "Awwtomationにmcp-remoteは必要ですか？"
    a: "必要ありません。AwwtomationはStreamable HTTPとOAuthで接続するリモートサーバーなので、Claude、Claude Code、Codex、ChatGPTなど、URLで直接つなげるクライアントの標準の方法で登録します。Awwtomationの接続ガイドもmcp-remoteの手順は扱っていません。"
---
mcp-remoteは、手元で起動するstdio型のサーバーしか扱えないMCPクライアントと、インターネット上のリモートMCPサーバーとの間に入って通信を取り次ぐnpmパッケージです。クライアントの側から見ると普通のローカルサーバーとして動き、背後ではHTTPでリモートサーバーと話し、OAuthのサインインも肩代わりします。ただし2026年12月時点では、Claude、Claude Code、Codex、Grok Build（旧Cursor）、VS Codeのいずれもリモートサーバーに直接つなげるため、mcp-remoteが必要になるのはstdio専用のクライアントを使う場合などに限られます。

## まず確認：自分のクライアントに必要か

mcp-remoteを設定する前に、使っているクライアントがURLでの接続に対応していないかを確かめてください。READMEにも、クライアントが認証付きのリモートサーバーを扱えるようになったら、mcp-remoteは外してかまわないと書かれています。

| クライアント | 中継なしでつなぐ手段 | mcp-remoteは |
|---|---|---|
| Claude（Web版とデスクトップ版） | URLをカスタムコネクタとして登録。Free、Pro、Max、Ultra、Team、Enterpriseのどのプランでも使え、Freeは1件まで | 使わない |
| Claude Code | HTTPトランスポートを指定し、`claude mcp add --transport http <名前> <URL>`でサーバーを登録 | 使わない |
| Codex | `config.toml`に`url`を書き、`codex mcp login`でサインイン | 使わない |
| Grok Build（旧Cursor） | `mcp.json`に`url`を書く（OAuth対応） | 使わない |
| VS Code | `mcp.json`で`"type": "http"`を指定（OAuth対応） | 使わない |
| stdioしか扱えないクライアント | 手段がない | 使う |

表の上5つに当てはまるなら、この記事の設定は不要です。mcp-remoteがまだ役に立つ場面は、後半の「mcp-remoteがまだ役に立つ2つの場面」で説明します。

## mcp-remoteが中でしていること

こうした中継役が必要になった理由は、MCPの通信方式を見るとわかります。仕様が標準として定めているトランスポートは2種類です。

- **stdio**：クライアントがサーバーを自分のPCで子プロセスとして立ち上げ、標準入出力を通じてメッセージを送り合う方式です。
- **Streamable HTTP**：URLを持つリモートサーバーとHTTPで通信する方式です。2025-03-26版の仕様から、以前のHTTP+SSEに代わる標準になりました。

もう1つの違いがサインインです。仕様に書かれた認可の仕組みはHTTPのトランスポートを前提にしていて、stdioの実装はそれを使わず、環境変数などから認証情報をもらうのが推奨です。つまり、stdioしか話せないクライアントには、リモートサーバーへ接続する手段も、そのためのOAuthを進める手段もありません。

mcp-remoteはその穴を埋めます。1回の呼び出しを追うと、流れは次のようになります。

1. クライアントはmcp-remoteをローカルサーバーとして起動し、いつもどおりstdioでリクエストを書き込みます。
2. mcp-remoteはその中身をHTTPのリクエストに載せ替えて、リモートサーバーへ送ります。
3. サーバーから401（未認証）が返ってきたら、mcp-remoteがブラウザを開いてサインインを促します。
4. サインインを終えたブラウザは自分のPCの`localhost`に戻され、mcp-remoteは受け取った認証情報を`~/.mcp-auth`に書き込みます。
5. 認証情報を添えてリクエストを再送し、返ってきた結果をstdioに書き戻してクライアントに渡します。

## Claude Desktopに設定する例

READMEにある設定例は、Claude Desktop、Cursor、Windsurfで同じ形式です。ここでは、Claude Desktopから社内Wikiのリモートサーバーにつなぐ場面を例にします。設定ファイルは、メニューバーのClaudeから「Settings...」に進み、「Developer」の中の「Edit Config」を押すと開けます。

ファイルの実体は、macOSなら`~/Library/Application Support/Claude/claude_desktop_config.json`、Windowsなら`%APPDATA%\Claude\claude_desktop_config.json`、Linuxなら`~/.config/Claude/claude_desktop_config.json`にあります。

```json
{
  "mcpServers": {
    "team-wiki": {
      "command": "npx",
      "args": ["-y", "mcp-remote@0.18.0", "https://wiki.example.com/mcp"]
    }
  }
}
```

`command`に`npx`を、`args`にパッケージ名とURLを並べるだけで、Claude Desktopからはこれが1つのローカルサーバーに見えます。書き終えたら、ウィンドウを閉じるだけでなくClaude Desktopをアプリごと終了させ、改めて起動します。サーバー側でサインインが必要なら、最初に接続するタイミングでブラウザが立ち上がります。

例でバージョンを`@0.18.0`と書いているのは意図的です。npxで実行するパッケージには正確なバージョンを書いておくよう、MCPの公式ドキュメントが勧めているためです。2026年12月8日時点でnpmに出ている最新版が`0.18.0`で、動かすにはNode.js 18以上が要ります。

ちなみに、Claude DesktopとWeb版のClaudeには、リモートサーバーのURLをそのまま「カスタムコネクタ」として足す機能があり、Anthropic自身はこちらを案内しています。画面での手順は[ClaudeのMCP設定ガイド](/jp/blog/claude-mcp-setup/)にあります。

## オプション早見表

オプションは、`args`の中でサーバーのURLより後ろに並べます。用途ごとに分けると次のとおりです。

| 用途 | オプション | 説明 |
|---|---|---|
| 接続方式 | `--transport` | `http-first`、`sse-first`、`http-only`、`sse-only`から選ぶ。初期値の`http-first`はまずHTTPで試し、404が返ったらSSEに切り替える |
| 接続方式 | `--allow-http` | `https`以外のURLを受け付ける。盗聴の心配がない、信頼できる社内ネットワークでだけ使う |
| 認証 | `--header` | 任意のヘッダーを付けて送る。APIキーで認証するサーバー用 |
| 認証 | `--static-oauth-client-info` | クライアントの事前登録を必須にしているサーバーで、あらかじめ発行を受けたOAuthクライアントのIDなどを指定する |
| 認証 | `--static-oauth-client-metadata` | 決まったIDやスコープを求めるサーバーに合わせて、mcp-remoteが名乗るクライアントのメタデータを標準のものから差し替える |
| 認証 | `--resource` | 同じサーバーに設定違いで複数つなぐ場合に、OAuthのセッションを別々に保つ |
| 認証 | `--auth-timeout` | ブラウザでのサインインが終わってコールバックが届くまでの待ち時間（秒）。指定しなければ30秒 |
| ツール | `--ignore-tool` | 指定したツールを読み込まない。`*`を使ったワイルドカード指定もできる |
| 調査 | `--debug` | 詳細なログを`~/.mcp-auth`に出力する |

### スペースを含むヘッダーは環境変数経由で渡す

READMEには、Cursor、Codex CLI、Windows版のClaude Desktopでは、引数にスペースが混ざると正しく受け渡されないという注意があります。`Bearer <トークン>`のように途中に空白がある値は`env`に定義した環境変数に入れ、引数からはその変数を参照させてください。

```json
{
  "mcpServers": {
    "team-wiki": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote@0.18.0",
        "https://wiki.example.com/mcp",
        "--header",
        "Authorization:${WIKI_AUTH}"
      ],
      "env": {
        "WIKI_AUTH": "Bearer <トークン>"
      }
    }
  }
}
```

## トークンの置き場所と、つながらないときの確認

OAuthで得た認証情報は、すべて`~/.mcp-auth`というフォルダにまとめて置かれます。場所を変えたいときは、環境変数`MCP_REMOTE_CONFIG_DIR`で別のフォルダを指定します。中身は接続先にアクセスするためのトークンそのものなので、他人と共有したり、クラウドの同期フォルダに入れたりするのは避けてください。

接続がうまくいかないときにREADMEが挙げている確認手順を、試しやすい順に並べると次のようになります。

1. Node.jsのバージョンが18以上になっているかを確かめる。
2. 設定ファイルを直したあと、Claude Desktopをアプリごと終了してから起動し直したかを確かめる。
3. 保存済みの認証情報が古くなっている可能性もあるので、`rm -rf ~/.mcp-auth`でフォルダごと削除し、クライアントを立ち上げ直す。
4. クライアントを切り離して試すために`npx -p mcp-remote@latest mcp-remote-client <URL>`を実行し、サインインからツール一覧の取得までが単体で通るかを見る。

4番目で成功するのにクライアントからはつながらない場合、原因はクライアント側の設定ファイルにあると判断できます。

## mcp-remoteがまだ役に立つ2つの場面

主なクライアントがURLでの接続に対応した今でも、mcp-remoteを選ぶ理由が残る場面は2つあります。

### stdio専用のクライアントを使っている

ローカルサーバーの設定欄しか持たないツールや、以前に作ったまま更新していない社内のエージェントなど、stdioでしかMCPを話せないクライアントからリモートサーバーを使いたいときです。これがmcp-remoteの本来の用途です。

### 接続元を自分のPCにしたい

Claudeのカスタムコネクタは、ユーザーのPCではなくAnthropicのクラウドからサーバーへ接続しにいきます。そのためサーバーは、公開されたインターネットから届く場所にないと使えません。これに対して、`claude_desktop_config.json`に書いたローカルサーバーは、PCが今つながっているネットワークをそのまま使います。VPNの内側にしかないサーバーのように、社内ネットワークからしか届かない相手には、mcp-remoteをローカルサーバーとして起動するのが1つの方法です。

どちらの型を選ぶかの判断材料は[リモート型とローカル型の比較（英語）](/blog/remote-vs-local-mcp-servers/)に、サインインの裏側は[MCPにおけるOAuthの解説（英語）](/blog/mcp-oauth-explained/)にまとめています。

## Awwtomationはmcp-remoteを使わずにつなぐ

Awwtomationは、320以上のビジネスツールを`https://app.awwtomation.com/mcp`という1つのURLで提供するホスト型MCPサーバーです。通信はStreamable HTTPだけで、旧来のSSEは提供しておらず、AIクライアントはOAuthでのみサインインします。

Awwtomationの接続ガイドに、mcp-remoteを使う手順は載っていません。URLで直接つなげるクライアントなら、それぞれのネイティブな登録方法を使ってください。

- [Claude CodeでのMCP設定](/jp/blog/claude-code-mcp/)
- [Codexのconfig.tomlとcodex mcp add](/jp/blog/codex-mcp-setup/)
- [Web版・デスクトップ版ClaudeのMCP設定](/jp/blog/claude-mcp-setup/)
- [ChatGPTのMCP設定](/jp/blog/chatgpt-mcp-setup/)

どのクライアントでも、登録するとブラウザにAwwtomationの同意画面が出るので、そのクライアントに使わせるコネクタだけを選んで承認します。業務ツール側の認証情報はAwwtomationのサーバーで暗号化して保管されるため、AIクライアントにも、`~/.mcp-auth`のような手元のフォルダにも残りません。Commonプランは読み取り専用で2接続まで使え、有料プランとの違いは[料金プラン](/jp/mcp-pricing/)で確認できます。

## 参考資料

- mcp-remote（npm）: https://www.npmjs.com/package/mcp-remote
- mcp-remoteのREADME（GitHub）: https://github.com/punkpeye/mcp-remote
- MCP仕様のトランスポート（2026-07-28版）: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
- MCP仕様の認可（2026-07-28版）: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- MCP仕様2025-03-26版の主な変更点: https://modelcontextprotocol.io/specification/2025-03-26/changelog
- ローカルMCPサーバーへの接続（MCPドキュメント）: https://modelcontextprotocol.io/docs/develop/connect-local-servers
- リモートMCPを使用したカスタムコネクタの開始（Claudeヘルプセンター）: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- リモートMCPを使用したカスタムコネクタの開始（Claudeヘルプセンター日本語版）: https://support.claude.com/ja/articles/11175166
- MCPを使用してClaude Codeをツールに接続する（Claude Codeドキュメント日本語版）: https://code.claude.com/docs/ja/mcp
- Model Context Protocol（OpenAI Codexドキュメント）: https://learn.chatgpt.com/docs/extend/mcp
- Cursor is now Grok Build（Grok）: https://grok.com/news/cursor-is-now-grok-build
- Model context protocol（Grok Buildドキュメント）: https://docs.grok.com/build/agents-window/mcp
- MCPの設定リファレンス（VS Codeドキュメント）: https://code.visualstudio.com/docs/agents/reference/mcp-configuration

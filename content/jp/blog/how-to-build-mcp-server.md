---
title: "MCPサーバーの作り方：PythonとTypeScriptの実装例"
description: "文字数を数えるツールを例に、MCPサーバーの作り方をPythonとTypeScriptの公式SDKで示します。stdioで試作してInspectorで確認し、Claudeに登録してHTTPで公開するまでと、公開前の点検項目を扱います。"
h1: "MCPサーバーの作り方：count_charsツールを例に、手元の試作から公開まで"
slug: "/jp/blog/how-to-build-mcp-server/"
category: "使い方"
primary_keyword: "mcpサーバー 作り方"
secondary_keywords: ["mcp 作り方", "mcpサーバー 自作", "mcp typescript sdk", "mcp python sdk"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "公式SDKを使えば、ツールが1つのMCPサーバーは20行前後のコードで動きます。Pythonはmcpパッケージ、TypeScriptは@modelcontextprotocol/serverを入れてstdioで試作し、Inspectorで呼び出しを確かめてから、外部に出すときだけStreamable HTTPへ切り替えます。"
faq:
  - q: "PythonとTypeScript、どちらでMCPサーバーを書くのがよいですか？"
    a: "決め手はチームが普段使っている言語です。両方の公式SDKが2026-07-28版の仕様をサポートしているので、機能面で悩む場面はあまりありません。GoやC#向けの公式SDKも用意されています。"
  - q: "以前のFastMCPのコードがエラーになるのはなぜですか？"
    a: "Python SDKのv2で、v1の`FastMCP`クラスが`MCPServer`へ改名されたためです。コード側では、import文を`from mcp.server import MCPServer`へ直し、クラス名の参照もあわせて置き換えます。v1から移すときは、SDKのリポジトリにある移行ガイドを見ながら書き換えてください。"
  - q: "手元で動かしているMCPサーバーにWeb版のClaudeから接続できますか？"
    a: "できません。Web版はAnthropicのクラウド側から接続しに来るので、インターネット上にHTTPSで公開したURLが要ります。stdioで動かすサーバーは、Claude CodeかClaude Desktopに登録して使ってください。"
  - q: "自作のMCPサーバーに認証を付けないといけませんか？"
    a: "仕様では必須とされていません。とはいえHTTPで外に出すサーバーにはOAuth 2.1による仕様の認可を実装すべきとされており、利用者のデータに触れるなら省けません。stdioで動かす場合は、認証情報を環境変数で渡すのが基本です。"
  - q: "TypeScript SDK v1のサーバーはいつまで使えますか？"
    a: "`@modelcontextprotocol/sdk`（v1）には、v2安定版のリリース日である2026年7月27日から最低6か月、不具合とセキュリティの修正が提供されます。これから書くサーバーはv2で始めてください。また、旧来のHTTP+SSE方式でつないでくるクライアントには、v2のサーバーは応えられない点に注意してください。"
  - q: "SaaSにつなぐだけなら、サーバーを書かずに済みますか？"
    a: "多くの場合は書かずに済みます。ベンダーが公式MCPサーバーを出していればそのURLを追加するだけで、複数のSaaSを1本にまとめたいならAwwtomationのようなホスト型MCPサーバーを足す方法があります。"
---
ツールが1つだけのMCPサーバーなら、公式SDKを使って20行前後のコードで動かせます。Pythonの`mcp`かTypeScriptの`@modelcontextprotocol/server`でstdioのサーバーを書き、MCP Inspectorで呼び出しを確かめ、Claude CodeやClaude Desktopに登録するのが基本の流れです。社外やクラウドのAIクライアントから使うときだけStreamable HTTPに切り替えますが、時間がかかるのはコードよりも、その後の認可・ホスティング・秘密情報・ログの準備です。

## この記事で作るもの

例として、渡された文章の文字数を返す`count_chars`ツールを1つだけ持つサーバーを作ります。同じものをPythonとTypeScriptの両方で書くので、使う言語の節だけ読み進めてもかまいません。進め方は次の順です。

- **書く**：stdioで動くサーバーを1ファイルで用意する
- **試す**：MCP Inspectorからツールを直接呼ぶ
- **つなぐ**：Claude Code・Claude Desktopから呼べるよう設定する
- **公開する**：Streamable HTTPで待ち受け、URLで届くようにする
- **固める**：認可、ホスティング、秘密情報、流量制限、ログを点検する

仕組みそのものの説明は省きます。MCPがどんな規格かを知りたい方は[MCPとは](/jp/blog/what-is-mcp/)を、サーバーの立ち位置は[MCPサーバーとは](/jp/blog/what-is-mcp-server/)を、JSON-RPCのやり取りは[MCPの仕組み](/jp/blog/how-mcp-works/)を先に読むと理解が早まります。

## 先に確認したいSDKのバージョン（2026年12月時点）

- **Python**：PyPIの`mcp`パッケージ（v2系）を使います。Python 3.11以上が前提で、サーバーを表すクラスは`MCPServer`です。v1にあった`FastMCP`はこの名前に置き換わりました。
- **TypeScript**：`@modelcontextprotocol/server`（SDK v2）を使います。配布形式はESモジュールのみで、実行にはNode.jsが要ります。サーバーのクラス名は`McpServer`です。
- どちらのSDKも、仕様のリビジョン2026-07-28に加えて、それより前の版にも対応しています。

ネットで見つかるサンプルが古い世代のSDK向けということはよくあります。Pythonで`from mcp.server.fastmcp import FastMCP`と書かれていたら、v2では読み込みに失敗します。TypeScriptで`@modelcontextprotocol/sdk`を入れているコードはv1向けです。v1も、v2が安定版になった2026年7月27日を起点に最低6か月は不具合とセキュリティの修正を受けられますが、新規に書くならv2を選びます。

後の手順で使うMCP Inspectorには、Node.jsのバージョン条件があります。22系なら22.23.4以降、24系なら24.22.1以降、または26.12.1以降を用意してください。

## 手順1：Pythonでcount_charsサーバーを書く

`uv`を使う場合は、次の3行でプロジェクトとSDKがそろいます。pipなら`pip install "mcp[cli]"`です。`[cli]`の指定を付けておくと、あとで使う`mcp dev`・`mcp run`・`mcp install`の各コマンドも一緒に入ります。

```bash
uv init text-tools
cd text-tools
uv add "mcp[cli]"
```

続いて`server.py`に次の内容を書きます。

```python
from mcp.server import MCPServer

mcp = MCPServer("text-tools")


@mcp.tool()
def count_chars(text: str) -> int:
    """Count the characters in a text."""
    return len(text)


if __name__ == "__main__":
    mcp.run()
```

ツールの定義に要るのは、デコレーターを付けた普通の関数だけです。引数の型ヒント`text: str`から入力スキーマが作られ、docstringはツールの説明文としてAIモデルに届きます。モデルは説明文を手がかりに呼ぶツールを決めるので、用途が一読で伝わる文にしておきましょう。

最後の`mcp.run()`は、何も指定しなければstdioのトランスポートで起動します。この呼び出しを`if __name__ == "__main__":`の中に置くのは、`mcp dev`などのコマンドがファイルをモジュールとして読み込むからです。

注意点が1つあります。stdioのサーバーにとって標準出力はクライアントとの通信に使う経路なので、そこへ`print()`で何かを書くとやり取りが乱れます。経過を残したいときは、出力先が標準エラーになる`logging`モジュールを使います。

## 手順1（TypeScript版）：同じサーバーをNode.jsで書く

TypeScriptでは、プロジェクトを作る段階で`type=module`を設定します。SDKがESモジュールの形でしか配布されていないためです。`tsx`は、ビルドを挟まずに`.ts`ファイルを直接実行する目的で入れています。

```bash
mkdir text-tools && cd text-tools
npm init -y
npm pkg set type=module
npm install @modelcontextprotocol/server zod tsx
mkdir src
```

`src/index.ts`には、Python版と同じ働きのツールを登録します。

```typescript
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';

function createServer(): McpServer {
    const server = new McpServer({ name: 'text-tools', version: '1.0.0' });
    server.registerTool(
        'count_chars',
        {
            description: 'Count the characters in a text',
            inputSchema: z.object({ text: z.string() })
        },
        async ({ text }) => ({
            content: [{ type: 'text', text: String([...text].length) }]
        })
    );
    return server;
}

void serveStdio(createServer);
console.error('text-tools MCP server running on stdio');
```

`registerTool`の引数は、順にツール名、説明と入力スキーマを入れた設定オブジェクト、呼ばれたときに動く関数です。入力スキーマをZodで書いておけば、モデル向けのJSON Schemaの生成も、届いた引数のチェックもSDKが受け持ちます。関数の戻り値は、テキストなどのブロックを配列にした`content`です。

起動は`npx tsx src/index.ts`です。標準エラーに起動メッセージが表示され、入力を待つ状態で止まれば準備完了です。Python版と同じ理由で、ログには`console.error`を使います。`console.log`がたった1行混ざるだけでも、JSON-RPCのメッセージが崩れます。

待ち受けに`serveStdio`を選んでいるのにも理由があります。これなら2026-07-28版のクライアントにも古い版のクライアントにも応答できます。古いチュートリアルには`server.connect(new StdioServerTransport())`で接続する例が載っています。modelcontextprotocol.ioの説明では、この方法で応答できるのは2025年世代のクライアントまでです。

## 手順2：MCP Inspectorから呼び出してみる

AIクライアントにつなぐ前に、公式のテストツールであるMCP Inspectorで単体確認をしておくと、問題の切り分けが楽になります。Inspectorはクライアントの役をして、ツールを手で実行できる画面を出してくれます。Pythonの`mcp dev`も中でInspectorを呼ぶので、Python版でもNode.jsは必要です。

Python版のディレクトリでは、次のコマンドで立ち上げます。

```bash
uv run mcp dev server.py
```

TypeScript版のディレクトリなら、こちらです。

```bash
npx @modelcontextprotocol/inspector npx tsx src/index.ts
```

ブラウザの画面で**Connect**を押してから**Tools**タブを開き、`count_chars`を選びます。`text`欄に`こんにちは`と入れて実行し、結果が`5`なら成功です。

もう1つ確かめておきたいのが、新しい版の仕様への応答です。Inspectorは何も指定しないと2025年世代の手順（legacy）で接続するので、CLIモードに`--protocol-era modern`を付けて、2026-07-28版のクライアントとして話しかけます。

```bash
npx @modelcontextprotocol/inspector --cli npx tsx src/index.ts --protocol-era modern --method tools/list
```

## 手順3：ClaudeのアプリやCLIから使う

### Claude Codeに登録する

stdioのサーバーを登録するときは、`--`より後ろにサーバーを起動するコマンドをそのまま書きます。1行目はTypeScript版で、プロジェクトのディレクトリで実行します。2行目はPython版で、`server.py`の場所を絶対パスで渡します。

```bash
claude mcp add --transport stdio text-tools -- npx tsx src/index.ts
claude mcp add --transport stdio text-tools-py -- uv run --with "mcp[cli]" mcp run /absolute/path/to/server.py
```

スコープを指定しなければlocalになり、登録したプロジェクトの中でだけ使えます。Claude Codeで`/mcp`を開けば、つながっているかとツールの一覧が見られます。スコープの使い分けや権限ルールは[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)をご覧ください。

### Claude Desktopに登録する

Python版なら、`uv run mcp install server.py`を実行するだけでClaude Desktopに追加されます。設定ファイルを自分で編集する場合は、`claude_desktop_config.json`の`mcpServers`の中に、サーバー名をキーにして`command`（起動コマンド）と`args`（引数）を書きます。設定ファイルがあるフォルダはOSで異なります。

- macOS：`~/Library/Application Support/Claude/`
- Windows：`%APPDATA%\Claude\`

```json
{
  "mcpServers": {
    "text-tools-py": {
      "command": "uv",
      "args": ["run", "--with", "mcp[cli]", "mcp", "run", "/absolute/path/to/server.py"]
    }
  }
}
```

編集が終わったら、Claude Desktopを再起動して反映させます。「uvが見つからない」と表示される場合は、`which uv`（Windowsは`where uv`）で出てきたフルパスを`command`に入れてください。macOSでは`~/Library/Logs/Claude/mcp-server-<サーバー名>.log`にサーバー別のログが出るので、つながらないときの調査はここから始めると早く済みます。

## 手順4：Streamable HTTPで外から呼べるようにする

stdioで動くサーバーを使えるのは、そのプロセスを立ち上げたアプリだけです。別のPCやクラウドで動くAIクライアントに使ってもらうには、HTTPで待ち受けるStreamable HTTPへ移します。2026-07-28版の流れでは、クライアントがリクエスト1件ごとにHTTPのPOSTを送り、サーバーはJSON、またはSSEのストリームで返します。

### Python版の変更点

変えるのは`mcp.run()`の引数だけです。下の例では`http://127.0.0.1:3001/mcp`で待ち受けます。portを書かなければ8000番になり、パスはどちらも`/mcp`です。

```python
if __name__ == "__main__":
    mcp.run(transport="streamable-http", port=3001)
```

### TypeScript版（Expressを使う）

Expressと、SDKのExpress連携用パッケージを追加します。

```bash
npm install @modelcontextprotocol/express @modelcontextprotocol/node express
```

HTTP用の入口として`src/http.ts`を用意します。

```typescript
import { createMcpExpressApp } from '@modelcontextprotocol/express';
import { toNodeHandler } from '@modelcontextprotocol/node';
import { createMcpHandler, McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';

const handler = createMcpHandler(() => {
    const server = new McpServer({ name: 'text-tools', version: '1.0.0' });
    server.registerTool(
        'count_chars',
        { description: 'Count the characters in a text', inputSchema: z.object({ text: z.string() }) },
        async ({ text }) => ({ content: [{ type: 'text', text: String([...text].length) }] })
    );
    return server;
});

const app = createMcpExpressApp();
const node = toNodeHandler(handler);
app.all('/mcp', (req, res) => void node(req, res, req.body));
app.listen(3000, '127.0.0.1');
```

`createMcpHandler`に渡した関数はリクエストが来るたびに呼ばれ、そのつど新しい`McpServer`が作られます。`createMcpExpressApp`のほうは、JSON本文の解析に加えて、DNSリバインディング攻撃への備えとなる`Host`・`Origin`ヘッダーのチェックを最初から備えています。

`npx tsx src/http.ts`で立ち上げたら、もう1つのターミナルからcurlで`tools/list`を投げてみます。応答はSSEの`message`イベントとして届き、中に`count_chars`が見えるはずです。

```bash
curl -s -X POST http://127.0.0.1:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

### URLで登録して試す

InspectorのCLIはHTTPのサーバーにも使えます。1行目でツール一覧を取得し、問題がなければ2行目でClaude CodeにURLとして登録します。

```bash
npx @modelcontextprotocol/inspector --cli --transport http --server-url http://127.0.0.1:3000/mcp --method tools/list
claude mcp add --transport http text-tools-http http://127.0.0.1:3000/mcp
```

ここで落とし穴が1つあります。Claudeのカスタムコネクタ（Web版・デスクトップ版）は手元のPCではなくAnthropicのクラウドから接続してくるため、`127.0.0.1`を指定してもつながりません。公開インターネットからHTTPS（443番ポート）で到達できるURLを別に用意する必要があります。

## 手順5：ほかの人に使ってもらう前の点検

ここからはコードよりも運用の話です。HTTPで公開したサーバーを他人に渡す前に、5つの観点で見直します。

### 認可：OAuth 2.1のリソースサーバーとして振る舞う

- 仕様のうえでは、認可はオプション扱いです。それでもHTTPで動かすサーバーには仕様どおりの認可が求められており、利用者のデータを扱うなら実質的に欠かせません。stdioで動かす場合は、APIキーなどの認証情報を環境変数経由で渡します。
- OAuth 2.1の役割分担でいうと、MCPサーバーはリソースサーバーにあたります。仕事はトークンの発行ではなく、届いたトークンの検証です。どの認可サーバーを使えばよいかは、Protected Resource Metadata（RFC 9728）を公開してクライアントに伝えます。
- 検証では、そのトークンが自分のサーバーを宛先として発行されたかまで確認します。受け取ったトークンを下流の別APIへ流用する「トークンパススルー」は禁じられています。
- 応答のステータスは、トークンが無効なら401、スコープが足りなければ403と`insufficient_scope`です。URLのクエリ文字列でトークンを運ぶことは許されず、本番の認可サーバーはHTTPS上で動かします。
- クライアントの登録方式にも目を向けます。最新の仕様が推しているのは、Client ID Metadata Documents（CIMD）という登録方式です。もう1つのDynamic Client Registration（DCR）は、同じ仕様の中で非推奨とされました。ただしClaudeのドキュメントは、2025年版の認可仕様に沿ってDCRもサポートすると書いています。接続させたいクライアントがどちらを使うのかは、事前に調べておきましょう。
- 認可サーバーを自前で作るのは避け、専用のIDプロバイダーに任せます。なお、v1のTypeScript SDKが持っていた認可サーバー機能は、v2で開発が止まっています（凍結）。サーバー側の実装には、トークン検証の`requireBearerAuth`と、メタデータ公開の`mcpAuthMetadataRouter`を使います。
- スコープは用途に必要な範囲に絞ります。何でも許す包括的なスコープは避けるよう、公式のセキュリティガイドも勧めています。

### ホスティング：ヘッダー検証と振り分け

- `Origin`ヘッダーの検証は省けません。開発機で動かすときは0.0.0.0（全インターフェース）で待ち受けず、127.0.0.1だけにバインドします。
- 公開に使うホスト名は許可リストへ登録します。TypeScriptではアプリを作るときにホストと許可リストを渡し（この節の最後に例を載せます）、Pythonでは`transport_security`を設定しないままデプロイすると、どのリクエストも「421 Invalid Host header」ではじかれます。
- 2026-07-28版のリクエストはそれぞれが単独で完結するので、ワーカーをまたいで振り分けても困りません。一方、2025-11-25以前のクライアントはセッションを持つため、Python SDKで`stateless_http=True`を指定していなければ、ロードバランサー側でスティッキーセッションを有効にします。
- Claude側の上限にも合わせます。Web版とデスクトップ版では、ツール結果はおよそ15万文字、1回の呼び出し時間は240秒が上限です。Claude Codeの場合、受け取れる出力の初期上限は25,000トークンです。この値は環境変数`MAX_MCP_OUTPUT_TOKENS`で調整できます。大量のデータはページ単位で返すように作っておきます。

TypeScriptで許可リストを指定する例です。

```typescript
const app = createMcpExpressApp({ host: '0.0.0.0', allowedHosts: ['mcp.example.com'] });
```

### 秘密情報：コードにもログにも残さない

- APIキーやクライアントシークレットはソースコードに埋め込まず、環境変数かシークレット管理サービスから取得します。Claude Codeに登録する場合は、`--env KEY=value`の形で値を指定します。
- 接続先サービスのトークンは、サーバーの外に出さないのが原則です。AIクライアントへの応答にも、ログにも含めません。
- Python SDKを複数ワーカーで動かすなら、複数回の往復をまたいで使われる`requestState`の暗号鍵を全ワーカーでそろえます。何もしなければ、鍵はワーカーごとに別々に生成されます。

### レート制限：ヘッダーで振り分ける

- 2026-07-28版からは、ヘッダーの面でも変化があります。リクエストはどれも`Mcp-Method`ヘッダーを伴い、ツールを呼ぶリクエストには`Mcp-Name`ヘッダーが追加されます。そのためゲートウェイは、本文をパースしなくてもメソッド単位やツール単位で振り分けや流量制限をかけられます。
- ヘッダーを根拠に制限する中継サーバーには注意点があります。`MCP-Protocol-Version`を見て、ヘッダーと本文の照合が必須になった版かを判定し、それより古い版やヘッダーが欠けたリクエストは通さないことが求められています。サーバー本体の側でも、ヘッダーと本文の内容が合わないリクエストには400を返して拒否します。

### ログ：標準出力以外に残す

- ログの出し先も見直しが必要です。仕様で定義されていた「logging」の仕組みは2026-07-28版から推奨されなくなったため、標準エラー出力かOpenTelemetryを使います。
- 呼び出し元、時刻、ツール名を記録しておけば、トラブルのときに経緯を追えます。
- 繰り返しになりますが、stdioのサーバーで標準出力にログを書くのは禁物です。

## そもそも自作が必要かを見極める

サーバーを書く価値が大きいのは、社内データベースや自社APIのように、ほかにMCPでつなぐ手段がない相手です。よく知られたSaaSが相手なら、書かずに済む選択肢が2つあります。ベンダー自身が公開する公式MCPサーバーと、多数のSaaSを1か所でまとめて提供するホスト型MCPサーバーです。

| 選択肢 | 合う接続先 | 開発と運用 | 認可と認証情報 | 費用 |
|---|---|---|---|---|
| 自作する | 社内システム、独自データ、自社API | 開発に加え、ホスティングと監視も自前 | 認可の実装も、接続先の認証情報の管理も自前 | インフラ費と開発工数 |
| ベンダー公式のMCPサーバー | そのベンダーの製品だけ | 開発不要。運用はベンダー | ベンダーが用意し、管理する | ベンダーの料金体系しだい |
| ホスト型（Awwtomation） | カタログ内のSaaS（320以上のツール） | 開発不要。運用はAwwtomation | AIクライアントはOAuthでサインイン。接続先の認証情報はAES-256-GCMで暗号化して保管され、AIクライアントには渡らない | Freeは読み取り専用、有料は$39/月から。ツール呼び出しは課金対象外 |

Awwtomation MCPでは、カタログのツールが`https://app.awwtomation.com/mcp`という1本のURLにまとまっています。通信方式はStreamable HTTP、AIクライアントの認証はOAuthで、MCP仕様は2025-11-25版までに対応します。接続できるのは、OAuthとリモートURLに対応したクライアントです。APIキー方式だけのツールや、stdioのコマンド登録しかできないツールでは使えません。

カタログにない社内システムはAwwtomationでは扱えません。そこだけを自作サーバーで用意し、同じAIクライアントに両方を並べて登録する構成が現実的です。

書き込みの扱いも押さえておきます。Commonプランでは読み取りしかできず、有料プランでも新しく作った接続は、オーナーか管理者が書き込み操作を有効にするまで読み取り専用のままです。有効にしたあとはAwwtomation側で呼び出しを保留して承認を待つ仕組みがないので、AIクライアントの確認ダイアログは残しておきましょう。対応ツールは[MCPサーバー一覧](/jp/mcp-integration/)、選び方の考え方は[おすすめのMCPサーバー](/jp/blog/best-mcp-servers/)、プランの違いは[料金プラン](/jp/mcp-pricing/)で確認できます。

## 参考資料

- MCP仕様（リビジョン2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28
- MCP仕様 Streamable HTTP（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- MCP仕様 認可: https://modelcontextprotocol.io/specification/latest/basic/authorization
- MCP仕様 バージョン管理: https://modelcontextprotocol.io/specification/versioning
- MCPのセキュリティのベストプラクティス: https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices
- MCPサーバーを作る（modelcontextprotocol.io）: https://modelcontextprotocol.io/docs/develop/build-server
- Python SDK（GitHub）: https://github.com/modelcontextprotocol/python-sdk
- Python SDK v2への移行ガイド: https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/migration.md
- Python SDK サーバーの起動: https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/run/index.md
- Python SDK デプロイとスケール: https://github.com/modelcontextprotocol/python-sdk/blob/main/docs/run/deploy.md
- mcp（PyPI）: https://pypi.org/project/mcp/
- TypeScript SDK（GitHub）: https://github.com/modelcontextprotocol/typescript-sdk
- TypeScript SDK v2 最初のサーバー: https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server.html
- TypeScript SDK v2 Expressで公開する: https://ts.sdk.modelcontextprotocol.io/v2/serving/express.html
- TypeScript SDK v2 HTTPで公開する: https://ts.sdk.modelcontextprotocol.io/v2/serving/http.html
- TypeScript SDK v2 認可: https://github.com/modelcontextprotocol/typescript-sdk/blob/main/docs/serving/authorization.md
- MCP Inspector（GitHub）: https://github.com/modelcontextprotocol/inspector
- Claude CodeのMCPドキュメント: https://code.claude.com/docs/en/mcp
- Claudeのコネクタを作る（Claudeドキュメント）: https://claude.com/docs/connectors/building
- リモートMCPを使用したカスタムコネクタの開始（Claudeヘルプセンター）: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp

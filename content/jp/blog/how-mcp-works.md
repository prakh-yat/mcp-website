---
title: "MCPの仕組みとは？ホスト・クライアント・サーバーと通信の流れ"
description: "MCP（Model Context Protocol）の仕組みを開発者向けに解説。ホスト・クライアント・サーバーの役割、JSON-RPCのやり取り、トランスポート、認可、2026-07-28までの仕様の変遷をまとめました。"
h1: "MCPの仕組み：Model Context Protocolの仕様を技術的に解説"
slug: "/jp/blog/how-mcp-works/"
en: "/blog/model-context-protocol/"
category: "MCPの基本"
primary_keyword: "mcp 仕組み"
secondary_keywords: ["mcp プロトコル", "mcpクライアント", "model context protocol 仕様", "mcp 2026-07-28", "mcp json-rpc", "mcp トランスポート"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "MCPでは、AIアプリ（ホスト）が接続先ごとにクライアントを作り、各クライアントがMCPサーバーとJSON-RPC 2.0のメッセージをやり取りします。通信はローカルならstdio、リモートならStreamable HTTPで運ばれ、サーバーはツール・リソース・プロンプトを提供します。現行の仕様リビジョン2026-07-28では、コアプロトコルがステートレスになりました。"
faq:
  - q: "MCPはどのような仕組みで動いていますか？"
    a: "AIアプリの中のクライアントが、MCPサーバーにJSON-RPC 2.0のリクエストを送ります。まずtools/listでツールの一覧を受け取り、モデルが選んだツールをtools/callで実行します。サーバーは多くの場合、製品のAPIを呼んで処理し、結果をモデルが読める形で返します。"
  - q: "MCP仕様の最新バージョンはどれですか？"
    a: "2026年7月28日に公開されたリビジョン2026-07-28です。initializeハンドシェイクとセッションを廃止し、server/discoverと複数往復リクエスト（MRTR）を追加しました。roots・sampling・logging・Dynamic Client Registrationは非推奨になっています。SDKやクライアントの対応には時間差があるため、2025-11-25も広く使われています。"
  - q: "MCPはステートレスになったのですか？"
    a: "2026-07-28以降、プロトコルのレベルではステートレスです。各リクエストが自分のバージョンとクライアントのケイパビリティを持ち、どのサーバーインスタンスでも応答できます。呼び出しをまたいで状態が必要な場合は、ツールが返す明示的なハンドルを次の呼び出しの引数として渡します。"
  - q: "MCPのトランスポートには何がありますか？"
    a: "標準は2つです。stdioはローカルサーバーをサブプロセスとして起動し、改行区切りのメッセージを標準入出力でやり取りします。Streamable HTTPは1つのエンドポイントにメッセージごとにPOSTし、JSONかそのリクエスト専用のSSEストリームで応答します。旧来のHTTP+SSEトランスポートは非推奨です。"
  - q: "MCPの認証はどのように行われますか？"
    a: "リモートサーバーで認可が必要な場合は、OAuth 2.1をベースにしたプロファイルに従います。PKCE、リソースインジケーター（RFC 8707）、Protected Resource Metadata（RFC 9728）などを使います。ローカルのstdioサーバーは、環境変数などから認証情報を読み込みます。"
  - q: "MCPは誰が管理していますか？"
    a: "MCPのメンテナーが技術的な方向性を決めています。2025年12月からはLinux Foundation傘下のAgentic AI Foundationのプロジェクトです。仕様の変更はSEPと呼ばれる公開の提案を通じて行われ、ワーキンググループとメンテナーが審査します。"
---
MCP（Model Context Protocol）は、AIアプリ（ホスト）が接続先ごとに作るクライアントと、ツールやデータを提供するMCPサーバーが、JSON-RPC 2.0のメッセージでやり取りする仕組みです。メッセージはローカルならstdio、リモートならStreamable HTTPで運ばれ、モデルが選んだツールをサーバーが実行して結果を返します。現行の仕様リビジョンは2026-07-28で、コアプロトコルがステートレスになりました。

この記事は、MCPサーバーやMCPクライアントを作る・評価する開発者向けの技術解説です。専門用語を使わない説明は[MCPとは](/jp/blog/what-is-mcp/)、サーバーの役割と具体例は[MCPサーバーとは](/jp/blog/what-is-mcp-server/)をご覧ください。仕様は日付つきのリビジョンとして公開されています。ここでは現行の2026-07-28を軸に、広く使われている2025-11-25との違いも示します。

## Model Context Protocolが定めているもの

MCPが定めているのは、AIアプリが外部のツールやデータを1つの共通インターフェースで使うための、役割・メッセージ・ルールです。プロジェクトは、仕様書、公式SDK、MCP Inspectorなどの開発ツール、リファレンスサーバーの4つで構成されています。

アーキテクチャのドキュメントは、対象範囲をはっきり区切っています。MCPが扱うのはコンテキストをどうやり取りするかであり、アプリがモデルをどう使うか、受け取ったコンテキストをどう管理するかは対象外です。設計は、コードエディタと言語ツールの間を標準化したLanguage Server Protocolを手本にしています。

## 3つの役割と2つの層

MCPには、ホスト・クライアント・サーバーの3つの役割があります。

| 役割 | 責任 | 例 |
|---|---|---|
| ホスト | AIアプリ本体。クライアントを作り、利用者の同意を取り、集めたコンテキストをまとめる | Claude Desktop、VS Code、ChatGPT |
| クライアント | 1つのサーバーとの接続を1本保持する | 利用者が追加したサーバーの数だけ作られる |
| サーバー | 1つのシステムのツール・リソース・プロンプトを提供する | Sentryのリモートサーバー、ローカルのファイルシステムサーバー |

公式ドキュメントの例では、VS CodeがSentryのリモートサーバーとローカルのファイルシステムサーバーに同時につながり、2つのクライアントを動かしています。ローカルのstdioサーバーは通常1つのクライアントだけを相手にし、リモートサーバーは多数のクライアントを相手にします。

プロトコルは2層構造です。

- **データ層**：ディスカバリー、サーバーの機能、クライアントの機能、進捗通知・キャンセル・ページングなどのユーティリティを扱うJSON-RPC 2.0のメッセージ群です。
- **トランスポート層**：メッセージを運ぶ方法と、認可を扱います。どのトランスポートでも、運ばれるメッセージの中身は同じです。

## リクエスト1回の流れ（リビジョン2026-07-28）

2026-07-28では、接続の最初に行っていた`initialize`ハンドシェイクと、プロトコルレベルのセッションがなくなりました。代わりに、すべてのリクエストが`_meta`にプロトコルバージョン、クライアント情報、クライアントのケイパビリティを載せて送られます。そのため、どのサーバーインスタンスでもどのリクエストにも答えられます。

典型的な流れは次のとおりです。

1. **ディスカバリー（任意）**：クライアントが`server/discover`を呼びます。サーバーはこのメソッドの実装が必須ですが、クライアントは省略できます。結果には`supportedVersions`と`capabilities`が入り、モデル向けの`instructions`を含めることもできます。
2. **ツール一覧の取得**：`tools/list`が、各ツールの名前・説明・入力のJSON Schemaを返します。結果には`ttlMs`と`cacheScope`というキャッシュのヒントがつきます。
3. **ツールの呼び出し**：モデルがツールを選び、クライアントが引数つきの`tools/call`を送ります。
4. **追加の入力が必要な場合**：サーバーは最終結果の代わりに`resultType: "input_required"`を返し、クライアントが答えを集めて呼び出しをやり直します。
5. **完了**：サーバーが`resultType: "complete"`とツールの出力を返します。

たとえば利用者が「今月まだ入金されていない請求書は？」と尋ね、モデルが架空の`list_unpaid_invoices`ツールを選んだとします。クライアントが送る`tools/call`は次のようになります。

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "list_unpaid_invoices",
    "arguments": { "month": "2026-12" },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": { "name": "sample-client", "version": "0.3.0" },
      "io.modelcontextprotocol/clientCapabilities": { "elicitation": {} }
    }
  }
}
```

サーバーの応答には、2026-07-28から`resultType`が必ず入ります。

```json
{
  "jsonrpc": "2.0",
  "id": 7,
  "result": {
    "resultType": "complete",
    "content": [{ "type": "text", "text": "未入金の請求書は4件、合計382,000円です" }],
    "isError": false
  }
}
```

エラーは2種類に分かれます。存在しないツールを呼んだといったプロトコル上の誤りは、通常のJSON-RPCエラーとして返ります。日付の形式が不正だったなど、ツールの実行時に起きた失敗は、`isError: true`のついた通常の結果として返ります。後者はモデルが読んで入力を直せるように、あえて結果の形にしています。

### 複数往復リクエスト（MRTR）

以前のリビジョンでは、サーバーが処理の途中でクライアントに独自のリクエストを送れましたが、そのために接続を開いたままにする必要がありました。複数往復リクエスト（Multi Round-Trip Requests、MRTR）は、接続を保持せずに追加の入力を受け取るための仕組みです。

- サーバーは`resultType: "input_required"`とともに`inputRequests`（例：`elicitation/create`）を返し、中身を見せない文字列`requestState`を添えることができます。
- クライアントは答えを集め、`inputResponses`と受け取ったままの`requestState`をつけて、新しいJSON-RPCの`id`で元のリクエストを送り直します。
- サーバーは`requestState`を攻撃者が書き換えうる入力として扱う必要があります。認可やビジネスロジックに影響する場合は、HMACや認証付き暗号で改ざんを防がなければなりません。

MRTRが使えるのは、`tools/call`・`resources/read`・`prompts/get`の3つだけです。

### バージョンとケイパビリティの扱い

- クライアントのケイパビリティは、毎回のリクエストに載ります。サーバーは、クライアントが宣言していない種類の入力要求を送ってはいけません。`elicitation`を宣言していないクライアントに`elicitation/create`は送れません。
- サーバーのケイパビリティ（`tools`・`resources`・`prompts`など）は`server/discover`の結果で返ります。
- 任意の拡張機能は、`extensions`フィールドで`io.modelcontextprotocol/tasks`のような名前を使って宣言します。
- サーバーが対応していないバージョンでリクエストが来た場合は、`UnsupportedProtocolVersionError`（コード`-32022`）と対応バージョンの一覧が返り、クライアントはその中の1つで再試行します。

## 2025-11-25までのセッション型との違い

2025-11-25までのリビジョンはステートフルです。クライアントが`initialize`を送ってバージョンとケイパビリティを合意し、`notifications/initialized`を送ってから通常のやり取りを始めます。サーバーが要求されたバージョンに対応していなければ、自分が対応する別のバージョン（通常は最新）を返し、クライアントがそれを使えなければ切断します。HTTPでは、合意したバージョンを以後のリクエストの`MCP-Protocol-Version`ヘッダーで繰り返します。

| 比べる点 | 2025-11-25 | 2026-07-28 |
|---|---|---|
| ハンドシェイク | `initialize`のあと`notifications/initialized` | なし |
| バージョンの確認 | 接続ごとに1回 | リクエストごとに`_meta`で |
| サーバー情報とケイパビリティ | `initialize`の結果に含まれる | `server/discover`で取得 |
| セッション | HTTPでは`Mcp-Session-Id`ヘッダー | 廃止。状態は明示的なハンドルで持つ |
| 処理中にサーバーが入力を求める方法 | サーバーが独自のリクエストを送る | MRTR |
| 変更通知 | 単独のGETストリーム | `subscriptions/listen` |
| 非対応バージョンの扱い | `initialize`で下位バージョンに合わせる | `UnsupportedProtocolVersionError`（-32022） |

2026-07-28の仕様は、それ以前のリビジョンを「レガシー」、両方に対応する実装を「dual-era」と呼んでいます。HTTPの場合、dual-eraのクライアントはまず新方式のリクエストを送ります。`400`が返り、新方式として認識できるエラーが含まれていなければ、`initialize`に切り替えます。stdioの場合は`server/discover`を送って相手の対応を確かめます。

レガシーの実装は今も多く動いています。Claudeのコネクタ開発ドキュメントは、Claudeが準拠する認可仕様として2025-03-26・2025-06-18・2025-11-25の3つを挙げています。

## サーバーとクライアントが提供するプリミティブ

| プリミティブ | 提供する側 | 主なメソッド | 目的 | 2026-07-28での状態 |
|---|---|---|---|---|
| ツール | サーバー | `tools/list`、`tools/call` | JSON Schemaの入力を持つ操作。モデルが選ぶ | 有効 |
| リソース | サーバー | `resources/list`、`resources/templates/list`、`resources/read` | URIで指すデータ。アプリが選ぶ | 有効 |
| プロンプト | サーバー | `prompts/list`、`prompts/get` | 利用者が選ぶテンプレート。スラッシュコマンドとして出ることが多い | 有効 |
| エリシテーション | クライアント | `elicitation/create`（MRTR経由） | サーバーが利用者に入力を求める | 有効 |
| サンプリング | クライアント | `sampling/createMessage`（MRTR経由） | サーバーがホスト側のモデルに生成を頼む | 非推奨 |
| ルート | クライアント | `roots/list`（MRTR経由） | サーバーに作業対象のフォルダを伝える | 非推奨 |

ツールはモデルが呼び出しを決めますが、仕様は人がいつでも呼び出しを拒否できるべきだとしています。ツールには出力スキーマや`readOnlyHint`などのアノテーションをつけられますが、クライアントは信頼できるサーバーのものでない限り、アノテーションを信用してはいけません。

リソースの変更は、`resources/subscribe`に代わる`subscriptions/listen`で監視します。エリシテーションには2つのモードがあります。フォームモードはクライアントから見える構造化データを集め、URLモードは利用者をWebページに案内します。パスワード、APIキー、トークン、決済情報を扱う場合、仕様はURLモードの使用を義務づけています。

サンプリングとルートは、プロトコルのロギング機能とともに非推奨になりました。移行先として示されているのは、モデルのAPIを直接呼ぶこと、パスをツールの引数として渡すこと、ログをstderrやOpenTelemetryに出すことです。非推奨の機能は、削除まで最低12か月は動き続けます。2025-11-25でコアの実験的機能として入ったタスク（Tasks）は、公式の拡張機能に移りました。

## トランスポート：stdioとStreamable HTTP

| トランスポート | メッセージの運び方 | 主な用途 | 状態 |
|---|---|---|---|
| stdio | クライアントがサーバーを起動し、改行区切りのJSON-RPCを標準入出力でやり取りする | ローカルのツールやファイル | 有効 |
| Streamable HTTP | メッセージごとに1つのエンドポイントへPOSTし、JSONかリクエスト専用のSSEストリームで応答する | リモートサーバー、共有サーバー | 有効 |
| HTTP+SSE | 長時間開いたSSEストリームと別のPOSTエンドポイントの組み合わせ | 2024-11-05向けに作られたサーバー | 非推奨 |

2026-07-28で、Streamable HTTPのルールは次のように厳しくなりました。

- すべてのPOSTに`Mcp-Method`ヘッダーと`MCP-Protocol-Version`ヘッダーがつき、後者は`_meta`の値と一致しなければなりません。
- `tools/call`・`resources/read`・`prompts/get`には`Mcp-Name`ヘッダーもつきます。ゲートウェイはボディを解析せずにルーティングやレート制限ができます。
- ヘッダーとボディが食い違うリクエストには、エラー-32020つきの400を返します。
- サーバーは`Origin`ヘッダーを検証し、不正な値には403を返します。DNSリバインディング対策です。
- GETストリーム、セッション、SSEの再開（resumption）はなくなりました。

旧来のHTTP+SSEは2025-03-26から非推奨で、2026-07-28では新しい実装で採用すべきでないとされています。ただし、古いサーバーのために今も受け付けるクライアントはあります。実務上の選び方は、英語記事の[リモートとローカルのMCPサーバー比較](/blog/remote-vs-local-mcp-servers/)で解説しています。

## MCPの認可（OAuth 2.1）

MCPでの認可は任意です。認可が必要なHTTPサーバーはOAuth 2.1のプロファイルに従い、stdioサーバーは環境から認証情報を読み込みます。

- MCPサーバーはOAuth 2.1のリソースサーバーです。クライアントが認可サーバーを見つけられるよう、Protected Resource Metadata（RFC 9728）を公開しなければなりません。
- 認可サーバーは、RFC 8414かOpenID Connect Discoveryでメタデータを公開します。
- クライアントはPKCEを使い、`resource`パラメーター（RFC 8707）を送らなければなりません。サーバーはトークンが自分宛てかどうかを確認します。
- クライアント登録の優先順位は、事前登録したID、Client ID Metadata Documents（CIMD）、Dynamic Client Registration（DCR）の順です。DCRは2026-07-28で非推奨になり、古い認可サーバー向けに残されています。
- 認可レスポンスに`iss`パラメーター（RFC 9207）が含まれていれば、クライアントはそれを検証しなければなりません。これは2026-07-28で加わりました。
- サーバーは、クライアントから受け取ったトークンを上流のAPIにそのまま渡してはいけません。
- `insufficient_scope`つきの403は、次にどのスコープを求めるべきかをクライアントに伝えます。

企業向けには、IDプロバイダーがMCPサーバーへのアクセスを一元管理できるEnterprise-Managed Authorizationという拡張機能もあります。フロー全体は英語記事の[MCPのOAuth解説](/blog/mcp-oauth-explained/)で順に説明しています。

## 仕様が定めるセキュリティの原則

仕様は、利用者の同意と制御、データのプライバシー、ツールの安全性について原則を定めています。どのデータを共有し、どの操作を実行するかは利用者が承認すべきこと。ホストは同意なしにリソースのデータを外部へ渡さないこと。ツールは任意のコードを実行しうるため、呼び出す前に明示的な同意を得ること、といった内容です。

ただし仕様自身が、これらの原則をプロトコルのレベルでは強制できないと明記しています。実際に守らせるのはホスト、サーバー、そしてそれを設定する人です。導入時の確認項目は[MCPのセキュリティ対策](/jp/blog/mcp-security/)にまとめています。

## MCP仕様のバージョン履歴

公開済みのリビジョンは5つで、いずれも日付で呼ばれます。日付は、そのリビジョンで最後に後方互換性のない変更が入った日を表し、各リビジョンにはDraft・Current・Finalのいずれかの状態がつきます。

| リビジョン | 状態 | 主な変更点 |
|---|---|---|
| 2024-11-05 | Final | 初版。ケイパビリティのネゴシエーション、ツール・リソース・プロンプト・サンプリング・ルート・ロギング、stdioとHTTP+SSE |
| 2025-03-26 | Final | OAuth 2.1ベースの認可、Streamable HTTPがHTTP+SSEに代わる、ツールのアノテーション、音声コンテンツ、補完（completions）、JSON-RPCのバッチ処理 |
| 2025-06-18 | Final | 構造化されたツール出力、エリシテーション、リソースリンク、サーバーをOAuthのリソースサーバーと位置づけ、RFC 8707が必須に、バッチ処理を削除 |
| 2025-11-25 | Final | CIMD、OpenID Connect Discovery、URLモードのエリシテーション、実験的なタスク、アイコン、正式なガバナンスとSDKのティア制 |
| 2026-07-28 | Current | ステートレスなコア、`server/discover`、MRTR、ルーティング用ヘッダー、キャッシュヒント、タスクを拡張機能へ |

### 2025-11-25の主な変更

2025-11-25は、セッションと`initialize`ハンドシェイクを前提にした最後のリビジョンです。

- **認可**：CIMDが推奨の登録方法になり、RFC 8414に加えてOpenID Connect Discoveryが使えるようになりました。`WWW-Authenticate`を使って、追加のスコープを段階的に求められるようになりました。
- **エリシテーション**：機密性の高い入力のためのURLモード、標準的な列挙型、既定値が加わりました。
- **ツールとサンプリング**：ツール名の指針、アイコン、サンプリング中のツール呼び出しが加わりました。
- **タスク**：時間のかかるリクエストを実験的にサポートしました。
- **細かな修正**：JSON Schema 2020-12が既定の方言になり、入力の検証エラーはツールのエラーとして返すことになりました。不正な`Origin`には403を返します。
- **ガバナンス**：正式なガバナンスモデル、ワーキンググループとインタレストグループ、SDKのティア制が整いました。

### 2026-07-28の主な変更

2026-07-28は、コアを自己完結したステートレスなリクエストの集まりとして作り直しました。前述のライフサイクルの変更に加えて、次の変更があります。

- タスクを`io.modelcontextprotocol/tasks`拡張機能に移しました。
- `ttlMs`と`cacheScope`のキャッシュヒントを加え、`tools/list`を毎回同じ順序で返すよう求めました。
- 返された`iss`の検証をクライアントに義務づけ、DCRでの`application_type`を必須にし、クライアントの認証情報を発行者ごとに管理するよう定めました。
- roots、sampling、logging、HTTP+SSE、DCRを非推奨にしました。

公開時点で2026-07-28に対応していたSDKはTypeScript・Python・Go・C#で、Rustはベータ版でした。

## 拡張機能・SDK・ガバナンス

任意の機能は、拡張機能として提供されるようになりました。拡張機能は`io.modelcontextprotocol/tasks`のような識別子を持ち、Experimental・Beta・Stableの段階を経て成熟します。使うかどうかは常にクライアントとサーバーの合意で決まります。公式の拡張機能には、会話の中に操作できる画面を表示するMCP Apps、時間のかかる処理のためのTasks、Skills over MCP、OAuth Client CredentialsとEnterprise-Managed Authorizationの2つの認可拡張があります。

公式SDKはティアで格付けされています。

| ティア | SDK |
|---|---|
| Tier 1 | TypeScript、Python、C#、Go、Rust、Ruby |
| Tier 2 | Java |
| Tier 3 | Swift、PHP、Kotlin |

SDKは新しいリビジョンにそれぞれのペースで対応するので、使いたい機能があれば、まず自分のSDKがどのリビジョンに対応しているかを確認してください。プレビュー中のMCP Registryは、公開サーバーのメタデータを集めた公式の目録で、主にほかのディレクトリへのデータ供給に使われています。

運営面では、MCPは2025年12月9日からLinux Foundation傘下のdirected fund（目的別の基金）であるAgentic AI Foundationのプロジェクトです。発表の際には、Linux FoundationがMCPの技術的な方向性を決めることはないと説明されました。2026-07-28のリリース記事にはリードメンテナーとしてDavid Soria ParraとDen Delimarskyが署名しています。仕様の変更はSEPと呼ばれる提案をプルリクエストとして出し、ワーキンググループが振り分けて審査します。

2026年8月に公開されたロードマップは、優先分野として5つを挙げています。エージェント向けのメッセージングの基本要素、HTTPネイティブなトランスポート、エージェントのアイデンティティとエンタープライズのセキュリティ、プリミティブの改善、SDKの開発者体験です。

## AIクライアントごとの対応の違い

ケイパビリティはクライアントごとに宣言されるため、同じサーバーでもクライアントによって使える機能が変わります。

- **Claude**：コネクタのドキュメントによると、ツール・プロンプト・リソースに対応し、リソースのサブスクリプションとサンプリングには対応していません。カスタムコネクタにはAnthropicのクラウドから接続します。
- **ChatGPT**：SSEとストリーミングHTTPのサーバーをカスタムMCPサーバーとして受け付けます。クライアント登録にはCIMDとDCRのどちらも使えます。

自分の使うクライアントとサーバーがどのリビジョンで話しているかは、実際の接続で確認するのが確実です。

## 仕様を読むときに誤解しやすい点

- **「みんな2026-07-28で動いている」**：SDKやクライアントが新しいリビジョンに移る時期はばらばらです。
- **「ステートレスなら状態を持たない」**：状態はツールがやり取りする明示的なハンドルに移るだけです。サーバーは呼び出しのたびに認可を確認します。
- **「非推奨になったらすぐ使えない」**：非推奨の機能も最低12か月は動きます。
- **「アノテーションがあれば安全」**：アノテーションはヒントであり、サーバーが信頼できない限り当てにできません。
- **「ツールは多いほどモデルに有利」**：ツール定義はどれもコンテキストを消費します。詳しくは英語記事の[MCPのトークン上限](/blog/mcp-token-limits/)をご覧ください。

## MCPサーバーを作り始めるときのチェックリスト

まず使うSDKが対応しているリビジョンを確認し、小さなサーバーを作ってMCP Inspectorで試してから認可を加える、という順番が無理のない進め方です。

- アーキテクチャの概要を読み、対象リビジョンの仕様ページに進みます。
- 選べるならTier 1のSDKを使います。
- ローカルでの検証はstdio、リモートで公開するときはStreamable HTTPを使います。
- 非公開のデータを扱うHTTPサーバーには、必ずOAuthを組み込みます。
- ツール名は英数字・アンダースコア・ハイフン・ドットの1〜128文字にします。2026-07-28ではツール名が`Mcp-Name`ヘッダーにも載ります。
- `tools/list`は毎回同じ順序で返します。クライアントやモデルのプロンプトキャッシュが一覧を再利用しやすくなります。
- 呼び出しをまたぐ状態は、ツールが返すハンドルで持ち、受け取るたびに呼び出し元の権限を確認します。
- 古いクライアントにも対応するか（dual-eraにするか）を最初に決めます。
- 変更履歴と、非推奨機能の一覧を定期的に確認します。

具体的な手順は[MCPサーバーの作り方](/jp/blog/how-to-build-mcp-server/)で紹介しています。

## AwwtomationのMCP実装

サーバーを自作せず、業務ツールをMCPで使いたい場合はホスト型サービスが手軽です。Awwtomation MCPは、320以上の業務ツールのMCPサーバーを1つのURLで提供しています。仕様に照らした対応状況は次のとおりです。

| 項目 | Awwtomationの対応 |
|---|---|
| エンドポイント | 全アカウント共通の`https://app.awwtomation.com/mcp`。Streamable HTTPを使い、旧来のSSEには非対応 |
| リビジョン | 2025-11-25までに対応。2026-07-28は未実装 |
| サインイン | OAuth 2.1とPKCE、Protected Resource Metadata（RFC 9728）、認可サーバーメタデータ（RFC 8414）、DCR。CIMDには非対応なので、AIクライアントはDCRで登録する |
| 認証情報 | 各ツールの認証情報はAES-256-GCMで暗号化して保管し、AIクライアントには渡さない |
| ツール | 製品ごとに厳選セットを読み込み、残りは`<provider>_search_tools`・`<provider>_describe_tool`・`<provider>_raw_operation`で必要なときに使う。`list_connections`でクライアントが届く接続を確認できる |
| 書き込み | Freeは読み取り専用。有料プランでも新しい接続は読み取り専用で始まり、オーナーか管理者がオンにした接続だけ書き込める。承認待ちの仕組みはなく、許可後はモデルが呼んだ時点で実行される |

Awwtomationはエージェントフレームワークでもワークフロービルダーでもなく、処理を定期実行する機能はありません。対応しているAIクライアントは[AIクライアント一覧](/ai-clients/)、料金は[料金プラン](/jp/mcp-pricing/)で確認できます。

## 参考資料

- MCP仕様の最新リビジョン: https://modelcontextprotocol.io/specification/latest
- MCPのバージョニング: https://modelcontextprotocol.io/specification/versioning
- MCP 2026-07-28の変更履歴: https://modelcontextprotocol.io/specification/2026-07-28/changelog
- MCP 2025-11-25の変更履歴: https://modelcontextprotocol.io/specification/2025-11-25/changelog
- MCP 2025-06-18の変更履歴: https://modelcontextprotocol.io/specification/2025-06-18/changelog
- MCP 2025-03-26の変更履歴: https://modelcontextprotocol.io/specification/2025-03-26/changelog
- MCP仕様 2024-11-05: https://modelcontextprotocol.io/specification/2024-11-05
- 2025-11-25のライフサイクル: https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle
- ディスカバリー（server/discover）: https://modelcontextprotocol.io/specification/2026-07-28/server/discover
- 複数往復リクエスト（MRTR）: https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr
- バージョニングと互換性（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning
- トランスポート（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
- Streamable HTTP（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- ツール（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- エリシテーション（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
- 認可（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- クライアント登録（2026-07-28）: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration
- 認可のセキュリティ上の考慮事項: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations
- 機能のライフサイクルと非推奨化: https://modelcontextprotocol.io/community/feature-lifecycle
- MCPアーキテクチャの概要: https://modelcontextprotocol.io/docs/learn/architecture
- MCP公式SDKとティア: https://modelcontextprotocol.io/docs/sdk
- MCPの拡張機能: https://modelcontextprotocol.io/extensions/overview
- MCP Registry: https://modelcontextprotocol.io/registry/about
- MCPブログ、2026-07-28のリリース記事: https://blog.modelcontextprotocol.io/posts/2026-07-28/
- MCPブログ、Enterprise-Managed Authorization: https://blog.modelcontextprotocol.io/posts/enterprise-managed-auth/
- MCPブログ、ロードマップ（2026年8月）: https://blog.modelcontextprotocol.io/posts/mcp-roadmap/
- MCPブログ、Agentic AI Foundationへの参加: https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/
- Anthropic、Model Context Protocolの発表: https://www.anthropic.com/news/model-context-protocol
- Claudeドキュメント、Claude向けMCPサーバーの構築（対応機能と準拠する仕様）: https://claude.com/docs/connectors/building
- OpenAI開発者ドキュメント、カスタムMCPサーバー（トランスポートとクライアント登録）: https://developers.openai.com/api/docs/guides/custom-mcp-server

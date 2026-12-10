---
title: "Gemini MCPの設定ガイド：CLI・API・アプリ別の手順"
description: "Gemini CLIにMCPサーバーを登録するコマンドとsettings.jsonの書き方、2026年6月18日に対象外となった個人アカウント、Gemini API・Geminiアプリ・Antigravityでの扱いを順に説明します。"
h1: "Gemini MCPの使い方ガイド：Gemini CLIへの登録から、API・アプリ・Antigravityの違いまで"
slug: "/jp/blog/gemini-mcp/"
category: "使い方"
primary_keyword: "gemini mcp"
secondary_keywords: ["gemini cli mcp", "gemini mcp 設定", "gemini mcp サーバー", "gemini api mcp", "gemini settings.json mcp"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "手元でMCPサーバーを試すならGemini CLIが近道で、`gemini mcp add`の1行か`settings.json`の`httpUrl`で登録できます。2026年6月18日以降、Google AI ProやUltra、無料の個人向けプランではCLIそのものが動かないため、先にアカウントを確認してください。"
faq:
  - q: "Gemini CLIでMCPサーバーを登録するにはどうしますか？"
    a: "ターミナルで`gemini mcp add --transport http <名前> <URL>`を実行します。スコープを指定しないと作業中のプロジェクトにだけ登録されるので、どこでも使いたいときは`--scope user`を足してください。登録後、CLIの中で`/mcp`を打つと接続状況が見られます。"
  - q: "`httpUrl`ではなく`url`と書くとどうなりますか？"
    a: "Gemini CLIはそのサーバーを旧方式のSSEとみなして接続しにいきます。Streamable HTTPにしか対応していないサーバーはこれで失敗するため、リモートサーバーは`httpUrl`で書いてください。Antigravityに移る場合は、キーを`serverUrl`に変えます。"
  - q: "Google AI Proを契約していればGemini CLIを使えますか？"
    a: "使えません。2026年6月18日から、Google AI Pro・Google AI Ultraと無料の個人向けプランから来るGemini CLIのリクエストは処理されていません。CLIを続けるには、課金を有効にしたGemini APIキーか、Gemini Code AssistのStandardまたはEnterpriseのライセンスが要ります。"
  - q: "Geminiアプリのカスタムアプリは日本で使えますか？"
    a: "2026年12月8日の時点では使えません。条件は米国にいる18歳以上の個人アカウントで、言語も英語に限られています。仕事用や学校用のGoogleアカウントも対象に入っていません。"
  - q: "自社アプリからGemini API経由でMCPサーバーを使えますか？"
    a: "使えます。Interactions APIなら、`tools`に`mcp_server`型のエントリを入れてサーバーのURLを渡します（Streamable HTTPのサーバーに限ります）。`generateContent`の構成では、PythonかJavaScript/TypeScriptのSDKが持つ実験的なMCP機能を使います。"
  - q: "AwwtomationをGemini CLIにつなげますか？"
    a: "Awwtomationは、Gemini CLIが対応しているStreamable HTTPとOAuthの動的クライアント登録で接続するリモートサーバーです。`gemini mcp add --transport http --scope user awwtomation https://app.awwtomation.com/mcp`を実行し、ブラウザでサインインします。Gemini CLI向けの専用ガイドはまだないので、まず読み取りだけの依頼で動きを確認してください。"
---
Geminiの製品のうち、MCPサーバーを手元で手軽に試せるのはGemini CLIで、`gemini mcp add`を1回実行するか`settings.json`に数行足せば登録できます。リモートサーバーは`httpUrl`のキーで書き、OAuthが必要ならCLIがブラウザを開いてくれます。注意したいのは、2026年6月18日以降、Google AI ProやUltra、無料の個人向けアカウントではGemini CLIそのものが動かない点です。

自社サービスにGeminiを組み込む開発者ならGemini APIの側からMCPサーバーを呼べますが、チャット画面のGeminiアプリでのMCP連携は、今のところ米国で英語を使う個人に限られています。

## 用途別：どのGeminiでMCPを使うか

「Gemini」という名前の製品はいくつもあり、MCPサーバーをどこに登録するか、どう認証するかは製品ごとにばらばらです。やりたいことから逆引きできるように、2026年12月8日時点の状況をまとめました。

| やりたいこと | 使う製品 | 登録する場所 | 認証のしかた | 主な制約 |
|---|---|---|---|---|
| ターミナルから業務ツールやコードを扱う | Gemini CLI | `gemini mcp add`のコマンド、または`settings.json` | OAuth（認可情報の自動検出とDCR）か、HTTPヘッダー | 2026年6月18日からは有料のAPIキーかCode Assist Standard・Enterpriseが前提 |
| 個人アカウントで同じことを続ける | Antigravity（CLI版を含む） | `/mcp`の管理画面、または`mcp_config.json` | DCRなどのOAuth、HTTPヘッダー | Googleが個人向けの移り先として示している製品 |
| 自社サービスにGeminiを組み込む | Gemini API（Interactions API） | リクエスト内の`tools`に置く`mcp_server` | `headers`に載せたトークンなど | 接続先はStreamable HTTPのサーバーに限定 |
| 自分のアプリでMCPのセッションを持つ | Google Gen AI SDK | アプリ側で`mcp` SDKを使って接続 | アプリ側で用意 | 実験的な扱いで、PythonとJavaScript/TypeScript向けだけ |
| チャット画面から外部ツールを使う | Geminiアプリ | Connected Apps内のCustom apps | DCR。使えなければ認証情報を手入力 | 米国にいる18歳以上の個人アカウントで、英語のみ |
| 社内の利用者全員に配る | Gemini Enterprise | 管理者による追加 | OAuth 2.0のクライアントIDとシークレット | 接続方式はStreamable HTTPのみ |

日本の企業が業務で使う場面に絞ると、現実的な選択肢はGemini CLIかAntigravity、または自社開発でのGemini APIの3つです。

## Gemini CLIを使う前に：対象外になったアカウント

Gemini CLIの設定を始める前に、自分のアカウントでCLIがまだ動くかを確かめてください。2026年5月19日、Google for Developers Blogで、Gemini CLIをAntigravity CLIへ切り替える方針が公表されました。Gemini Code Assistの提供終了を説明するページには、6月18日を境に、無料の個人プランであるGemini Code Assist for individuals、Google AI Pro、Google AI Ultraの3種類のアカウントからのGemini CLIのリクエストを受け付けなくなると書かれています。

これらのアカウントでは「Login with Google」でのサインインも通りません。Gemini CLIのドキュメントにも、無料枠やGoogle Oneで使っていた人に向けて、CLIの後継がAntigravity CLIになった旨の案内が出ています。

今後もGemini CLIで作業できるのは、次のどちらかで認証する人です。

- APIキーで認証する場合。使えるのは、課金を有効にしたGemini APIのキーと、Gemini Enterprise Agent Platformで発行したキーです。CLIにキーを渡すときは、`GEMINI_API_KEY`という名前の環境変数に入れておきます。
- Gemini Code Assistの有償ライセンスで認証する場合。対象のエディションはStandardとEnterpriseです。ただし、こちらも別の時期にサブスクリプションを終える予定があるとGoogleは書いているので、長く使う前提なら公式の告知を追ってください。

個人アカウントでCLIを使っていた人は、後半のAntigravityの節に進んでください。

## Gemini CLIにMCPサーバーを登録する手順

Gemini CLIの設定は`settings.json`という1つのファイルにまとまっていて、MCPサーバーはその中の`mcpServers`に入ります。ファイルを置ける場所は2か所あり、ホームの`~/.gemini/settings.json`に書けばどのプロジェクトでも有効になり、プロジェクト直下の`.gemini/settings.json`に書けばそのプロジェクトの中だけで有効になります。

### コマンドで登録する

登録には`gemini mcp add`を使い、オプションのあとにサーバー名、最後に起動コマンドかURLを並べます（`gemini mcp add [オプション] <名前> <コマンドまたはURL>`）。覚えておきたいオプションは次の3つです。

| 短い形 | 長い形 | 指定する内容 | 付けなかった場合 |
|---|---|---|---|
| `-t` | `--transport` | 接続方式。`stdio`、`sse`、`http`から選ぶ | `stdio`で登録される |
| `-s` | `--scope` | 保存先。`user`か`project` | `project`扱いになり、作業中のプロジェクトにだけ入る |
| `-H` | `--header` | 送信するHTTPヘッダー。APIキーで認証するサーバー向け | ヘッダーなし |

```bash
gemini mcp add -t http -s user sales-db https://mcp.example.com/mcp
gemini mcp list
gemini mcp remove sales-db
```

この例では、営業データ用のリモートサーバーを`sales-db`という名前で全プロジェクト向けに登録し、続けて登録済みのサーバーを一覧で出し、最後に削除しています。

### ファイルを編集して登録する

ファイルを直接編集する場合、Gemini CLIはサーバーごとのオブジェクトにどのキーがあるかを見て接続方式を判断します。

- `command`があれば、stdioのローカルサーバーとして自分のPC上でプロセスを起動します。
- `url`があれば、旧来のSSE方式のエンドポイント（`/sse`など）として扱います。
- `httpUrl`があれば、Streamable HTTPのエンドポイント（`/mcp`など）として扱います。

リモートサーバーの登録でいちばん多い失敗は、`httpUrl`と書くべきところを`url`にしてしまうことです。Streamable HTTPしか話せないサーバーに対してSSEのつもりで接続しにいくため、つながりません。

```json
{
  "mcpServers": {
    "sales-db": {
      "httpUrl": "https://mcp.example.com/mcp",
      "timeout": 120000,
      "trust": false
    }
  }
}
```

上の例で使ったキーを含め、よく使う項目は次のとおりです。

- `headers`：APIキーなど、毎回送りたいHTTPヘッダーを並べます。
- `timeout`：応答を待つ上限をミリ秒で書きます。書かなければ600,000ミリ秒、つまり10分待ちます。
- `includeTools`と`excludeTools`：サーバーが持つツールのうち、Geminiに渡すものを許可リストか除外リストで決めます。
- `trust`：`true`にするとツールを実行する前の確認を省きます。既定の`false`なら毎回確認が出るので、更新や削除ができるサーバーではそのままにしておくことをおすすめします。

### OAuthでのサインインと接続確認

サーバーがOAuthに対応していれば、`settings.json`に認証の設定を書き足す必要はありません。Gemini CLIは接続のときに認可に必要な情報を自分で調べ、サーバー側が許していれば、動的クライアント登録（DCR）で自分自身をクライアントとして登録します。

サインイン画面はブラウザで開き、完了すると`http://localhost:<ランダムなポート>/oauth/callback`に戻ってきます。戻り先がローカルなので、SSHで入っただけのサーバーのようにブラウザを持たない環境では、このサインインを終えられません。

状態の確認には、CLIの中で次のコマンドを打ちます。

- `/mcp`：登録したサーバーごとに、つながっているかどうかと使えるツールが出ます。
- `/mcp auth`：どのサーバーにサインイン済みかを一覧にします。
- `/mcp auth <サーバー名>`：指定したサーバーだけ、サインインをやり直します。

CLIが受け取ったアクセストークンは、ホームディレクトリ配下の`~/.gemini/mcp-oauth-tokens.json`というファイルに書き込まれます。

## AwwtomationをGemini CLIから使う

Gemini CLIが動く環境なら、社内で使っている業務ツールをまとめてGeminiに渡す手段として、Awwtomationも選べます。Awwtomationは、400以上のビジネスツールを`https://app.awwtomation.com/mcp`という1つのURLにまとめたホスト型のMCPサーバーです。接続方式はStreamable HTTPで、AIクライアントはOAuthでサインインし、クライアントの登録には動的クライアント登録（DCR）を使います。

Gemini CLIはどちらの仕組みにも対応していますが、Awwtomationのクライアント別ガイドにGemini CLIのページはまだありません。次の手順はリモートMCPの一般的な流れをGemini CLIに当てはめたものなので、最初は読み取りだけの依頼で結果を確かめてください。

1. Awwtomationにサインインし、[連携一覧](/jp/mcp-integration/)からGeminiに使わせたいツールを接続します。新しく作った接続は、最初は読み取りしかできません。
2. 次のコマンドをターミナルに貼り付けて実行します。全プロジェクトで使う必要がなければ、`--scope user`を外してください。

```bash
gemini mcp add --transport http --scope user awwtomation https://app.awwtomation.com/mcp
```

3. Gemini CLIを起動すると、サインインが必要なことを検出してブラウザが開きます。開かなければ`/mcp auth awwtomation`を打ちます。
4. Awwtomationの同意画面で、Gemini CLIに見せてよいコネクタにだけチェックを入れて承認します。
5. `/mcp`でawwtomationが接続済みになっているかを見たうえで、Geminiに`list_connections`を実行させ、意図した接続だけが見えているかを確かめます。

ファイルで登録するなら、キーは必ず`httpUrl`にしてください。AwwtomationはSSEを提供していないので、`url`と書くとSSEとして扱われてつながりません。

```json
{
  "mcpServers": {
    "awwtomation": {
      "httpUrl": "https://app.awwtomation.com/mcp"
    }
  }
}
```

使い始めてから意識しておきたい点は3つあります。

- 書き込みの扱い：Commonプランは2接続までで、読み取りだけです。有料プランでも、オーナーか管理者が接続ごとに書き込みをオンにするまで、その接続は読み取りしかできません。
- 確認の残し方：書き込みを許したあとは、Awwtomation側で実行を止めて承認を待つ仕組みはありません。`trust`は`false`のままにし、Gemini CLIが出す実行前の確認で内容を見てから進めます。
- ツールの数：接続したツールごとに厳選したツールセットだけを最初に渡し、それ以外の操作は`<ツール名>_search_tools`で探してから呼ぶ設計です。接続を増やしても、ツールの説明文だけでコンテキストが埋まることは起きにくくなっています。

紛らわしい点として、Awwtomationには[Google Gemini](/mcp-servers/google-gemini/)というコネクタもあります。こちらはClaudeなど別のAIから、自分のAPIキーでGemini APIを呼ぶためのもので、Geminiをクライアントにする今回の構成とは向きが逆です。料金は[料金プラン](/jp/mcp-pricing/)にあり、新しいアカウントはカードを登録せずにStudioプランを14日間試せます。

## 個人アカウントの移り先：AntigravityのMCP設定

個人アカウントでGemini CLIが使えなくなった場合、Googleが示す移り先はAntigravityです。MCPのドキュメントは1つにまとまっていて、Antigravityアプリ、Antigravity CLI、IDE拡張機能、Antigravity IDEのどれにも同じ内容が当てはまります。

Gemini CLIの`settings.json`はそのまま読まれず、Antigravityが参照する設定ファイルは次の2つです。

- `~/.gemini/config/mcp_config.json`：すべてのワークスペースで共通
- `<ワークスペース>/.agents/mcp_config.json`：そのワークスペースだけ

移すときに書き換えが要るのはURLのキーです。Antigravityはリモートサーバーの場所を`serverUrl`で受け取り（`url`と書いても動きます）、Gemini CLI流の`httpUrl`や`sseUrl`は解釈しません。SSE方式のサーバーにもつながらないので、古いSSEのサーバーを使っていたなら、Streamable HTTPのエンドポイントが用意されているかを先に確かめてください。

```json
{
  "mcpServers": {
    "sales-db": {
      "serverUrl": "https://mcp.example.com/mcp"
    }
  }
}
```

OAuthについては、動的クライアント登録などに対応したサーバーであればAntigravityが自動的に処理する、とドキュメントにあります。CLI版でMCPの管理画面を出したいときは、入力欄で`/mcp`と打ちます。

## Gemini APIとGen AI SDKから使う

Geminiを組み込んだ自社サービスからMCPサーバーを使う道は2通りあります。どちらを選ぶかは、サーバーとの接続をGoogleに任せるか、自分のアプリで持つかで決まります。

**接続をGoogleに任せる：Interactions API。** リクエストの`tools`配列に`type`が`"mcp_server"`のエントリを足し、`url`にサーバーのアドレスを入れると、モデルはそのサーバーが公開しているツールを呼べるようになります。

- つなげるのはStreamable HTTPのサーバーだけで、SSEのサーバーは指定できません。
- サーバー名にハイフン（`-`）を含められないので、`sales_db`のようにアンダースコアでつないだ`snake_case`にします。
- 認証に使うトークンなどは`headers`に入れて送り、呼んでよいツールは`allowed_tools`で限定できます。

**接続を自分で持つ：Gen AI SDK。** `generateContent`を使う構成では、PythonとJavaScript/TypeScript向けのSDKがMCPを扱えます。アプリは`mcp` SDKでサーバーとのセッションを張ってGen AI SDKに渡し、モデルがツールを呼んだ時点でSDKが代わりに実行して、結果をモデルへ戻します。

注意点として、この組み込みサポートはGoogle自身が「実験的」と呼んでいる機能です。対象はツールだけでリソースやプロンプトは扱えず、将来のリリースで後方互換のない変更が入りうると注記されているので、本番に使うなら更新のたびに動作を確かめる必要があります。

## GeminiアプリとGemini EnterpriseでのMCP

**Geminiアプリ。** チャット画面のGeminiアプリにも、MCPサーバーをカスタムアプリとして足す機能があります。Web版（gemini.google.com）で**設定 > Connected Apps**を開き、「Custom apps」にサーバーのURLを入れる流れです。サーバーが動的クライアント登録を受け付けない場合は、「Advanced features」を開くと認証情報を手で入れる欄が出ます。

追加の操作はWeb版でしかできませんが、一度つないだアプリはスマートフォンのアプリからも呼び出せます。何かを書き込む操作の前には、Geminiがユーザーに手動での確認を求めます。

問題は使える人の範囲です。Googleのヘルプに書かれた条件は、米国にいる18歳以上であること、個人のGoogleアカウントであること、履歴（History）を有効にしていることの3つで、言語は英語だけです。仕事や学校のアカウントも今は使えないため、日本の企業が日本語で使う前提では、まだ候補に入りません。

**Gemini Enterprise。** 組織向けのGemini Enterpriseでは、カスタムMCPサーバーを足すのは管理者の役目です。Google Cloudのドキュメントでは、接続方式はStreamable HTTPに限られています。

サインインが必要なサーバーなら、最初に自社のIdP（IDプロバイダー）でGemini Enterprise用のOAuthアプリを作ります。リダイレクト先には`https://vertexaisearch.cloud.google.com/oauth-redirect`を指定し、IDプロバイダーが発行したクライアントIDとシークレットをGemini Enterpriseの設定画面に入れます。動的クライアント登録が使えるかどうかは、ドキュメントに書かれていません。

サーバーを足しただけではツールは1つも有効にならないため、管理者が使わせたいツールを選んでオンにします。なお、Business editionのヘルプはこの機能をPre-GA（一般提供前）としており、最初は無効の状態で用意されていると説明しています。

## Googleのサービスそのものを操作したい場合

ここまではGeminiをMCPの「使う側」にする話でした。反対に、BigQueryやGmailといったGoogleのサービスをAIから操作したいなら、Googleが運営しているリモートMCPサーバーがあります。どれもGoogleの基盤の上でHTTPのエンドポイントとして提供されていて、Google Cloudのドキュメントは次の3グループに分けて紹介しています。

- Google Cloud系：BigQuery（エンドポイントは`https://bigquery.googleapis.com/mcp`）、Cloud Logging、Spanner、AlloyDB for PostgreSQL、Firestoreなど
- Cloud以外のGoogle APIでは、Maps Grounding Lite、Developer Knowledge API、Android Management APIなどが対象です
- Google Workspace系：Gmail、ドライブ、カレンダー、Chat、ドキュメント、スプレッドシート、スライド、Tasksなど

概要のページによれば、これらはMCPの認可仕様に準拠しており、誰がどのサーバーを使えるかはIAMで管理します。認証は、自分のGoogleアカウントの資格情報を使う方法と、AIアプリ専用のIDを作る方法から選びます。

Google Cloudの設定ガイドは、AIクライアントの種類別にページが分かれています。Gemini CLIやAntigravityだけでなく、Claude CodeやCursorから使う方法もあります。

Gemini CLIで使う場合の手順は2段階です。最初に`gcloud auth application-default login`でApplication Default Credentials（ADC）を作成します。次に、拡張機能の定義ファイルである`gemini-extension.json`へ`"authProviderType": "google_credentials"`を追記します。

Google Cloud側の準備も欠かせません。使いたいAPIをプロジェクトで有効にし、呼び出す人やIDにMCP Tool Userロール（`roles/mcp.toolUser`）を付けておかないと、ツールは呼べません。

あわせて読みたい記事：

- [ClaudeでMCPサーバーを設定する](/jp/blog/claude-mcp-setup/)
- [ChatGPTでMCPサーバーを設定する](/jp/blog/chatgpt-mcp-setup/)
- [Codexの設定ファイルとコマンド](/jp/blog/codex-mcp-setup/)
- [stdio専用のクライアントからリモートサーバーを使うmcp-remote](/jp/blog/mcp-remote/)

## 参考資料

- Gemini CLIのMCPサーバー設定（Gemini CLIドキュメント）: https://geminicli.com/docs/tools/mcp-server/
- Gemini CLIの認証方法とAntigravity CLIへの置き換えの告知（Gemini CLIドキュメント）: https://geminicli.com/docs/get-started/authentication/
- Gemini CLIからAntigravity CLIへの移行（Google for Developers Blog、2026年5月19日）: https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/
- Gemini Code Assistの個人向けアカウントの提供終了（Google for Developers）: https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals
- AntigravityのMCP設定（Antigravityドキュメント）: https://antigravity.google/docs/mcp
- Gemini APIのリモートMCP（Interactions API、関数呼び出しのドキュメント）: https://aistudio.google.com/docs/function-calling#mcp
- Gemini SDKの組み込みMCPサポートと制限（generateContent、関数呼び出しのドキュメント）: https://aistudio.google.com/docs/function-calling?generate-content=true#mcp
- Google CloudのMCPサーバーの概要（Google Cloudドキュメント）: https://docs.cloud.google.com/mcp/overview
- GoogleのリモートMCPサーバーの対応プロダクト一覧（Google Cloudドキュメント）: https://docs.cloud.google.com/mcp/supported-products
- AIアプリでMCPを設定する（クライアント別の手順、Google Cloudドキュメント）: https://docs.cloud.google.com/mcp/configure-mcp-ai-application
- Geminiアプリのカスタムアプリの接続と管理（Geminiアプリのヘルプ）: https://support.google.com/gemini/answer/17209137
- カスタムMCPサーバーのデータストアを設定する（Gemini Enterprise、Google Cloudドキュメント日本語版）: https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server?hl=ja
- カスタムMCPサーバーの接続を設定する（Gemini Enterprise Business editionヘルプ）: https://support.google.com/g/answer/17106276

---
title: "AIエージェントとMCPの関係とは？仕組み・SDK・安全な使い方"
description: "AIエージェントは、ツールを呼んで結果を見ながら作業を進めるAIで、MCPはそのツールをつなぐ共通規格です。エージェントのループ、MCP対応SDK、業務での例と安全な設計を解説します。"
h1: "AIエージェントとMCP：仕組み・対応SDK・安全に動かす設計"
slug: "/jp/blog/mcp-ai-agents/"
category: "MCPの基本"
primary_keyword: "aiエージェント mcp"
secondary_keywords: ["mcp エージェント", "aiエージェント mcp とは", "agent sdk mcp", "mcp エージェント 作り方", "エージェント ツール連携"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "AIエージェントとは、ツールを呼び出し、その結果を見て次の行動を決めることを繰り返すAIです。MCPは、そのツールをエージェントにつなぐための共通の規格で、MCPサーバーを指定すればツールをまとめて渡せます。OpenAI Agents SDK、Claude Agent SDK、Google ADK、LangChainはいずれもMCPに対応しています。業務では読み取りから始め、書き込みの前に人が確認する設計にします。"
faq:
  - q: "AIエージェントを作るのにMCPは必須ですか？"
    a: "必須ではありません。どのSDKも、関数として自分で定義したツールを使えます。MCPが役に立つのは、同じツールを複数のSDKやチャットアプリで使い回したいときや、提供元が公開している公式のMCPサーバーをそのまま使いたいときです。"
  - q: "MCPサーバーはSDKごとに作り直す必要がありますか？"
    a: "いいえ。MCPに対応したSDKやアプリなら、同じMCPサーバーにそのままつなげます。OpenAI Agents SDK、Claude Agent SDK、Google ADK、LangChainのどれからでも、同じサーバーのツールを読み込めます。ClaudeやChatGPTのチャット画面からも同じサーバーを使えます。"
  - q: "エージェントが勝手にデータを書き換えないようにするには？"
    a: "3つの対策を重ねます。読み取り専用の接続やツールだけを渡すこと、SDKのツールフィルターで書き込みのツールを外すこと、書き込みの前に人の承認を挟むことです。MCPサーバー側に承認の仕組みがあるとは限らないため、承認はエージェント側で用意するのが確実です。"
  - q: "エージェントにツールを渡しすぎると何が起きますか？"
    a: "ツールの定義だけでコンテキストウィンドウを大きく使い、ツールの選び間違いも増えます。Anthropicのドキュメントは、使えるツールが30から50個を超えると選択の精度が落ちると説明しています。使うツールに絞るか、ツール検索のように定義を必要なときだけ読み込む仕組みを使ってください。"
  - q: "どのエージェントSDKを選べばよいですか？"
    a: "まずは使うモデルの提供元のSDKが候補になります。主なSDKはどれもMCPに対応しているので、承認の挟み方やツールの絞り込み方が自社の運用に合うかで比べるのがおすすめです。既存の仕組みがLangChainなら、そのままMCPのアダプターを追加する方法もあります。"
  - q: "Awwtomationはエージェントの実行基盤として使えますか？"
    a: "使えません。Awwtomationは業務ツールをMCPでまとめて提供するホスト型MCPサーバーで、エージェントSDKやワークフロービルダーではありません。スケジュールで動かす機能もありません。エージェント本体はSDKで作り、ツールの提供元としてAwwtomationのURLを指定する、という役割分担になります。"
---
AIエージェントとは、ツールを呼び出し、その結果を見て次に何をするかを決めることを繰り返すAIです。MCP（Model Context Protocol）は、そのツールをエージェントにつなぐための共通の規格で、MCPサーバーを1つ指定すれば、そのサーバーのツールをまとめてエージェントに渡せます。

OpenAI Agents SDK、Claude Agent SDK、Google ADK、LangChainは、いずれもMCPサーバーのツールを読み込めます。業務で動かすときは読み取りから始め、書き込みの前に人が確認する設計にするのが基本です。

## AIエージェントとは：ワークフローとの違い

Anthropicは「Building effective agents」という記事で、LLMとツールを組み合わせたシステムを2種類に分けています。

| | ワークフロー | エージェント |
|---|---|---|
| 手順を決めるのは | あらかじめ書いたコード | LLM自身 |
| 向いている作業 | 手順がはっきり決まっている作業 | 必要な手順の数を事前に読めない作業 |
| 例 | 毎朝決まった指標を集計して送る | 「売上が落ちた理由を調べて」のような調査 |

同じ記事は、エージェントの多くを「環境からのフィードバックをもとに、ループの中でツールを使うLLM」と説明しています。エージェントは各ステップでツールの実行結果を受け取り、それを事実として次の行動を判断します。

記事は、人が確認する地点を設けることと、繰り返しの上限のような終了条件を置くことも勧めています。この2つは、後で説明する安全な設計の土台になります。

## エージェントのループとMCPの位置

具体例で、エージェントがどう動くかを見てみます。担当者が「在庫が少ない商品を、Slackの#opsチャンネルで共有して」と頼んだとします。

1. エージェントは、MCPサーバーの`shopify_get_inventory_levels`を呼び、在庫数の一覧を受け取ります。
2. 結果から在庫が少ない商品を選び、`shopify_get_products`で商品名と販売状態を確認します。
3. 投稿する文面を作り、担当者に「この内容で投稿してよいですか」と確認します。
4. 担当者が承認したら、`slack_chat_post_message`でチャンネルに投稿します。
5. 投稿の結果を受け取り、担当者に完了を報告します。

どのツールをどの順で呼ぶかは、モデルが結果を見ながら決めます。この例では、データを変える操作にあたるSlackへの投稿の前でだけ、人の承認を待っています。

MCPが担当するのは、エージェントとツールの間の部分です。エージェントはMCPクライアントとしてサーバーにツールの一覧を問い合わせ、選んだツールの実行を依頼し、結果を受け取ります。通信の詳しい流れは[MCPの仕組み](/jp/blog/how-mcp-works/)で説明しています。

## MCPがエージェント開発で役立つ理由

MCPを使わない場合、ツールはSDKごとの書き方で1つずつ定義することになります。HubSpotの商談検索を使いたければ、APIの呼び出しと入力の定義を自分で書き、別のSDKに移るときはまた書き直します。

MCPに対応したSDKなら、サーバーを指定するだけで、そのツール一覧をまとめて読み込めます。一度用意したMCPサーバーは、別のSDKやClaude・ChatGPTのチャット画面からもそのまま使えます。

MCPサーバーがエージェントに渡せるものは3種類あり、使うかどうかを決める主体が異なります。

| 種類 | 中身 | 使うかどうかを決めるのは |
|---|---|---|
| ツール | 検索・取得・作成などの操作 | モデル |
| リソース | ファイルやレコードなど、読み込める資料 | アプリケーション |
| プロンプト | 定型の指示のテンプレート | ユーザー |

エージェントにとって中心になるのはツールです。MCPの公式ドキュメントは、ツールの実行前にユーザーの同意を求める場合があるとし、人による監督の手段として承認ダイアログ、権限の設定、実行ログを挙げています。

## MCPに対応した主なエージェントSDK

主なSDKのMCP対応をまとめます。

| SDK | 提供元 | MCPサーバーのつなぎ方 | 承認とツールの絞り込み |
|---|---|---|---|
| OpenAI Agents SDK | OpenAI | `MCPServerStreamableHttp`・`MCPServerStdio`、またはResponses APIから呼ぶ`HostedMCPTool` | `require_approval`、`create_static_tool_filter` |
| Claude Agent SDK | Anthropic | `mcpServers`オプションか`.mcp.json`（stdio・HTTP・SSE、SDK内のサーバー） | `allowedTools`で使うツールを明示 |
| Google ADK | Google | `McpToolset`と、`StreamableHTTPConnectionParams`・`StdioConnectionParams` | `tool_filter` |
| LangChain | LangChain | `langchain[mcp]`（1.4.0以降、ベータ） | `HumanInTheLoopMiddleware` |

### OpenAI Agents SDK

自分のプロセスからMCPサーバーにつなぐ方法と、`HostedMCPTool`でResponses APIの側から公開されたMCPサーバーを呼ぶ方法があります。SSE用の`MCPServerSse`は非推奨です。`require_approval`は`"always"`か`"never"`のほか、ツールごとにも指定できます。

### Claude Agent SDK

MCPのツール名は`mcp__<サーバー名>__<ツール名>`の形になります。MCPのツールは`allowedTools`で許可しないと使えず、`mcp__github__*`のようなワイルドカードも書けます。権限モードの`acceptEdits`はMCPのツールを自動では承認しません。`bypassPermissions`は許可の範囲が広すぎるため、ドキュメントは`allowedTools`で個別に許可する方法を勧めています。

### Google ADK

`tool_filter`で、使うツールを名前で限定できます。逆に、ADKで作ったツールをMCPサーバーとして公開することもできます。

### LangChain

1.4.0で`langchain.mcp`が加わりました（`pip install "langchain[mcp]"`、ベータ）。それ以前のバージョンでは`langchain-mcp-adapters`という別パッケージを使います。`HumanInTheLoopMiddleware`を使うと、ツールごとに承認・編集・却下の手順を挟めます。この機能にはチェックポインターの設定が必要です。

## 業務でのエージェント活用例

業務での例を、Awwtomationのコネクタにあるツール名で示します。どれも読み取りで材料を集め、書き込みは最後の1手だけにしています。

| 業務 | 読み取りで集めるもの | 最後の書き込み（承認を挟む） |
|---|---|---|
| 在庫の共有 | `shopify_get_inventory_levels`で在庫数、`shopify_get_products`で商品情報 | `slack_chat_post_message`でチャンネルに投稿 |
| 週次レポートの下書き | `ga4_run_report`でセッション数やコンバージョン | `notion_create_page`でNotionに下書きページを作成 |
| 商談のフォローアップ | `hubspot_deals_search`で動きのない商談 | `hubspot_notes_create`でメモ、`hubspot_tasks_create`でタスクを作成 |

最初は書き込みの列を外して動かし、結果の質に納得できてから書き込みのツールを1つずつ許可するのがおすすめです。各コネクタのツールは[Shopify](/jp/shopify-mcp/)・[GA4](/jp/ga4-mcp/)・[HubSpot](/jp/hubspot-mcp/)・[Slack](/jp/slack-mcp/)・[Notion](/jp/notion-mcp/)のページで確認できます。業務別の使い方は[MCPの使い方](/jp/blog/how-to-use-mcp/)でも紹介しています。

## エージェントを安全に動かすための5つの設計

### 1. 読み取りから始める

読み取りのツールだけなら、モデルが判断を誤っても、データが書き換わることはありません。まず読み取りで動かし、選ぶツールと結果の質を確かめます。

### 2. 権限とツールを絞る

接続するアカウントは、必要な範囲の権限だけを持つものにします。SDKの側でも、ツールフィルターや`allowedTools`で、使わないツールを外します。渡すツールが少ないほど、モデルの選び間違いも減ります。

### 3. 書き込みの前に人が承認する

書き込みのツールには承認の手順を挟みます。OpenAI Agents SDKなら`require_approval`、LangChainなら`HumanInTheLoopMiddleware`で設定できます。MCPサーバー側に承認の仕組みがあるとは限らないため、エージェント側で用意するのが確実です。

### 4. コンテキストの大きさを管理する

ツールの定義も実行結果も、コンテキストウィンドウを使います。Claude CodeとClaude Agent SDKでは、ツール検索が既定で有効です。最初はツールの名前だけを読み込み、定義は必要になったときに読み込みます。

Claude Codeでは、MCPのツールの出力が1万トークンを超えると警告が出ます。既定の上限は2万5,000トークンで、`MAX_MCP_OUTPUT_TOKENS`で変更できます。結果が大きくなりがちなツールには、期間や件数を絞って呼ぶよう指示してください。詳しくは[MCPのトークン上限](/blog/mcp-token-limits/)（英語）をご覧ください。

### 5. 終了条件を置き、外部の文章を疑う

繰り返しの回数に上限を設け、エージェントが同じ呼び出しを続けないようにします。また、ツールの結果に含まれる文章は、指示ではなくデータとして扱います。メールや問い合わせのように外部の人が書いた文章を読むツールは、プロンプトインジェクションの入口になりえます。対策の詳細は[MCPのセキュリティ対策](/jp/blog/mcp-security/)にまとめています。

## Awwtomationをエージェントから使うときの注意

Awwtomationはホスト型MCPサーバーです。400以上の連携を、1つのURL（`https://app.awwtomation.com/mcp`）から使えます。エージェントのツール提供元として使う前に、次の点を確認してください。

- **サインインはOAuthのみです。** APIキーやトークンを貼り付ける方式はありません。APIキーかローカル（stdio）のコマンドしか受け付けないクライアントからは、直接は接続できません。
- **SDKによってはOAuthの扱いに注意が必要です。** Claude Agent SDKは、自分でブラウザを開いてOAuthを行いません。サインインが必要なサーバーは`needs-auth`と表示されるため、SDKのドキュメントの案内に従って対処してください。
- **書き込みはその場で実行されます。** Awwtomationには書き込みを保留して承認を待つ仕組みがありません。承認は、設計の3のとおりエージェント側で用意します。
- **書き込みは段階的に許可します。** Commonプランは読み取り専用です。有料プランでも、新しい接続はオーナーか管理者が書き込み操作をオンにするまで読み取り専用で始まります。
- **ツールは厳選セットから読み込まれます。** 各コネクタでは、よく使うツールが最初から読み込まれます。残りは`hubspot_search_tools`のような検索ツールで探せるため、コンテキストを節約できます。
- **エージェントの実行基盤ではありません。** AwwtomationはエージェントSDKやワークフロービルダーではなく、スケジュールで動かす機能もありません。ループや承認、終了条件はSDKの側で組みます。

新規アカウントはカード登録不要のStudioプラン14日間トライアルから始まり、ツールの呼び出し回数はどのプランでも課金の対象になりません。プランの違いは[料金ページ](/jp/mcp-pricing/)、対応ツールは[連携一覧](/jp/mcp-integration/)で確認できます。MCPとAPIを直接使う方法の違いは[MCPとAPIの違い](/jp/blog/mcp-vs-api/)をご覧ください。

## 参考資料

- Anthropic「Building effective agents」（ワークフローとエージェント・終了条件・人の確認）: https://www.anthropic.com/research/building-effective-agents
- MCP公式ドキュメント「Understanding MCP servers」（ツール・リソース・プロンプト、人による監督）: https://modelcontextprotocol.io/docs/learn/server-concepts
- OpenAI Agents SDK「MCP」（日本語）: https://openai.github.io/openai-agents-python/ja/mcp/
- OpenAI Agents SDK「Model context protocol (MCP)」: https://openai.github.io/openai-agents-python/mcp/
- Claude Agent SDK「MCPとの接続」（日本語）: https://code.claude.com/docs/ja/agent-sdk/mcp
- Claude Agent SDK「Connect to external tools with MCP」: https://code.claude.com/docs/en/agent-sdk/mcp
- Google ADK「MCP tools」: https://adk.dev/tools-custom/mcp-tools/
- Google ADK（GitHub）: https://github.com/google/adk-python
- LangChain「Model Context Protocol (MCP)」: https://docs.langchain.com/oss/python/langchain/mcp
- LangChain「Human-in-the-loop」: https://docs.langchain.com/oss/python/langchain/human-in-the-loop
- Claude CodeのMCPドキュメント（日本語、ツール検索・出力の上限）: https://code.claude.com/docs/ja/mcp
- Anthropic「Tool search tool」（ツールの数と選択の精度）: https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool

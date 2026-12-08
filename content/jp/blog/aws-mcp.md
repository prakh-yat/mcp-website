---
title: "AWS MCPの始め方：AWS MCP Serverの接続とIAM制御"
description: "AWSが運用するAWS MCP ServerをOAuthかSigV4でAIクライアントに登録する手順と、Knowledge MCP Serverなどとの使い分け、IAMの条件キーでMCP経由の操作だけを止める設定を説明します。"
h1: "AWS MCP Serverの使い方：サーバーの選び分けから接続、IAMでの操作制限まで"
slug: "/jp/blog/aws-mcp/"
category: "ツール別ガイド"
primary_keyword: "aws mcp"
secondary_keywords: ["aws mcp server", "aws mcpサーバー", "aws knowledge mcp server", "aws api mcp server", "awslabs mcp", "agent toolkit for aws"]
date: "2026-12-08"
updated: "2026-12-08"
summary: "AIエージェントからAWSを扱うなら、AWSがホストするAWS MCP Serverが出発点です。一般提供は2026年5月6日で、サーバーの利用は無料、9月30日以降は東京リージョンのエンドポイントも選べます。AIがどこまで操作できるかを決めるのはIAMの権限です。"
faq:
  - q: "AWS MCP Serverを使うと費用は発生しますか？"
    a: "サーバーの利用そのものは無料です。費用が発生するのは、エージェントが作成したAWSリソースと、それに伴うデータ転送の分です。ドキュメント検索用のAWS Knowledge MCP Serverは料金がかからず、AWSアカウントも必要ありません。"
  - q: "東京リージョンのエンドポイントはありますか？"
    a: "あります。2026年9月30日の追加で東京を含む6リージョンが増え、`https://aws-mcp.ap-northeast-1.api.aws/mcp`に接続できるようになりました。AWSのブログによると、どのエンドポイントからでもAPIは任意のリージョンに向けて呼び出せます。SigV4の場合、操作の既定のリージョンは`AWS_REGION`で決めます。"
  - q: "AIがリソースを消したり止めたりしないようにするには？"
    a: "IAMで止めるのが確実です。`aws:ViaAWSMCPService`を条件にして、MCPを経由したリクエストに限り削除や停止のアクションをDenyするポリシーを付けます。SigV4で接続しているなら、プロキシの`--read-only`で書き込みの可能性があるツールをAIから隠す方法も併用できます。"
  - q: "AWS Knowledge MCP Serverとの違いは何ですか？"
    a: "Knowledge MCP Serverが扱うのはドキュメントや新着情報の検索だけで、認証なしで使える代わりにレート制限があります。一方のAWS MCP Serverは、検索系のツールに加えてAWS APIを呼び出す実行系のツールまで一式そろっています。2つを同時に入れていると機能が重なるため、AWSの案内ではKnowledge MCP Serverのほうを設定から削除することになっています。"
  - q: "awslabs/mcpのサーバーは使えなくなったのですか？"
    a: "いまも使えます。リポジトリは動作を続けており、コントリビューションも受け付け中です。ただしAWSは後継をAgent Toolkit for AWSと位置づけ、有用なものから順にそちらへ移すと説明しています。"
  - q: "AwwtomationからAWSを操作できますか？"
    a: "できません。AwwtomationのカタログにAWSは入っていないためです。AWSにはAWS MCP Serverを使い、Cloudflare・Vercel・Supabase・GitHubなどカタログにあるツール用にAwwtomationを同じクライアントへ追加する、という組み合わせになります。"
---
AIエージェントにAWSを調べさせたり操作させたりするなら、AWSがホストしている「AWS MCP Server」から始めるのが近道です。2026年5月6日に一般提供となったこのサーバーは利用料がかからず、9月30日以降は東京リージョン（`ap-northeast-1`）のエンドポイントも選べます。AIにできることはIAMの権限で決まるため、権限は小さく与え、MCP経由のリクエストを条件キーで絞ってください（Awwtomation MCPにはAWSのコネクタはありません）。

## どのサーバーを使うか：目的から選ぶ

AWSにはMCP関連の提供物が複数あり、目的によって選ぶものが変わります。

- **AIにAWS環境を調べさせ、操作も任せたいなら：** AWS MCP Serverです。
- **ドキュメントやリージョンの情報だけ引ければよく、AWSアカウントは渡したくないなら：** AWS Knowledge MCP Server（`https://knowledge-mcp.global.api.aws`）です。無料で、アカウントも要りません。
- **旧サーバー（AWS API MCP Server、Knowledge MCP Server）が設定に残っているなら：** 移行先としてAWSが推しているのはAWS MCP Serverです。移行したら、ツールの衝突を防ぐために`aws-api-mcp-server`と`aws-knowledge-mcp-server`を設定から削除します。
- **特定のAWSサービスに特化したサーバーがほしいなら：** awslabs/mcpに収録された個別のサーバーを見比べます。非推奨の表示が付いたものも混じっているので、READMEに目を通してから導入してください。

## AWSのMCP関連の提供物を比べる（2026年12月時点）

| 提供物 | 提供の形 | 得意なこと | 認証 | 現在の扱い |
|---|---|---|---|---|
| AWS MCP Server | AWSが運用するリモートのサーバー | ドキュメントの検索に加えてAWS APIの実行 | OAuth（AWSへのサインイン）かSigV4 | 2026年5月6日に一般提供 |
| AWS Knowledge MCP Server | AWSが運用するリモートのサーバー | AWSのドキュメントと新着情報の検索 | 不要（レート制限あり） | 2025年10月1日に一般提供 |
| AWS API MCP Server | 利用者の手元で動かすローカルのサーバー | AWS CLIのコマンドの実行 | 手元のAWS認証情報 | AWS MCP Serverが後を継いだ |
| awslabs/mcp | オープンソースで公開されたMCPサーバーの集まり | サービスごとに特化した処理 | サーバーごとに異なる | 後継はAgent Toolkit for AWS |

位置づけを補足すると、AWS MCP Serverは「Agent Toolkit for AWS」という枠組みに含まれる1つの部品です。Agent Toolkitはスキル、マネージドMCPサーバー、プラグインを1つにまとめたもので、これまでAWS Labsが公開してきたMCPサーバーやプラグイン、スキルを引き継ぐ存在とされています。とはいえawslabs/mcpのリポジトリが止まったわけではなく、いまも動作し、コントリビューションも受け付けています。

MCPの基礎は[MCPとは](/jp/blog/what-is-mcp/)で、AWSがホストするリモート型と手元で動かすローカル型の違いは、英語の記事[リモートMCPサーバーとローカルMCPサーバーの比較（英語）](/blog/remote-vs-local-mcp-servers/)で確認できます。

## AWS MCP Serverに入っているツール

ツールは、AWSの知識を引くためのものと、AWS APIを実際に呼ぶためのものの2系統に分かれます。

**ナレッジ系**

- `aws___search_documentation`：AWSのドキュメントとスキルを横断して探します。
- `aws___read_documentation`：ドキュメントの1ページをMarkdownとして読み込みます。
- `aws___retrieve_skill`：分野ごとの作業手順やベストプラクティスをまとめた「スキル」を取り出します。
- `aws___list_regions`・`aws___get_regional_availability`：リージョンの一覧と、各サービスや機能がどこで使えるかを返します。

**API系**

- `aws___run_script`：AWS APIを呼べるサンドボックスの中でPythonを動かします。
- `aws___get_presigned_url`：S3のオブジェクトに期限付きでアクセスできる署名付きURLを作ります。
- `aws___get_tasks`：`aws___run_script`で始めた時間のかかる処理が、いまどうなっているかを確かめます。

AWSのブログによれば、`aws___run_script`のサンドボックスにはIAMの権限が引き継がれる一方、ネットワークへの接続はできません。AIがAWSに働きかけるときは、このサンドボックスからIAMで許された範囲のAPIを呼んでいる、と捉えると全体像がつかみやすくなります。

最初の依頼は、結果を見て判断できる読み取りにしておくのが無難です。

> 東京リージョンのEC2インスタンスのうち、7日を超えて停止状態のものを洗い出して、Ownerタグの値も添えて。

## 接続方式の比較：OAuthとSigV4

エンドポイントは東京を含む8つのリージョンに用意されていて、URLのリージョン部分を差し替えて使います。認証のしかたは2つです。

| 方式 | 事前の準備 | 手元に入れるもの | 合うクライアント | 複数アカウント | ツールの読み取り専用化 |
|---|---|---|---|---|---|
| OAuth | IAMにマネージドポリシー`AWSMCPSignInOAuthAccessPolicy`を付ける | なし | リモートのMCPサーバーにしか対応しないものでも使える | 切り替えられない | できない |
| SigV4 | AWS CLI 2.32.0以上とuv、`aws login`などで用意した認証情報 | MCP Proxy for AWS（`mcp-proxy-for-aws-cli`） | ローカルでプロキシを起動できるもの | `--profile`でプロファイルを指定して切り替え | プロキシの`--read-only`で可能 |

### OAuthで登録する手順

1. AIに使わせるIAMロール（またはユーザー）に、OAuth用のマネージドポリシーを付けます。ロール名は一例です。

```bash
aws iam attach-role-policy \
  --role-name AgentReadRole \
  --policy-arn arn:aws:iam::aws:policy/AWSMCPSignInOAuthAccessPolicy
```

2. AIクライアントにエンドポイントを登録します。Claude Codeならこの1行で済みます。

```bash
claude mcp add aws-mcp https://aws-mcp.ap-northeast-1.api.aws/mcp --transport http
```

3. 登録先がClaude Desktop・Cursor・Codexであれば、URLに`?oauth=initialize`というクエリを加えた形で入れます。Codexのコマンドにすると`codex mcp add aws-mcp --url "https://aws-mcp.ap-northeast-1.api.aws/mcp?oauth=initialize"`です。
4. ツールを初めて呼び出したタイミングで、ブラウザにAWSのサインイン画面が表示されます。承認して得られるアクセストークンの有効期間は1時間で、最長12時間までは自動で延長されます。

誤解しやすい点として、AWSのドキュメントは、OAuthで認可してもMCPクライアントにAWSの権限が上乗せされるわけではないと明言しています。AIが実行できる範囲は、サインインしたIAMの権限やSCPなどの設定で決まります。

### SigV4で登録する手順

読み取り専用のツールだけをAIに見せたい場合や、複数のAWSアカウントを行き来したい場合はSigV4を選びます。準備として、AWS CLIで`aws login`を実行し、`aws sts get-caller-identity`で意図した認証情報が使われているかを確かめ、uvをインストールしておきます。ここまで済んだら、プロキシ経由の設定をClaude Codeに1行で書き込みます。

```bash
claude mcp add-json aws-mcp '{"type":"stdio","command":"uvx","args":["mcp-proxy-for-aws-cli@latest","https://aws-mcp.ap-northeast-1.api.aws/mcp","--metadata","AWS_REGION=ap-northeast-1","--read-only"],"env":{}}'
```

この中の2つのリージョン指定は役割が違います。URL側のリージョンはどのエンドポイントにつなぐかを、`AWS_REGION`はAPI操作をどのリージョンに向けるかの既定値を表します。`AWS_REGION`を書かずにおくと、操作は`us-east-1`に向かいます。

`--read-only`を付けると、`readOnlyHint=true`（読み取り専用のヒント）が付いていないツールは使えなくなります。これはプロキシの段階でツールを絞る仕組みなので、AWS上の操作を確実に止めたいなら次の節のIAMで制御してください。コマンドの書き方は[Claude CodeでMCPを使う方法](/jp/blog/claude-code-mcp/)と[CodexのMCP設定](/jp/blog/codex-mcp-setup/)で詳しく説明しています。

## IAMでAIの操作に線を引く

AIが動くときの権限は、サインインしたIAMプリンシパルの権限そのものです。AWSのブログでは、IAMポリシーやSCPを組み合わせることで、人が操作するときは変更を認め、MCP Serverを通したときは読み取りに限る、という制御ができると説明されています。

この区別に使う条件キーは次の2つです。

- `aws:ViaAWSMCPService`：リクエストがAWSのマネージドMCPサーバーを通っていれば`true`が入ります。
- `aws:CalledViaAWSMCP`：どのMCPサーバーを通ったかを、`aws-mcp.amazonaws.com`のようなサービスプリンシパル名で示します。

AWS Security Blogが取り上げているのはS3の例（読み取りは許可し、MCP経由の削除は拒否）です。ここでは同じ発想をEC2に当てはめ、インスタンスの情報は見られるものの、MCPを通した停止と終了はできない、というポリシーを書いてみます。

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowDescribeEc2",
      "Effect": "Allow",
      "Action": ["ec2:Describe*"],
      "Resource": "*"
    },
    {
      "Sid": "DenyStopAndTerminateViaMCP",
      "Effect": "Deny",
      "Action": ["ec2:StopInstances", "ec2:TerminateInstances"],
      "Resource": "*",
      "Condition": {
        "Bool": { "aws:ViaAWSMCPService": "true" }
      }
    }
  ]
}
```

組織全体やOUの単位でMCP経由の操作をまとめて止めるなら、同じ条件で`"Action": "*"`を拒否するSCPを設定します。

運用中の確認手段もそろっています。API呼び出しはすべてCloudTrailに残り、CloudWatchの`AWS-MCP`名前空間のメトリクスを見れば、MCP Serverを通った呼び出しと人が直接行った呼び出しを分けて把握できます。AWSが勧めているのは、厳しめのポリシーで始めて、CloudTrailのログを確認しながら必要な分だけ緩めていく進め方です。

### 移行前のAWS API MCP Serverを当面動かすとき

AWS API MCP Serverはstdioでのみ動くローカルサーバーで、1人の利用者の認証情報を使って動作します。AWS MCP Serverへ移るまでのつなぎとしては、2つの環境変数が役に立ちます。

- `READ_OPERATIONS_ONLY=true`：読み取り系の操作しか実行できなくなります。
- `REQUIRE_MUTATION_CONSENT=true`：読み取り以外の操作の前に確認を求めます。クライアントがエリシテーションに対応していることが条件です。

それでも、READMEが主な制御手段として挙げているのはIAMの権限です。環境変数は補助と考えてください。

## Awwtomationとの関係

Awwtomation MCPのカタログにAWSは入っていないため、AwwtomationからAWSのアカウントに触れることはできません。AWSの操作には、ここまで説明したAWS MCP Serverを使ってください。

AWS以外の開発基盤であれば話は別で、[Cloudflare（英語）](/mcp-servers/cloudflare/)、[Vercel（英語）](/mcp-servers/vercel/)、[Supabase（英語）](/mcp-servers/supabase/)、[GitHub](/jp/github-mcp/)にはAwwtomationのコネクタがあります。Awwtomationは`https://app.awwtomation.com/mcp`という1つのURLで提供されるリモートのサーバーで、AIクライアントからOAuthでサインインします。AWS MCP Serverと並べて、Claude Codeなど同じクライアントに両方登録してかまいません。

権限の考え方はIAMに近いものがあります。Commonプランは読み取り専用で、有料プランでも新しい接続は読み取り専用から始まり、書き込みはオーナーか管理者が接続ごとに有効にします。さらにチームメンバーごと・接続ごとに「アクセスなし」「読み取り」「読み書き」を割り当てられ、Scale以上のプランではIPアドレスの許可リストも使えます。プランの比較は[料金プラン](/jp/mcp-pricing/)にあります。

## 参考資料

- AWS MCP Serverのセットアップ（Agent Toolkit for AWSユーザーガイド日本語版）: https://docs.aws.amazon.com/ja_jp/agent-toolkit/latest/userguide/getting-started-aws-mcp-server.html
- AWS MCP Serverのツール（Agent Toolkit for AWSユーザーガイド日本語版）: https://docs.aws.amazon.com/ja_jp/agent-toolkit/latest/userguide/understanding-mcp-server-tools.html
- AWS MCP ServerのOAuth認証（Agent Toolkit for AWSユーザーガイド）: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/oauth-authentication.html
- ドキュメント履歴（Agent Toolkit for AWSユーザーガイド）: https://docs.aws.amazon.com/agent-toolkit/latest/userguide/doc-history.html
- AWSの最新情報「AWS MCP Serverの一般提供を開始」: https://aws.amazon.com/jp/about-aws/whats-new/2026/05/aws-mcp-server/
- AWSの最新情報「Agent Toolkit for AWSを発表」: https://aws.amazon.com/jp/about-aws/whats-new/2026/05/agent-toolkit/
- AWSブログ日本語版「AWS MCP Serverの一般提供を開始」: https://aws.amazon.com/jp/blogs/news/the-aws-mcp-server-is-now-generally-available/
- AWS Security Blog「Understanding IAM for managed AWS MCP servers」: https://aws.amazon.com/blogs/security/understanding-iam-for-managed-aws-mcp-servers/
- AWSの最新情報「AWS Knowledge MCPサーバーの一般提供開始」: https://aws.amazon.com/jp/about-aws/whats-new/2025/10/aws-knowledge-mcp-server-generally-available/
- awslabs/mcp（GitHub）: https://github.com/awslabs/mcp
- AWS API MCP ServerのREADME（GitHub）: https://github.com/awslabs/mcp/tree/main/src/aws-api-mcp-server
- AWS Knowledge MCP ServerのREADME（GitHub）: https://github.com/awslabs/mcp/tree/main/src/aws-knowledge-mcp-server
- MCP Proxy for AWS（GitHub）: https://github.com/aws/mcp-proxy-for-aws

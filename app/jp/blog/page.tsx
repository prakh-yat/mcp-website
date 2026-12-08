import { Hub } from "@/components/article";
import { docs } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "MCPブログ：MCPサーバーの基本・設定・選び方",
  description: "MCP（Model Context Protocol）とは何か、MCPサーバーの仕組みと選び方、ClaudeやChatGPT、Claude Codeでの設定方法、セキュリティの注意点を日本語で解説します。",
  path: "/jp/blog/",
  noTitleSuffix: true
});

export default function Page() {
  const items = docs("jp/blog");
  return <Hub kind="jp/blog" title="MCPサーバーとAIクライアントの日本語ガイド" lead="MCPの基本から、Claude・ChatGPT・Claude Code・Codexでの設定、freeeやkintoneなど国内ツールとのつなぎ方、安全に使うためのポイントまでまとめています。" items={items} />;
}

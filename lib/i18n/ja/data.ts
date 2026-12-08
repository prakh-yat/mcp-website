import fs from "node:fs";
import path from "node:path";
import type { AiClient } from "@/lib/data";
import { JA_CLIENTS, JA_CONNECTORS, isJaConnector, jaConnectorPath, type JaClientSlug, type JaConnectorSlug } from "@/lib/i18n/routes";

/** Japanese copy for a connector page, layered over data/servers/<slug>.json (content/jp/_GUIDE.md). */
export type JaServer = {
  slug: JaConnectorSlug;
  jaPath: string;
  seoTitle: string;
  description: string;
  h1: string;
  tagline: string;
  heroSub: string;
  answer: string;
  intro: string[];
  connectStep: string;
  boundaryStep: string;
  groups: Record<string, string>;
  prompts: { prompt: string; tools: string[]; answer?: string }[];
  faq: { q: string; a: string }[];
};
export type JaClient = AiClient & { jaPath: string };

const D = path.join(process.cwd(), "data", "jp");
const read = <T,>(p: string): T | null => {
  const f = path.join(D, p);
  return fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, "utf8")) as T) : null;
};

export const jaServer = (slug: string) => (isJaConnector(slug) ? read<JaServer>(`servers/${slug}.json`) : null);
/** The connector pages whose Japanese copy exists, as [English slug, Japanese path segment]. */
export const jaServerSlugs = () => (Object.keys(JA_CONNECTORS) as JaConnectorSlug[]).filter((s) => fs.existsSync(path.join(D, "servers", `${s}.json`)));
export const jaServerByPath = (segment: string) => jaServerSlugs().find((s) => jaConnectorPath(s) === `/jp/${segment}/`) || null;
export const jaClient = (slug: JaClientSlug) => read<JaClient>(`ai-clients/${slug}.json`);
export const jaClientPath = (slug: JaClientSlug) => JA_CLIENTS[slug];

/** Japanese names for the directory's categories. */
export const JA_CATEGORY: Record<string, string> = {
  stores: "EC・マーケットプレイス",
  shipping: "配送・返品",
  reviews: "レビュー・ロイヤルティ",
  ads: "広告",
  affiliates: "アフィリエイト・クリエイター",
  seo: "SEO・ローカル",
  analytics: "アクセス・プロダクト解析",
  data: "データ・BI",
  social: "SNS",
  email: "メールマーケティング",
  messaging: "SMS・メッセージ",
  crm: "CRM・営業",
  support: "カスタマーサポート",
  payments: "決済・請求",
  accounting: "会計・経費",
  hr: "人事・給与・採用",
  projects: "プロジェクト・タスク",
  workspace: "ドキュメント・ファイル・会議",
  forms: "フォーム・予約・電子署名",
  websites: "Webサイト・CMS",
  courses: "講座・コミュニティ",
  ai: "AI・動画・デザイン",
  developer: "開発者ツール",
  more: "その他のツール"
};

/** Japanese product names where the Japanese market says it differently. */
export const JA_NAME: Record<string, string> = { "google-ads": "Google広告", "meta-ads": "Meta広告", "google-analytics-4": "GA4（Googleアナリティクス4）", "google-search-console": "Google Search Console" };

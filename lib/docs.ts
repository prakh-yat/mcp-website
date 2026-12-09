/**
 * Links into the documentation site, docs.awwtomation.com (the mcp-docs repo).
 * Its connector pages live at /docs/integrations/<page>/, where <page> is the
 * app's connector slug. Most server pages here share that slug; the ones that
 * do not are mapped below.
 */
export const DOCS_HOME = "https://docs.awwtomation.com/docs/";

const PAGE_FOR: Record<string, string> = {
  bamboohr: "bamboo-hr",
  "cal-com": "calcom",
  callrail: "call-rail",
  "campaign-monitor": "campaignmonitor",
  "cin7-omni": "cin7",
  "customer-io": "customerio",
  dataforseo: "data-for-seo",
  elevenlabs: "eleven-labs",
  gohighlevel: "go-high-level",
  "google-analytics-4": "google-analytics",
  hunter: "hunterio",
  "judge-me": "judgeme",
  "later-influence": "later",
  mailerlite: "mailer-lite",
  "monday-com": "monday",
  otterlyai: "otterly",
  shipstation: "ship-station",
  surveymonkey: "survey-monkey",
  "tawk-to": "tawk",
  "walmart-connect-ads": "walmart-ads",
  "walmart-marketplace": "walmart"
};

/** The setup guide for one MCP server page's connector. */
export const docsFor = (slug: string) => `${DOCS_HOME}integrations/${PAGE_FOR[slug] ?? slug}/`;

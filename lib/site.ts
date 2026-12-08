export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://awwtomation.com").replace(/\/$/, "");
export const SITE_NAME = "Awwtomation MCP";
export const MCP_URL = "https://app.awwtomation.com/mcp";
export const SIGNUP_URL = "https://app.awwtomation.com/signup";
export const LOGIN_URL = "https://app.awwtomation.com/login";
export const SUPPORT_EMAIL = "support@awwtomation.com";
export const CLAUDE_CODE_CMD = `claude mcp add --transport http awwtomation ${MCP_URL}`;

/**
 * Keep the whole site out of search results. Off: the site is indexable. Set
 * SITE_NOINDEX=true on a build (a preview or staging copy) to hide it; next.config.mjs
 * reads the same switch for the X-Robots-Tag header.
 */
export const NOINDEX = process.env.SITE_NOINDEX === "true";

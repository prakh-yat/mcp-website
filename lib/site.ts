export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://awwtomation.com").replace(/\/$/, "");
export const SITE_NAME = "Awwtomation MCP";
export const MCP_URL = "https://app.awwtomation.com/mcp";
export const SIGNUP_URL = "https://app.awwtomation.com/signup";
export const LOGIN_URL = "https://app.awwtomation.com/login";
export const SUPPORT_EMAIL = "support@awwtomation.com";
export const CLAUDE_CODE_CMD = `claude mcp add --transport http awwtomation ${MCP_URL}`;

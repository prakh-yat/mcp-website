import { NextResponse, type NextRequest } from "next/server";

/**
 * Pages from the sites this domain hosted before (an automation agency, then a chat
 * marketing product). They are gone for good, so they answer 410 and search engines
 * drop them.
 */
const GONE_SECTIONS = new Set(["services", "templates", "how-to", "solution"]);

/** /blog/ is still in use, so its removed posts are named one by one. */
const GONE_POSTS = new Set([
  "age-of-automation-how-ai-became-essential",
  "ai-video-generator-creators-guide",
  "ai-voice-generator-guide-for-realistic-ai-voice",
  "best-email-marketing-platforms",
  "best-open-source-email-marketing-platforms",
  "best-seo-tools-to-supercharge-audience-growth",
  "crm-integration-ultimate-guide-to-unify-business-operations",
  "drive-sales-with-email-marketing-automation",
  "go-high-level-crm-automation-guide",
  "guide-to-master-email-marketing-for-business",
  "key-features-of-email-automation-platform",
  "low-code-vs-no-code-automation-business-guide",
  "make-vs-n8n-automation-platform-comparison",
  "small-business-workflow-automation-n8n-make-guide",
  "smarter-lead-generation-with-powerful-tools",
  "top-ai-image-generators-for-content-creation",
  "top-automation-platforms",
  "top-crm-tool",
  "top-project-management-tool",
  "what-is-agentic-ai-complete-guide",
  "what-is-rpa-robotic-process-automation-guide",
  "why-crm-tools-are-essential-for-business"
]);

const PAGE = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page removed | Awwtomation</title>
<body style="font-family: system-ui, sans-serif; max-width: 34rem; margin: 20vh auto; padding: 0 1.5rem; line-height: 1.5">
<h1>This page has been removed</h1>
<p>Awwtomation now hosts MCP servers for business tools.</p>
<p><a href="/mcp-servers/">Browse MCP servers</a> · <a href="/">Go to the home page</a></p>
</body>
</html>`;

export function middleware(req: NextRequest) {
  const [section, slug] = req.nextUrl.pathname.split("/").filter(Boolean);
  const gone = GONE_SECTIONS.has(section) || (section === "blog" && GONE_POSTS.has(slug));
  if (!gone) return NextResponse.next();
  return new NextResponse(PAGE, { status: 410, headers: { "content-type": "text/html; charset=utf-8" } });
}

export const config = {
  matcher: ["/services/:path*", "/templates/:path*", "/how-to/:path*", "/solution/:path*", "/blog/:path*"]
};

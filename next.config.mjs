/** @type {import('next').NextConfig} */
export default {
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // With SITE_NOINDEX=true every response says noindex (see lib/site.ts), so pages
  // with their own metadata, llms.txt and the sitemap stay out of search results too.
  async headers() {
    if (process.env.SITE_NOINDEX !== "true") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // The stacks were rebuilt around jobs (Dec 2026): old stack pages point to their successors.
  async redirects() {
    return [
    { source: "/mcp-servers/ecommerce/", destination: "/mcp-servers/shopify-store/", permanent: true },
    { source: "/mcp-servers/advertising/", destination: "/mcp-servers/paid-ads/", permanent: true },
    { source: "/mcp-servers/analytics-seo/", destination: "/mcp-servers/seo-content/", permanent: true },
    { source: "/mcp-servers/payments-finance/", destination: "/mcp-servers/finance/", permanent: true },
    { source: "/mcp-servers/crm-email-sms/", destination: "/mcp-servers/email-sms/", permanent: true },
    { source: "/mcp-servers/support/", destination: "/mcp-servers/customer-support/", permanent: true },
    { source: "/mcp-servers/ops-projects/", destination: "/mcp-servers/team-workspace/", permanent: true },
    { source: "/mcp-servers/content-social/", destination: "/mcp-servers/social-creator/", permanent: true },
    { source: "/legal/terms-and-conditions/", destination: "/legal/terms-of-service/", permanent: true }
    ];
  }
};

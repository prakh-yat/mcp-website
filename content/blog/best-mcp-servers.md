---
title: "Best MCP Servers in 2026: 25 Top Picks, Sorted by Use Case"
description: "The best MCP servers in 2026 for developers, Claude Code, business, ecommerce, marketing and AI agents, plus gateways, each marked official or community."
h1: "Best MCP Servers in 2026: 25 Picks by Use Case, Plus Gateways"
slug: "/blog/best-mcp-servers/"
category: "Buyer guide"
primary_keyword: "best mcp servers"
secondary_keywords: ["top mcp servers", "mcp servers list", "best mcp servers for claude code", "best mcp servers for developers", "best mcp servers for business", "best mcp servers for ecommerce", "best social media mcp servers", "best mcp gateway"]
date: "2026-12-06"
updated: "2026-12-12"
summary: "The best MCP servers in 2026 are mostly official ones run by the vendor: GitHub, Playwright and Context7 for developers, Notion, Slack and HubSpot for business, Shopify and Stripe for ecommerce, Klaviyo and Meta Ads for marketing, and Firecrawl or Exa for AI agents. Add a gateway only when you need many tools behind one URL."
faq:
  - q: "What are the best MCP servers in 2026?"
    a: "For developers, GitHub, Playwright, Context7 and Chrome DevTools lead. For business work, Notion, Slack, Atlassian, Linear and HubSpot all run official hosted servers. Shopify and Stripe cover ecommerce, Klaviyo and Meta Ads cover marketing, and Firecrawl, Exa or Tavily give AI agents live web data. Pick servers published by the vendor first, because they keep pace with the vendor's own API."
  - q: "What are the best MCP servers for Claude Code?"
    a: "Start with GitHub for issues and pull requests, Context7 for current library docs, and Playwright or Chrome DevTools for testing in a real browser. Add Sentry if you fix production errors and Supabase if your app runs on it. Keep the list short, because every connected server adds tool definitions to the context window before you type anything."
  - q: "What is the awesome-mcp-servers list?"
    a: "It is a community-curated GitHub list of MCP servers. The best-known version, punkpeye/awesome-mcp-servers, had about 98,900 stars on December 6, 2026. It sorts servers into more than 50 categories and tags each one for official status, language and local or cloud scope. It is a good place to browse, but a listing is not a security review."
  - q: "Is there an official list of MCP servers?"
    a: "Yes. The MCP Registry at registry.modelcontextprotocol.io is the official metadata registry run by the MCP project. Publishers prove they own a namespace through GitHub, DNS or an HTTP challenge, which helps you confirm who published a server. It was still labeled a preview on December 6, 2026, and it does not scan servers for security issues itself."
  - q: "What are the best MCP servers for business?"
    a: "Notion, Slack, Atlassian, Linear, Google Workspace and HubSpot all publish hosted MCP servers that you sign in to with OAuth, so there is nothing to install or keep running. If your team relies on smaller SaaS tools that have no server of their own, or needs the same tool for several clients, a hosted provider can put them behind one URL."
  - q: "What are the best MCP servers for ecommerce?"
    a: "Shopify lets you connect a store to Claude, ChatGPT and other AI tools with read-only or write access. Its Claude connector works with the store you connect, and you can switch it to another store you own. Stripe runs a hosted server for payments data and asks a human to confirm refunds and money sent or transferred. PayPal and Square both offer remote servers, and WooCommerce has a developer preview built on the WordPress Abilities API."
  - q: "What is the best MCP gateway?"
    a: "It depends on where you want it to run. Docker MCP Gateway suits developers who want local servers in isolated containers. IBM ContextForge and Microsoft MCP Gateway suit platform teams that self-host. Zapier, Composio and Pipedream are hosted options with large app catalogs. Choose by where the gateway runs and how it bills, not by catalog size alone."
  - q: "Are MCP servers free to use?"
    a: "Most official MCP servers cost nothing extra, but you still need an account with the vendor, and paid features stay paid. Some meter usage. Figma caps tool calls on Starter plans and View or Collab seats, and Zapier counts each successful tool call as one task from January 5, 2027. Open-source local servers are free to run on your own machine."
  - q: "How many MCP servers should I connect at once?"
    a: "Fewer than you think. Each server loads its tool names and descriptions into the model's context, so ten servers can crowd out the actual task and make the model pick the wrong tool. Connect the two to five servers you use every week, turn off the rest, and use toolset or read-only options where a server offers them."
  - q: "Should I use an official or a community MCP server?"
    a: "Use the official server when one exists. It follows the vendor's API changes, uses the vendor's own sign-in, and someone is accountable for it. Community servers fill real gaps, such as Google Search Console, which had no official Google server on December 6, 2026. When you use one, pick a maintained project, read the code and start with read-only access."
---

A year ago, most MCP servers were side projects you ran with npx. Now most large vendors host their own, so you add a URL, sign in, and the AI client can reach your account.

This guide sorts the best MCP servers by job, then covers gateways for teams that want many servers behind one address. Every endpoint, star count and plan limit was checked on **December 6, 2026**.

## Best MCP servers at a glance

These are the 25 best MCP servers in 2026, with the job each does best, who publishes it and where it runs.

| Server | Best for | Official or community | Hosted or local |
|---|---|---|---|
| GitHub | Repos, issues and pull requests | Official | Both |
| Playwright | Browser automation and testing | Official (Microsoft) | Local |
| Chrome DevTools | Debugging and performance traces | Official (Chrome team) | Local |
| Context7 | Current library docs while coding | Official (Upstash) | Both |
| Sentry | Production errors | Official | Both |
| Figma | Design context and canvas edits | Official | Both |
| Supabase | Postgres, logs and edge functions | Official | Hosted |
| MCP Toolbox for Databases | SQL and NoSQL databases | Official (Google) | Self-hosted |
| Notion | Docs, wikis and databases | Official | Hosted |
| Slack | Messages, search and canvases | Official | Hosted |
| Atlassian | Jira, Confluence and Bitbucket | Official | Hosted |
| Linear | Issues and projects | Official | Hosted |
| Google Workspace | Gmail, Drive, Docs, Sheets, Calendar | Official | Hosted |
| HubSpot | CRM records and marketing drafts | Official | Hosted |
| Shopify | Store data inside AI tools | Official | Hosted |
| Stripe | Payments, customers and billing | Official | Hosted |
| PayPal | Invoices and PayPal account data | Official | Both |
| Klaviyo | Email and SMS marketing data | Official | Both |
| Meta Ads | Facebook and Instagram campaigns | Official | Hosted |
| Google Analytics | GA4 reports and funnels | Official (Google) | Self-hosted |
| Canva | Designs, brand kits and exports | Official | Hosted |
| Buffer | Scheduling social posts | Official | Hosted |
| Firecrawl | Scraping and crawling the web | Official | Both |
| Exa | Web search for agents | Official | Both |
| Tavily | Search, extract and research | Official | Both |

## How we picked

We picked servers that a working team can connect today and still trust next month.

- **Published by the vendor.** Official servers follow API changes and use the vendor's sign-in. Community servers appear only where no official one exists.
- **Remote first.** A hosted server needs nothing running on your laptop and works in web clients. Local wins for some jobs, such as browser automation. See [remote vs local MCP servers](/blog/remote-vs-local-mcp-servers/).
- **Documented limits.** Each pick publishes its auth method, plan rules and usage caps.
- **Real use.** For open-source servers we checked stars and recent releases.

Stars measure popularity, not quality. A small server from a vendor you pay can beat a famous tool.

## Best MCP servers for developers and Claude Code

For developers and Claude Code, the best MCP servers are GitHub, Context7, Playwright, Chrome DevTools and Sentry, plus a database server and Figma.

### GitHub MCP Server

GitHub's server reads and writes repos, issues and pull requests. It runs hosted at `https://api.githubcopilot.com/mcp/` with OAuth, or locally from a Docker image. Toolsets limit what loads, and a `--read-only` flag hides every write tool. With about 35,000 stars, it is one of the most used servers of any kind.

### Context7

Context7 fetches current docs for the library you use, so the model stops guessing at old APIs. Use the hosted endpoint at `https://mcp.context7.com/mcp` or the local `@upstash/context7-mcp` package. A free API key raises rate limits.

### Playwright and Chrome DevTools

Playwright MCP from Microsoft drives a real browser through accessibility snapshots instead of screenshots, which keeps responses small. Chrome DevTools MCP goes deeper on debugging, with performance traces, network requests and console errors.

One caveat: Playwright's README says coding agents may do better with its CLI and skills, which use fewer tokens. The MCP server suits loops that keep browser state.

### Sentry, Supabase, databases and Figma

Sentry's hosted server at `https://mcp.sentry.dev/mcp` signs in with OAuth and can be scoped to one organization. Supabase's server runs SQL, lists tables and reads logs. Add `read_only=true` and a project ref first, since Supabase warns that production projects can hold sensitive data.

For other databases, Google's MCP Toolbox for Databases covers Postgres, MySQL, SQL Server, MongoDB, Snowflake, BigQuery and more. You host it yourself.

Figma's server hands the model the design context behind a frame. Canvas writes need a paid plan and edit access, and Starter plans or View and Collab seats get only 20 tool calls a month.

> "Look at issue #482, find where the date picker breaks in Safari, reproduce it with Playwright, and open a draft pull request with the fix."

## Best MCP servers for business

For business teams, the best MCP servers are the hosted ones from Notion, Slack, Atlassian, Linear, Google Workspace and HubSpot, because you sign in with OAuth and nothing runs on your machine.

- **Notion** at `https://mcp.notion.com/mcp` searches and edits pages and databases. The older open-source Notion server is no longer actively maintained.
- **Slack** at `https://mcp.slack.com/mcp` searches messages and files, reads and sends messages, and works with canvases. Only Marketplace and internal apps can use it, and admins approve clients.
- **Atlassian** at `https://mcp.atlassian.com/v2/mcp` covers Jira, Confluence, Jira Service Management, Bitbucket and Loom, and respects each user's permissions.
- **Linear** at `https://mcp.linear.app/mcp` handles issues and projects, with a read-only path at `/mcp/readonly`.
- **Google Workspace** has remote servers for Gmail, Drive, Docs, Sheets, Calendar and more. Setup needs a Google Cloud project and an OAuth client.
- **HubSpot** at `https://mcp.hubspot.com` reads and writes CRM records and drafts landing pages, blog posts and marketing emails. Access is included with every HubSpot seat.
- **Salesforce** made hosted MCP servers generally available in April 2026 for Enterprise Edition and above. An admin has to turn them on.

> "Summarize every Jira ticket tagged billing that changed this week, then post a three-line update in the finance channel."

Many business tools still lack an official server, and agencies need the same tool for many clients. A hosted provider fills that gap. Awwtomation, which runs this site, hosts MCP servers for 400+ business tools behind one hosted MCP URL. Connections start read-only, workspaces keep clients apart, and tool calls are never metered. It is not a workflow builder or agent SDK, and its catalog is smaller than Zapier's, Composio's or Pipedream's. Browse the [hosted MCP server catalog](/mcp-servers/).

## Best MCP servers for ecommerce

The best MCP servers for ecommerce are Shopify for store data and Stripe for payments, with PayPal, Square or WooCommerce if they run your checkout.

- **Shopify** connects a store to Claude, ChatGPT, Gemini, Copilot and other AI tools. You install it from the AI tool with read-only or write access. In Claude it works with the store you connect, and you can switch to another store you own. Developers also get Dev MCP, a local docs server that needs no sign-in.
- **Stripe** runs at `https://mcp.stripe.com` with OAuth or agent API keys. It reads and writes Stripe objects and asks a human to confirm refunds and any request to send or transfer money. From January 11, 2027, it stops accepting full-access secret keys and restricted keys without the Agent tag.
- **PayPal** offers hosted, local and sandbox options.
- **Square** has a beta remote server at `https://mcp.squareup.com/mcp` that reaches production data only. Use the local server for sandbox work.
- **WooCommerce** exposes product and order abilities through the WordPress Abilities API. It is a developer preview that runs on your own site.
- **Amazon Ads** has an MCP server in open beta for partners with active API credentials.

Watch for multiple stores: three Shopify storefronts mean three connections, and each prompt must name the store.

> "Compare refunds in Stripe this month with Shopify orders marked returned, and list any order that shows up in one but not the other."

### Which connector fits your store?

Choose a connector by the record you need to check. These examples use hosted Awwtomation connections.

| Task | Server | First read-only question |
|---|---|---|
| Compare supplier costs | [AliExpress MCP server](/mcp-servers/aliexpress/) | What would one unit of this SKU cost with shipping to my postcode? Show the currency and delivery options separately. |
| Reconcile a marketplace sale | [Etsy MCP server](/mcp-servers/etsy/) | Which paid receipts from last week have a matching payment entry? List unmatched receipts separately. |
| Check an instalment payment | [Afterpay MCP server](/mcp-servers/afterpay/) | How much of this payment has been captured or refunded? Show the balance without making changes. |

## Best MCP servers for marketing and social media

For marketing and social media, the best MCP servers are Klaviyo for email and SMS, Meta Ads for paid social, Google Analytics for traffic, Canva for design and Buffer for scheduling posts.

- **Klaviyo** at `https://mcp.klaviyo.com/mcp` reports on campaigns and flows and can draft new campaigns. Add `?read-only=true` to remove write tools. Only Owner, Admin or Manager roles can connect.
- **Meta Ads** at `https://mcp.facebook.com/ads` creates and edits campaigns, ad sets and ads, pulls reports and manages catalogs. You sign in with Facebook Login for Business, and no developer app is required.
- **Google Analytics** has an official open-source server with report, funnel, conversion and realtime tools. You run it yourself, and write tools stay off unless you pass `--allow-write`.
- **Google Ads** has an official server that reads accounts through GAQL and confirms its few writes in two steps.
- **Canva** creates, edits, searches and exports designs and reads brand kits.
- **Buffer** at `https://mcp.buffer.com/mcp` is the most practical of the social media MCP servers. It drafts, edits and schedules posts across your channels. Be careful: `create_post` can publish right away, and `delete_post` cannot be undone.

For rankings, backlinks and Search Console data, see our separate guide to the [best SEO MCP servers](/blog/best-seo-mcp-servers/).

> "Pull last week's Meta Ads spend by campaign, match it to GA4 sessions from paid social, and draft three Buffer posts for the campaign with the lowest cost per session."

### First checks for campaigns and memberships

For WhatsApp, ask the [AiSensy MCP server](/mcp-servers/aisensy/) for delivery and read counts for one completed campaign. To investigate failed sends by message status, see the [WhatChimp connector](/mcp-servers/whatchimp/).

For creator campaigns, use [CreatorIQ](/mcp-servers/creatoriq/) to compare reach by creator or [Awin](/mcp-servers/awin/) to separate pending and approved commissions. For paid communities, [Patreon](/mcp-servers/patreon/) shows membership tiers and payment status. Keep campaign reach, commission and recurring membership income separate when reporting results.

## Best MCP servers for AI agents

The best MCP servers for AI agents give them fresh web data: Firecrawl for scraping, Exa and Tavily for search, and Brave Search for an independent index.

- **Firecrawl** at `https://mcp.firecrawl.dev/v2/mcp` lets agents scrape, search and parse pages without an API key, at a rate limit. Crawl, map and agent tools need a key.
- **Exa** at `https://mcp.exa.ai/mcp` offers search and fetch with no key at a free rate limit. Its agent tools need OAuth or a key.
- **Tavily** at `https://mcp.tavily.com/mcp/` adds crawl, map and multi-step research on top of search and extract. Search and extract also work without a key.
- **Brave Search** runs locally and covers web, news, image, video and local results. It needs an API key.

What about the reference servers, such as Fetch, Filesystem, Git and Memory? The MCP project calls them reference implementations, not production tools, and has archived older ones such as GitHub, Slack and Postgres. Use vendor versions instead.

> "Read the pricing pages of the five largest invoicing tools for small businesses and give me a table of plans, prices and trial terms, with links."

## Best MCP gateways

The best MCP gateway depends on where it runs: Docker for local containers, IBM ContextForge or Microsoft for self-hosting, and Zapier, Composio or Pipedream for a hosted catalog.

A gateway sits in the middle: `AI client -> gateway -> many MCP servers or APIs`. You get one address, one place for credentials and one set of access rules.

| Gateway | Runs where | Best for | How it charges |
|---|---|---|---|
| Docker MCP Gateway | Your machine, in containers | Running local servers in isolation | Free, open source |
| IBM ContextForge | Self-hosted | Federating MCP, A2A and REST behind one endpoint | Free, open source |
| Microsoft MCP Gateway | Self-hosted on Kubernetes | Azure teams using Entra ID roles | Free, open source |
| Zapier MCP | Hosted | Reaching many SaaS apps through Zapier actions | 1 task per successful call from January 5, 2027 |
| Composio | Hosted | Agent builders who want managed auth | Free plan with 10,000 tool calls a month |
| Pipedream MCP | Hosted | Developers who want 3,000+ apps | Free for personal use, Connect for developers |
| Mintive (formerly MintMCP) | Hosted | Enterprises that need approved servers and audit logs | Pricing on request |

One caveat: Microsoft's gateway requires clients and adapters on MCP 2026-07-28, which many clients do not support yet. Still deciding between a gateway, a hosted provider and self-hosting? Read [how to choose an MCP provider](/blog/how-to-choose-an-mcp-provider/).

## The awesome-mcp-servers list and the official MCP Registry

The awesome-mcp-servers list is the biggest hand-curated list of MCP servers, and the MCP Registry is the official place to check who published one. Use the first to browse and the second to verify.

- **punkpeye/awesome-mcp-servers** had about 98,900 stars on December 6, 2026. It tags servers by category, official status, language and scope, with a synced web version on Glama.
- **wong2/awesome-mcp-servers** is smaller, with Reference, Official and Community sections. It no longer takes pull requests and sends new servers to mcpservers.org.
- **The MCP Registry** at registry.modelcontextprotocol.io stores server metadata, and publishers prove namespace ownership through GitHub, DNS or HTTP. It is still a preview that warns of possible data resets.
- **The GitHub MCP Registry** at github.com/mcp listed 1,142 servers on December 6, 2026, sorted by stars and activity, with one-click install in VS Code.

None of these review code for security. For a side-by-side look at Glama, PulseMCP, mcp.so, Smithery and others, read our [MCP server directory comparison](/blog/mcp-server-directory-comparison/).

## Common mistakes when choosing MCP servers

The most common mistake is connecting too many servers at once.

- **Too many tools.** Every server adds tool definitions to the context. Past a point the model slows down and picks the wrong tool. See [how MCP token limits work](/blog/mcp-token-limits/).
- **Write access on day one.** Start read-only where you can: GitHub's `--read-only`, Linear's `/mcp/readonly`, Klaviyo's `?read-only=true` and Supabase's `read_only=true`.
- **Dead community forks.** Old Notion, Slack and GitHub servers still rank in search. Check the publisher and the last release.
- **Long-lived tokens.** Prefer OAuth sign-in. Stripe is already phasing out full-access keys. Our [MCP security best practices](/blog/mcp-security-best-practices/) cover the rest.
- **Surprise metering.** Some servers and gateways count calls against a plan.

## How to start

Start with two or three official servers for the tools you use daily, keep them read-only for a week, and add more only when a real task needs them.

If your stack is mostly business SaaS, a hosted provider saves you a dozen separate sign-ins. Awwtomation's free Common plan includes two read-only connections, and paid plans start at $39 a month with write actions you turn on per connection. Every plan includes every integration. See the [pricing page](/pricing/).

## Sources

- GitHub: https://github.com/github/github-mcp-server
- Playwright: https://github.com/microsoft/playwright-mcp
- Chrome DevTools: https://github.com/ChromeDevTools/chrome-devtools-mcp
- Context7: https://github.com/upstash/context7
- Sentry: https://mcp.sentry.dev/
- Figma: https://help.figma.com/hc/en-us/articles/32132100833559-Guide-to-the-Figma-MCP-server
- Supabase: https://supabase.com/docs/guides/getting-started/mcp
- MCP Toolbox: https://github.com/googleapis/mcp-toolbox
- Reference servers: https://github.com/modelcontextprotocol/servers
- Notion: https://developers.notion.com/docs/mcp
- Slack: https://docs.slack.dev/ai/mcp-server/
- Atlassian: https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/
- Linear: https://linear.app/docs/mcp
- Google Workspace: https://developers.google.com/workspace/guides/configure-mcp-servers
- HubSpot: https://developers.hubspot.com/mcp
- Salesforce: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide
- Shopify: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/authorizing-access
- Shopify Dev MCP: https://shopify.dev/docs/apps/build/devmcp
- Stripe: https://docs.stripe.com/mcp
- PayPal: https://developer.paypal.com/ai-tools/mcp-server
- Square: https://developer.squareup.com/docs/mcp
- WooCommerce: https://developer.woocommerce.com/docs/features/mcp/
- Amazon Ads: https://advertising.amazon.com/en-us/library/news/amazon-ads-mcp-server-open-beta/
- Klaviyo: https://developers.klaviyo.com/en/docs/klaviyo_mcp_server
- Meta Ads: https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview
- Google Ads: https://github.com/googleads/google-ads-mcp
- Google Analytics: https://github.com/googleanalytics/google-analytics-mcp
- Canva: https://canva.dev/docs/mcp/
- Buffer: https://developers.buffer.com/guides/integrations/mcp.html
- Firecrawl: https://github.com/firecrawl/firecrawl-mcp-server
- Exa: https://exa.ai/docs/reference/exa-mcp
- Tavily: https://docs.tavily.com/documentation/mcp
- Brave Search: https://github.com/brave/brave-search-mcp-server
- Docker: https://github.com/docker/mcp-gateway
- Microsoft: https://github.com/microsoft/mcp-gateway
- ContextForge: https://github.com/IBM/mcp-context-forge
- Zapier: https://docs.zapier.com/mcp/features/usage
- Composio: https://composio.dev/pricing
- Pipedream: https://pipedream.com/docs/connect/mcp
- Mintive: https://www.mintive.com/
- punkpeye list: https://github.com/punkpeye/awesome-mcp-servers
- wong2 list: https://github.com/wong2/awesome-mcp-servers
- MCP Registry: https://modelcontextprotocol.io/registry/about
- GitHub registry: https://github.com/mcp

---
title: "Smithery Alternatives in 2026: 8 Registries and MCP Hosts"
description: "Smithery's hosted connections shut down on October 31, 2026. Compare 8 Smithery alternatives, from MCP registries to hosted gateways, with pricing."
h1: "8 Smithery Alternatives for Developers and Business Teams"
slug: "/alternatives/smithery/"
category: "Alternatives"
competitor: "Smithery"
primary_keyword: "smithery alternatives"
secondary_keywords: ["smithery alternatives for developers", "smithery alternative", "smithery mcp", "smithery vs composio", "smithery vs glama", "alternatives to smithery for automated mcp installation"]
date: "2026-12-06"
updated: "2026-12-06"
summary: "Smithery's hosted connections ended on October 31, 2026, so the best Smithery alternatives depend on your use. To find servers, use the official MCP Registry, Glama or mcp.so. To run them, use Arcade or Composio for agent code, Docker MCP Catalog for local containers, and Awwtomation MCP for business tools in Claude or ChatGPT."
faq:
  - q: "What are the best Smithery alternatives?"
    a: "For finding servers, the official MCP Registry, Glama and mcp.so are the main Smithery alternatives. For running and connecting servers, Arcade and Composio suit developers, Docker MCP Catalog suits local setups, and Awwtomation MCP suits business teams that want maintained connectors for tools like Shopify, HubSpot and GA4 in Claude or ChatGPT."
  - q: "What are the best Smithery alternatives for developers?"
    a: "Developers who published or discovered servers on Smithery should use the official MCP Registry, which has a publishing CLI and an API for clients. Developers who used Smithery Connect to manage user sign-in should look at Arcade or Composio. Docker MCP Catalog suits developers who want signed server images running on their own machine."
  - q: "Is Smithery shutting down?"
    a: "Partly. On October 31, 2026, Smithery shut down its connection services, including server URLs on run.tools and server.smithery.ai, the Smithery API, Connect, Toolbox, accounts and API keys. Its CLI and SDKs are deprecated. Smithery.ai continues as a public registry that does not proxy connections, and verified listings show each vendor's direct MCP URL."
  - q: "Who owns Smithery?"
    a: "Arcade owns Smithery. Arcade announced the deal on August 5, 2026, and Smithery's site now says it is part of Arcade. Smithery's shutdown notice points users who need ready-made servers for apps like Gmail or Slack to Arcade, and it says charges on paid plans since August 5 will be refunded."
  - q: "Is there a free Smithery alternative?"
    a: "Yes. The official MCP Registry, Glama's directory, mcp.so and PulseMCP are free to browse. Docker MCP Catalog is free, though larger companies need a paid Docker Desktop plan. For hosted connections, Composio's developer tier includes 100,000 tool calls a month, Arcade includes 2,000, and Awwtomation's free plan gives two read-only connections."
  - q: "Smithery vs Glama: what is the difference?"
    a: "Both started as MCP directories with hosting. Smithery now runs only a public registry that does not proxy connections, after ending its connection services in October 2026. Glama still offers hosting, a gateway and a chat app, and it listed over 137,000 servers in December 2026. Glama bills hosting by machine hours and egress on top of a workspace plan."
  - q: "Smithery vs Composio: which should I use?"
    a: "Use Composio if you need managed sign-in and hosted tools for an agent you build, since Smithery no longer handles connections. Composio's developer tier includes 100,000 tool calls a month, then $0.0003 per call on the $29 Pro plan. Use Smithery's registry only to discover servers and find each vendor's direct MCP URL."
  - q: "What is the difference between an MCP registry and an MCP gateway?"
    a: "A registry lists servers so people and AI clients can find them, but it does not run them or hold your credentials. A gateway hosts or proxies servers, handles sign-in and serves tools to your AI client. Smithery used to do both jobs. Since October 31, 2026, it only does the first one."
  - q: "Can I still use servers I found on Smithery?"
    a: "Yes, if the vendor runs its own server. Smithery's notice says verified listings show the vendor's direct MCP URL, such as Linear's, which you can add to your AI client yourself. Server URLs on run.tools and server.smithery.ai stopped working on October 31, 2026, so any setup that used them needs a new URL."
---

Smithery used to do two jobs. It was a directory of MCP servers, and it also ran and connected many of those servers for you. The second job ended on October 31, 2026. The directory lives on under Arcade, which bought Smithery in August 2026.

So a Smithery alternative is now either a place to find servers or a place to run them. This guide covers both, starting with exactly what changed.

*Checked on each vendor's public pages and docs on December 6, 2026.*

## Why teams look for Smithery alternatives

Most teams are replacing Smithery because it shut down its connection services on October 31, 2026, according to its own notice.

What stopped working that day:

- Server URLs on run.tools and server.smithery.ai
- The Smithery API, Connect and Toolbox
- Smithery accounts and API keys
- The CLI and SDKs, which are now marked deprecated

What still works is smithery.ai as a public registry that no longer proxies traffic. Verified listings show each vendor's own MCP URL, such as Linear's at mcp.linear.app/mcp.

Three other reasons come up:

- **A new owner.** Smithery is now part of Arcade. Its notice points people who want ready-made servers for apps like Gmail or Slack to Arcade. It also says charges on paid plans since August 5 will be refunded.
- **User sign-in needs a new home.** Teams that used Smithery to manage connections for their own users had to pick a replacement before the deadline.
- **Vetting is still on you.** Directories list many community servers, and a listing is not a security review.

## Smithery alternatives compared

The alternatives split into directories that help you find servers and platforms that run them for you. A few do a little of both.

| Tool | Best for | Starting price | How it charges | Hosted or self-hosted |
|---|---|---|---|---|
| Awwtomation MCP | Business tools in Claude or ChatGPT | Free; paid from $39/mo | Flat plan; tool calls not metered | Hosted gateway |
| Arcade | Managed tools with per-user sign-in | Free; Team $25/mo plus usage | $0.01 per tool call | Hosted; VPC or air-gapped on Enterprise |
| Official MCP Registry | A neutral index for publishing and discovery | Free | Free | Metadata only; hosts no servers |
| Glama | The largest directory, plus hosting | Free to browse | Hosting by machine hours and egress | Directory plus optional hosting |
| Docker MCP Catalog | Signed servers on your own machine | Free catalog | Docker Desktop is paid for larger firms | Local containers plus some remote servers |
| Composio | Agent developers who need managed auth | Free; Pro $29/mo | $0.0003 per call above 100,000 | Hosted |
| Pipedream MCP | Free hosted MCP for personal use | Free for personal use | Credits plus external users for apps | Hosted; offline since December 4, 2026 |
| mcp.so | Quick, free browsing | Free | Free | Directory only |

## The best Smithery alternatives

The best Smithery alternatives are Awwtomation MCP, Arcade, the official MCP Registry, Glama, Docker MCP Catalog, Composio, Pipedream MCP and mcp.so. Each one covers part of what Smithery used to do.

### Awwtomation MCP: best for business teams

Awwtomation hosts MCP servers for 320+ business tools and serves every connection from one hosted MCP URL. Where Smithery listed many publishers' servers for the same app, Awwtomation runs one maintained connector per tool, so nobody has to vet community builds.

- **Best for:** marketers, operators and agencies who want AI clients working in tools like Shopify, HubSpot, Meta Ads and GA4.
- **Pricing:** Free ($0, read-only, 2 connections), Starter $39/mo, Studio $89/mo, Scale $199/mo and Enterprise from $600/mo, with no metering of tool calls. See [Awwtomation pricing](/pricing/).
- **Works with:** Claude, ChatGPT, Cursor, Codex and other [AI clients that support remote MCP](/ai-clients/) over Streamable HTTP.
- **Limits:** it is not a registry, so you cannot publish your own server there. The catalog is much smaller than Smithery's directory, and it is not an agent SDK.

Full breakdown: [Awwtomation vs Smithery](/compare/awwtomation-vs-smithery/).

### Arcade: best managed replacement for Smithery Connect

Arcade now owns Smithery and runs an actions runtime for AI agents. It handles OAuth and user tokens, offers 7,500+ tools across 81 MCP servers and works with Cursor, VS Code, Claude Desktop or any MCP client.

- **Best for:** developers who used Smithery to manage sign-in for their own users, or who want ready-made servers for apps like Gmail and Slack.
- **Pricing:** Free includes 2,000 tool calls a month. Team is $25/mo plus $0.01 per call. Enterprise adds SSO, audit logs, private registry access and VPC or air-gapped deployment.
- **Limits:** per-call pricing adds up, and it is built for developers rather than business users.

### Official MCP Registry: best neutral index for developers

The official registry is a community-driven project under the Model Context Protocol organization. Its README describes it as like an app store for MCP servers. It stores metadata such as names, versions and remote URLs, and authors publish with the mcp-publisher CLI.

- **Best for:** server authors who want one neutral place to publish, and client builders who pull server data through an API.
- **Pricing:** free.
- **Limits:** it is still a preview, and the README warns that breaking changes or data resets may occur. The API has been frozen at v0.1 since October 2025. It does not host servers or handle sign-in.

### Glama: best for the largest directory plus hosting

Glama listed 137,850 MCP servers on December 6, 2026, the largest count we found. It also offers MCP hosting, a gateway, an inspector, a directory API and a chat app with MCP built in.

- **Best for:** developers who want the widest search, and teams that want hosting next to discovery.
- **Pricing:** browsing is free. Hosting is billed on top of a workspace plan and metered by machine hours and egress, with rates shown only inside your workspace.
- **Limits:** most listings are third-party, so quality varies, and hosting prices are not public.

### Docker MCP Catalog: best for signed servers on your machine

Docker's catalog offers 300+ MCP servers. Docker builds and signs every local server in it, and it also lists remote servers for services like GitHub, Notion and Linear. You add servers through the MCP Toolkit in Docker Desktop, and teams can build custom catalogs with the CLI.

- **Best for:** developers and security teams who want isolated, signed images and an approved list.
- **Pricing:** the catalog is free. Docker Desktop is free for personal use, education and small businesses with fewer than 250 employees and under $10 million in revenue. Larger firms need a paid plan.
- **Limits:** you need Docker installed, and you look after updates for local servers yourself.

### Composio: best for agent developers who need managed auth

Composio gives developers SDKs, managed sign-in and hosted MCP across 2,000+ apps. It also supports custom MCP servers and says it is SOC 2 Type II compliant.

- **Best for:** developers who used Smithery Connect inside their own agent.
- **Pricing:** Hobby is free with 100,000 tool calls a month. Pro is $29/mo, then $0.0003 per call. Its team product has a free plan for up to 3 members with 10,000 calls a month.
- **Limits:** usage-based above the allowance, and code first.

More options: [Composio alternatives](/alternatives/composio/).

### Pipedream MCP: best free hosted MCP, once it returns

Pipedream's hosted MCP servers cover 3,000+ apps and APIs with 10,000+ pre-built tools, and anyone can use them for free for personal use. Developers can embed the same servers in their own apps through Connect.

- **Best for:** individuals who want free hosted MCP across many apps.
- **Pricing:** free for personal use. Connect bills credits plus each unique external user.
- **Limits:** Pipedream took its service offline on December 4, 2026 during a security investigation, with no restore date by December 6. Its separate Workflows product shuts down on March 31, 2027, though MCP and Connect continue.

### mcp.so: best for quick, free browsing

mcp.so calls itself an independent community directory, not the official MCP Registry. On December 6, 2026 it listed 21,090 servers, including 1,762 remote ones, with setup guides for each.

- **Best for:** casual browsing, and submitting your own server for review.
- **Pricing:** free.
- **Limits:** it lists servers but does not host them or handle sign-in, and quality depends on each submitter.

PulseMCP is a similar free directory, with about 21,000 servers and daily updates, though new submissions were paused in December 2026.

## Smithery alternatives for developers

For developers, the best Smithery alternatives are the official MCP Registry for publishing and Glama or mcp.so for search. For managed sign-in, use Arcade or Composio, and for local servers, use Docker MCP Catalog.

| If you used Smithery to | Use instead | Why |
|---|---|---|
| Publish your server | Official MCP Registry | Neutral index with a publishing CLI |
| Search for servers | Glama, mcp.so or PulseMCP | Large directories; Glama has a directory API |
| Connect users through Smithery Connect | Arcade or Composio | Managed OAuth and per-user credentials |
| Install servers automatically | Docker MCP Toolkit | Adds catalog servers to profiles from Docker Desktop |
| Reach a vendor's own server | The vendor's direct MCP URL | Many vendors now host official servers |

If you relied on Smithery's CLI for setup, the closest replacement is Docker's MCP Toolkit, which adds catalog servers to profiles from Docker Desktop. Clients and scripts can also read the official registry's API to list servers. Remote servers need no install at all: you add the URL to your AI client and sign in.

Developers who work against business APIs in Claude Code or Cursor can also use Awwtomation. Each connected provider gets helper tools to search its tools, describe them and run raw operations, so the full provider API stays reachable beyond the curated set.

## Smithery alternatives for business teams

Business teams rarely need a registry. They need maintained connectors for the tools they already pay for, with sign-in and permissions handled for them.

- **Awwtomation MCP** covers business tools with read-only defaults. An owner or admin turns on write actions per connection, and each teammate gets No access, Read, or Read and write. Workspaces keep each client or brand apart.
- **Zapier MCP** covers the most apps, with 10,000+ to choose from, and bills tasks once its free period ends on January 5, 2027.
- **A vendor's own MCP server**, when one exists, such as Linear's. You add it to your AI client yourself and manage each sign-in separately.
- **Composio's team product** suits a small group, with a free plan for up to 3 members.

For these teams, a maintained connector matters more than a long list, because an abandoned server can stall daily work. Our guide to [MCP security best practices](/blog/mcp-security-best-practices/) covers what to check before you connect business data.

## How to choose a Smithery alternative

First decide whether you need to find servers or have them run for you, then pick the tool that matches.

- **To find servers:** the official MCP Registry for a neutral source, Glama for the biggest search, mcp.so for a quick look, or Smithery's registry, still online.
- **To run servers for business tools:** Awwtomation, with no code and flat pricing.
- **To run servers inside your own agent:** Arcade for per-user auth, or Composio for the largest free tier.
- **To run servers locally:** Docker MCP Catalog.

Before you switch, ask four questions of any option:

1. Who maintains each server when the provider's API changes?
2. Where are credentials stored, and do they ever reach the AI client?
3. Is pricing flat, per call or per seat?
4. Can you keep a connection read-only, or limit writes per person?

You can mix tools. An AI client can load several MCP servers, so one team might use Awwtomation for Shopify, Klaviyo and GA4 and a vendor's own server for a developer tool. For a deeper look at directories, read our [MCP server directory comparison](/blog/mcp-server-directory-comparison/), or browse the [Awwtomation MCP server catalog](/mcp-servers/).

## Sources

- Smithery notice on the October 31, 2026 shutdown: [smithery.ai/future](https://smithery.ai/future)
- Smithery homepage (part of Arcade): [smithery.ai](https://smithery.ai)
- Arcade announcement, August 5, 2026: [arcade.dev/blog/smithery-joins-arcade](https://www.arcade.dev/blog/smithery-joins-arcade/)
- Arcade pricing: [arcade.dev/pricing](https://www.arcade.dev/pricing)
- Arcade docs: [docs.arcade.dev](https://docs.arcade.dev/en/home)
- Official MCP Registry README: [github.com/modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry)
- Glama MCP directory: [glama.ai/mcp/servers](https://glama.ai/mcp/servers)
- Glama MCP hosting: [glama.ai/mcp/hosting](https://glama.ai/mcp/hosting)
- Docker MCP Catalog docs: [docs.docker.com](https://docs.docker.com/ai/mcp-catalog-and-toolkit/catalog/)
- Docker Desktop license terms: [docs.docker.com](https://docs.docker.com/subscription-billing/desktop-license/)
- Composio Platform pricing: [composio.dev/pricing/platform](https://composio.dev/pricing/platform)
- Composio team product pricing: [composio.dev/pricing](https://composio.dev/pricing)
- Composio homepage: [composio.dev](https://composio.dev)
- Pipedream MCP docs: [pipedream.com/docs/connect/mcp](https://pipedream.com/docs/connect/mcp)
- Pipedream status page: [status.pipedream.com](https://status.pipedream.com/)
- Pipedream Workflows notice: [pipedream.com/docs/workflows](https://pipedream.com/docs/workflows)
- mcp.so: [mcp.so](https://mcp.so)
- PulseMCP directory: [pulsemcp.com/servers](https://www.pulsemcp.com/servers)
- Zapier MCP overview: [docs.zapier.com/mcp/home](https://docs.zapier.com/mcp/home)

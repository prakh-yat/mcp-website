---
title: "Awwtomation vs Smithery: Hosted MCP or Registry? (2026)"
description: "Awwtomation vs Smithery: Smithery is now an Arcade-owned registry after its proxy shut down. See what changed, Smithery vs Composio, and what to use now."
h1: "Awwtomation vs Smithery: What Changed and Which to Use"
slug: "/compare/awwtomation-vs-smithery/"
category: "Comparison"
competitor: "Smithery"
primary_keyword: "awwtomation vs smithery"
secondary_keywords: ["smithery vs composio", "smithery mcp", "smithery registry", "smithery alternative", "smithery ai"]
date: "2026-12-06"
updated: "2026-12-06"
summary: "Smithery is now a public MCP registry owned by Arcade. On October 31, 2026 it shut down its proxy, managed connections, API and accounts, so it no longer hosts or proxies MCP servers. Use Smithery to find servers. Use Awwtomation if you want business tools hosted behind one URL with a flat price."
faq:
  - q: "What is Smithery MCP?"
    a: "Smithery is an MCP registry at smithery.ai, now part of Arcade.dev. It used to list, host and proxy MCP servers, with managed OAuth, a CLI and SDKs for developers. Since October 31, 2026 it has been a public, non-proxied registry. You browse servers there, then connect to each server's own URL."
  - q: "Is the Smithery registry still available?"
    a: "Yes. Smithery says it will remain a public, non-proxied MCP registry powered by Arcade.dev, and that pages for a curated set of verified servers will show direct MCP URLs. In December 2026 its servers page listed 215 servers, including Arcade toolkits for apps such as Airtable, Asana and Attio."
  - q: "What happened to Smithery's hosted servers and connections?"
    a: "Smithery shut down its connection management on October 31, 2026. That covers server URLs on run.tools and server.smithery.ai, the Smithery API, Connect and Toolbox, plus Smithery accounts and API keys. Its CLI and SDKs are marked deprecated. Smithery says it refunded every charge since August 5, 2026 and cancelled subscriptions."
  - q: "Smithery vs Composio: what is the difference?"
    a: "Smithery is now a directory where you find MCP servers. It no longer hosts them or manages sign-in. Composio is a developer platform that runs tools and handles OAuth for 2,000+ apps, with a free Hobby plan of 100,000 tool calls a month and a Pro plan at $29 a month plus usage."
  - q: "Who owns Smithery?"
    a: "Arcade.dev owns Smithery. Arcade announced the acquisition on August 5, 2026, and a Smithery co-founder joined the Arcade team. Smithery's site now says it is part of Arcade and links to Arcade sign-up and docs. Arcade sells an enterprise MCP gateway and runtime with 8,000+ tools."
  - q: "What should I use now that Smithery connections are gone?"
    a: "Smithery tells anyone who used a server through a Smithery URL to switch to the vendor's official MCP URL, and it points to Arcade for ready-made servers such as Gmail or Slack. For business tools such as Shopify, Klaviyo, Google Ads or Xero, Awwtomation hosts them behind one URL. Developers who manage sign-in for their own users can look at Arcade or Composio."
  - q: "Are MCP servers listed on Smithery safe?"
    a: "Treat each one as third-party software. Check who publishes it, what it can read or write, and how it signs in before you connect business data. Smithery's old hosting had one serious flaw: GitGuardian found a path traversal bug in its build process in June 2025, and Smithery fixed it by June 15, 2025."
  - q: "Can I use Awwtomation with servers I found on Smithery?"
    a: "Yes. Most AI clients accept several MCP servers, so you can add Awwtomation for business tools and add other servers you found on Smithery by their own URLs. Each server keeps its own sign-in and permissions. Awwtomation needs a client that supports remote MCP over Streamable HTTP with OAuth sign-in."
---

Smithery is not the product it was in early 2026. Arcade.dev bought it in August, and on October 31 it switched off the proxy and managed connections that developers used to reach servers. This page covers what Smithery is now, how it compares with Awwtomation, and how it compares with Composio.

*Smithery details checked against its public site and Arcade's announcements, December 2026.*

## Awwtomation vs Smithery at a glance

Smithery now helps you find MCP servers, while Awwtomation hosts MCP servers for business tools that you connect to.

| Feature | Awwtomation | Smithery |
|---|---|---|
| What it is | Hosted MCP servers for business tools | Public MCP registry, part of Arcade.dev |
| Hosts or proxies MCP connections | Yes, through one hosted MCP URL | No, since October 31, 2026 |
| Catalog | 400+ business tools | 215 servers listed in December 2026 |
| Who runs the servers | Awwtomation | Each listed publisher, including Arcade |
| Accounts and API keys | Awwtomation account with Google or email sign-in | Smithery accounts and API keys shut down |
| CLI and SDKs | Not needed | Marked deprecated |
| Paid plans | Rare $39 to Legendary $199 a month, Enterprise from $600 | None, and charges since August 5, 2026 were refunded |
| Tool call billing | Never metered | Set by whoever hosts each server |
| Credentials | Encrypted with AES-256-GCM, never passed to the AI client | Held by each server you connect to |
| Several accounts of one tool | One connection per account, grouped in workspaces | Depends on each server |
| Read and write control | Read-only until an admin allows writes per connection | Depends on each server |
| Team access | No access, Read, or Read and write per teammate | Not applicable |
| Best for | Business teams working in AI clients | Finding MCP servers and their URLs |

## What is Smithery?

Smithery is an MCP registry at smithery.ai. It began as a place to list, host and connect MCP servers, with managed OAuth, a CLI and SDKs for developers. Arcade.dev acquired it on August 5, 2026.

On October 31, 2026, Smithery shut down its proxy, managed identity, hosted server URLs, API, accounts and API keys. It now remains a public, non-proxied registry powered by Arcade. Smithery says verified server pages will show direct MCP URLs.

## What changed at Smithery on October 31, 2026

The Smithery registry is still online, but Smithery no longer hosts, proxies or signs you in to MCP servers.

| Smithery service | Before October 31, 2026 | Now |
|---|---|---|
| Registry of MCP servers | Yes | Yes, public and non-proxied |
| Hosted server URLs on run.tools and server.smithery.ai | Yes | Shut down |
| Managed connections (Connect) and the Smithery API | Yes | Shut down |
| Toolbox | Yes | Shut down |
| Smithery accounts and API keys | Yes | Shut down |
| CLI and SDKs | Yes | Marked deprecated |
| Paid plans | Hobby free, Pay as you Go from $10 a month (September 2026) | Cancelled, with charges since August 5, 2026 refunded |

Smithery's advice is direct. If you used a server through a Smithery URL, switch to the vendor's official MCP URL, which each server's page on smithery.ai lists. For ready-made servers such as Gmail or Slack, it points to Arcade.

If you managed connections for your own users, you need a replacement. Smithery offers to help you pick one, even if it is not Arcade.

## Pricing compared

Smithery no longer charges anything because it no longer hosts anything, while Awwtomation charges a flat monthly fee and never meters tool calls.

Before the shutdown, Smithery billed by usage. As of September 2026, its Hobby plan was free with 50,000 RPCs a month. Pay as you Go cost $10 a month, then $0.10 per 1,000 RPCs past the included credit.

Smithery now says it refunded every charge since August 5, 2026 and cancelled subscriptions.

Browsing the registry is free. The real cost now sits with whoever hosts each server you pick. Arcade, for example, offers a Free plan with 2,000 tool calls a month and a Team plan at $25 a month, with tool calls at $0.01 each.

### Awwtomation pricing

| Plan | Price a month | Workspaces | Connections | Members | Usage history |
|---|---|---|---|---|---|
| Common | $0 | 1 | 2 | 1 | 7 days |
| Rare | $39 | 3 | 15 | 2 | 90 days |
| Epic | $89 | 10 | 60 | 8 | 180 days |
| Legendary | $199 | 25 | 150 | 20 | 1 year |
| Enterprise | From $600 | Custom | Custom | Custom | Custom |

Common is read-only, and write actions start on Rare. Tool calls are never metered, billed or capped on any plan.

Extra connections cost $4 a month and extra workspaces $12. Annual billing gives 2 months free, and the 14-day Epic trial needs no card. The [Awwtomation pricing page](/pricing/) lists every limit.

## Integrations and tool coverage

Smithery lists servers for many kinds of tools, while Awwtomation hosts 400+ business tools behind one URL.

The registry has shrunk. Smithery's homepage claimed 23,519+ MCPs in September 2026, and in December 2026 its servers page listed 215.

The list includes Arcade toolkits for apps such as Airtable, Asana and Attio, plus servers such as Upstash's Context7. Quality and upkeep depend on each publisher.

Awwtomation covers 400+ business tools across ecommerce, advertising, analytics and SEO, payments and finance, CRM, email and SMS, support, ops and projects, and content and social. Every plan includes every integration, with one hosted server per provider.

A curated tool set loads by default. The rest of each provider's API stays reachable through on-demand tool search, so the model loads only what a task needs.

Each connected provider also gets search, describe, raw operation and connection profile helper tools. See the full list in the [Awwtomation MCP server catalog](/mcp-servers/).

## Security, permissions and team access

With a registry, security depends on every server you choose. With Awwtomation, one provider holds the credentials and sets the permissions.

Registries list servers from many publishers, so vetting is your job. Before you connect business data, check who publishes a server, which scopes it asks for, and whether it can write. Our guide to [MCP security best practices](/blog/mcp-security-best-practices/) has a checklist.

Smithery's own hosting had one serious incident. In June 2025, GitGuardian found a path traversal bug in Smithery's Docker build process. It exposed a fly.io token with access to an organization of 3,243 apps.

Smithery shipped a full fix on June 15, 2025, and GitGuardian found no evidence of exploitation. That hosting has since shut down.

**Awwtomation:**

- Provider credentials are encrypted at rest with AES-256-GCM and never passed to the AI client.
- Clients sign in with OAuth 2.1 and PKCE, and you tick which connections each client may reach. There are no personal access tokens to paste.
- Every connection starts read-only until an owner or admin allows writes for it. Each teammate gets No access, Read, or Read and write per connection.
- Once writes are on, they run when the model calls them. There is no approval step.
- Legendary and Enterprise add an IP allowlist. SSO is on request for Enterprise, and no SOC 2 report is claimed.

The [Awwtomation security overview](/legal/security-overview/) covers the rest.

## Where Smithery is the better choice

Smithery is the better choice when you are looking for a server, not a host.

- **Discovery.** One free place to browse MCP servers from many publishers.
- **Direct URLs.** Verified server pages are set to show direct MCP URLs, so you connect straight to each server.
- **Arcade toolkits.** If you plan to use Arcade, the registry lists its toolkits.
- **Beyond business tools.** Developer and docs servers such as Context7 sit outside Awwtomation's catalog.
- **No cost to browse.** You only pay whoever hosts the server you pick.

For more registries and hosts, see [Smithery alternatives](/alternatives/smithery/).

## Where Awwtomation is the better choice

Awwtomation is the better choice when you need a hosted URL that works today for business tools.

- **Hosting.** This is the part Smithery shut down. With Awwtomation there is nothing to deploy, host or keep running.
- **One URL for 400+ business tools.** No hunting for a separate server for each app.
- **Client work.** Workspaces per client or brand keep connections and usage data apart.
- **Write control.** Connections start read-only, and writes are switched on per connection and per teammate.
- **Flat price.** Tool calls are never metered.
- **Credential isolation.** Credentials are encrypted and never reach the AI client.

Awwtomation is not an open registry, and you cannot publish your own server to it. Its catalog is far smaller than Composio's or Arcade's, and it is a newer brand with less third-party validation.

## Smithery vs Composio

Smithery is now a place to find MCP servers, while Composio is a platform that runs tools and handles sign-in for AI agents.

| | Smithery | Composio |
|---|---|---|
| What it is | Public MCP registry | Tool and auth platform for agents |
| Runs tool calls | No | Yes |
| Manages OAuth for your users | No, since October 31, 2026 | Yes, with unlimited connected accounts |
| Catalog | 215 listed servers (December 2026) | 2,000+ apps |
| Developer tools | CLI and SDKs deprecated | Python and TypeScript SDKs, REST API and MCP |
| Pricing | Free to browse | Hobby free with 100,000 tool calls a month, Pro $29 a month plus usage |

Before October 2026, the two overlapped more, since both offered managed connections for developers. If you relied on Smithery Connect to manage OAuth for your users, Composio and Arcade are the obvious candidates to replace it.

Awwtomation is not one of them, since it does not embed sign-in in other products. Our [Awwtomation vs Composio comparison](/compare/awwtomation-vs-composio/) covers Composio's pricing in depth.

## Moving from Smithery to Awwtomation

If a client config still points at a Smithery URL, it stopped working on October 31, 2026, so start there.

- Find every client config that used run.tools or server.smithery.ai URLs.
- For business tools, check the Awwtomation catalog. For other servers, use the vendor's official MCP URL.
- Start the 14-day Epic trial. No card is needed.
- Connect each provider account once. Two Shopify stores means two connections.
- Add the hosted MCP URL to your client and tick the connections it may reach. The [setup guides](/setup-guides/) cover each AI client.
- Keep the Smithery registry bookmarked for finding new servers.

## Sources

Competitor facts on this page come from these pages, checked in December 2026 unless marked otherwise.

- [Smithery homepage](https://smithery.ai): part of Arcade, shutdown notice
- [Smithery: what is changing](https://smithery.ai/future): October 31, 2026 shutdown, what remains, refunds
- [Smithery servers](https://smithery.ai/servers): 215 listed servers
- [Smithery pricing](https://smithery.ai/pricing): Hobby and Pay as you Go plans, as of September 2026 (page since removed)
- [Arcade acquires Smithery](https://www.arcade.dev/blog/smithery-joins-arcade/): announced August 5, 2026
- [Arcade homepage](https://www.arcade.dev): MCP gateway and runtime, 8,000+ tools
- [Arcade pricing](https://www.arcade.dev/pricing): Free and Team plans
- [GitGuardian, Breaking MCP Server Hosting](https://blog.gitguardian.com/breaking-mcp-server-hosting/): June 2025 path traversal flaw
- [Composio Platform pricing](https://composio.dev/pricing/platform): Hobby and Pro plans
- [Composio homepage](https://composio.dev): 2,000+ apps
- [Composio providers](https://docs.composio.dev/docs/providers): SDK languages
- [Composio MCP quickstart](https://docs.composio.dev/docs/mcp-quickstart): MCP server URLs and REST API

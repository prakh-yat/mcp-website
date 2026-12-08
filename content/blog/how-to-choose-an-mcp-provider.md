---
title: "MCP Server Provider Checklist: How to Choose One in 2026"
description: "How to choose an MCP server provider: a buyer checklist for hosted and managed MCP servers, covering credentials, billing, accounts, clients and logs."
h1: "How Do You Choose an MCP Server Provider?"
slug: "/blog/how-to-choose-an-mcp-provider/"
category: "Buyer guide"
primary_keyword: "mcp server provider"
secondary_keywords: ["how to choose an mcp provider", "hosted mcp server", "managed mcp server", "mcp provider", "best mcp gateway", "mcp service providers comparison"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "Choose an MCP server provider by testing how it stores and revokes credentials, how much of each tool's API it exposes, how it bills, whether it handles multiple accounts, which clients and MCP revisions it supports, how writes are controlled, and what it logs. Test it on a free plan or trial with read-only tools first."
faq:
  - q: "What is an MCP server provider?"
    a: "An MCP server provider hosts MCP servers so you do not have to run them. You connect your tool accounts with the provider once, then add its URL to an AI client such as Claude or ChatGPT. The provider handles sign-in, credential storage, uptime and changes to each tool's API."
  - q: "What is the difference between a hosted and a managed MCP server?"
    a: "The terms overlap. A hosted MCP server runs on someone else's infrastructure at a URL you connect to. Managed usually adds operations on top: the provider handles credentials, updates, monitoring and access control for you. Self-hosting is the alternative, where your team runs the server and owns all of that work."
  - q: "What is an MCP gateway?"
    a: "An MCP gateway sits between AI clients and many MCP servers or APIs and exposes them through one endpoint. It usually adds central sign-in, access rules per user and tool, and logging. Some gateways host the servers too, while others only route traffic to servers you run, so check which kind you are buying."
  - q: "Should I use a vendor's official MCP server instead of a provider?"
    a: "Often, yes, if you only need that one tool. Official servers come from the company that owns the API, so tool coverage and fixes follow the product closely. A provider makes more sense when you need many tools behind one URL, several accounts of the same tool, or one place to control team access."
  - q: "How do MCP providers charge?"
    a: "Billing units vary. Some count tool calls, some count tasks from an automation plan, some count requests, and some charge flat plans by connections, seats or workspaces. Model your real usage before you choose, including failed calls and calls that list tools, because providers treat those differently. Flat plans are the easiest to forecast."
  - q: "Is a hosted MCP server safe for business data?"
    a: "It can be, if the provider encrypts stored credentials, never passes them to the AI client, uses OAuth 2.1 with PKCE, and lets you revoke access quickly. Ask what it logs, how long it keeps logs, and which subprocessors touch your data. Start with read-only access and add writes per connection."
  - q: "Do I need a SOC 2 report from an MCP provider?"
    a: "It depends on your buyers and your security team. Many companies ask vendors that touch customer data for a SOC 2 report, a data processing agreement and a subprocessor list. If a provider has no SOC 2 report, ask what controls it can document instead, and keep its access read-only until review is done."
  - q: "Which MCP hosting provider is best for production?"
    a: "The one that passes your checklist on the clients and tools you actually use. For production, weight revocation, audit logs, access per teammate, write controls and billing you can forecast above catalog size. Run a real task on a trial, try revoking access mid-session, and read the logs before you commit."
---
Picking an MCP server provider is mostly a trust decision. The provider holds tokens for your store, ad accounts or books, and your AI client acts through it.

Feature lists rarely show how a provider behaves when a token leaks, a teammate leaves or an API changes. This checklist does, and it gives you the questions to ask before you connect anything that matters.

*Competitor billing and product details checked against public pricing pages and docs, December 2026, unless another month is given.*

## What does an MCP server provider do?

An MCP server provider runs MCP servers for you, so your AI client can use business tools through a URL instead of servers you build and host.

`AI client -> provider's MCP URL -> provider's servers -> tool APIs such as Shopify, Stripe or HubSpot`

You will see three labels. Hosted means the servers run on the provider's infrastructure. Managed adds the operations work, such as credentials, updates and access control.

A gateway puts many servers behind one endpoint, and it may or may not host them. Most providers blend all three, so judge what they do rather than the label.

If you need one tool and its maker ships an official server, you may not need a provider at all. Stripe, HubSpot and Microsoft Advertising all publish their own.

## What types of MCP providers are there?

MCP providers fall into six broad types, and the right one depends on whether you need breadth, control or one vendor's depth.

| Type | What you get | Watch for |
|---|---|---|
| Vendor's official server | One tool, built by its maker | One tool and often one account per connector |
| Hosted catalog of business tools | Many tools behind one URL, credentials managed for you | Catalog gaps and how deep each tool goes |
| Automation platform with MCP | MCP access to an existing app catalog and its actions | Billing tied to tasks or calls |
| Registry with hosting | Discovery of many community servers, some hosted | Quality varies from server to server |
| Enterprise gateway | Policy, routing and audit across servers you choose | Setup effort and price |
| Self-hosted | Full control on your own infrastructure | You own OAuth, uptime and API changes |

For specific matchups, see the comparisons with [Zapier MCP](/compare/awwtomation-vs-zapier-mcp/), [Composio](/compare/awwtomation-vs-composio/), [Pipedream](/compare/awwtomation-vs-pipedream/), [Smithery](/compare/awwtomation-vs-smithery/) and [MintMCP](/compare/awwtomation-vs-mintmcp/).

## The MCP provider checklist

A good MCP provider checklist covers nine areas: credentials, coverage, billing, accounts, clients, writes, logs, compliance and API changes.

### How does it store and revoke credentials?

Provider tokens should be encrypted at rest and should never reach the AI client. Ask where they live and who at the provider can read them.

Then test revocation. You should be able to cut off one client, one teammate or one connection without breaking the rest, and the change should apply on the next request.

Vendor servers set a useful bar. Stripe's MCP server lists each OAuth session in your user settings with a Revoke access option, lets admins revoke other users' sessions, and expires refresh tokens after 14 days.

### How much of each tool's API does it expose?

Catalog size says little until you know how deep each tool goes. A provider with hundreds of shallow integrations can still fail the one task you care about.

Some providers ship a fixed list of hand-written tools. Others add a few generic tools that reach the whole API, which is the route Stripe's own server takes with its search, details, read and write tools.

The trade-off is context. Loading hundreds of tools crowds the model's context window and muddles tool choice, so ask how the provider keeps the default list small while still reaching the rest.

Test depth with tasks you run every week, such as:

> List every Stripe refund over $200 from last month, with the reason and the customer's email.

> Show each active Google Ads campaign's daily budget and which ones hit it yesterday.

### What is the billing unit?

Find out what the provider counts, because the unit shapes your bill more than the headline price.

| Provider | What it counts | Detail |
|---|---|---|
| Zapier MCP | Tasks from your Zapier plan | Successful tool calls use no tasks until January 5, 2027, then 1 task each. Failed calls and listing tools are free |
| Composio | Tool calls | Composio for You, its product for AI clients, includes 10,000 calls a month free. Its Standard plan, listed as coming soon at $18 per seat, charges $0.005 per call past 10,000 per seat. The developer Platform includes 100,000 calls, then $0.0003 each on Pro |
| Smithery | Nothing now | Shut down its hosted connections, API and accounts on October 31, 2026, and now runs only as a registry |
| Flat-priced providers | Connections, seats or workspaces | Heavy use does not raise the bill |

Price a normal week, not a demo. Count the calls one real task takes, including retries, then multiply by your team's usage.

### Can it handle multiple accounts of the same tool?

If you run several stores, brands or clients, the provider should keep each account as its own connection and let the model pick one per call.

Ask how accounts are named, whether teammates can be limited to some of them, and how extra accounts are priced. The [guide to running multiple accounts through one MCP server](/blog/multiple-accounts-one-mcp/) covers the patterns.

### Which clients, transports and MCP revisions does it support?

A provider should support remote MCP over Streamable HTTP with OAuth sign-in, because Claude, ChatGPT, Cursor and Codex all accept it.

- **SSE-only servers are a red flag.** Streamable HTTP replaced that transport in 2025, and the 2026-07-28 revision marks it deprecated.
- **Ask which revision it negotiates.** The 2026-07-28 revision is stateless and changes client registration, and not every server or client has moved to it.
- **Check client registration.** Claude recommends Client ID Metadata Documents (CIMD) and also offers Dynamic Client Registration (DCR). A server with neither makes you register an OAuth app yourself.

### How are write actions controlled?

Every connection should start read-only, with a clear rule for who can turn writes on and for which accounts.

Approval steps differ a lot. Stripe's MCP server asks for human confirmation in the Dashboard before refunds and before it sends or transfers money, and an unapproved request expires after 24 hours.

Other providers leave approval to the AI client's prompt, which a user can switch off with an always-allow setting. Also ask whether access can differ per teammate and per connection, not just per workspace.

### What does it log, and for how long?

Ask whether logs hold full request and response payloads, or only metadata such as tool name, time and status.

Payload logs help debugging but copy customer data into one more system. Metadata logs are lighter on privacy. Either way, ask how long logs are kept and who can read them.

### What compliance documents can it share?

Ask for a security overview, a data processing agreement, a subprocessor list and, if your buyers need one, a SOC 2 report.

Check sign-in options too. Single sign-on, IP allowlists and per-member roles matter more as a team grows. If a provider lacks a document, ask what it can show instead.

### How does it handle upstream API changes?

Upstream APIs change on their own schedule, and a provider should absorb that work for you.

Stripe offers a current example. From January 11, 2027, its MCP server will stop accepting full-access secret keys and non-agent restricted API keys. Ask a provider how it tracks changes like that, and how it tells you before something breaks.

## A scorecard you can copy

Use this scorecard during a trial, and mark each row Yes, No or Partial for every provider you test.

| Question | Good answer | Red flag |
|---|---|---|
| Credentials | Encrypted at rest, never sent to the AI client | Tokens pasted into client config |
| Revocation | Per client, teammate and connection, effective on the next request | Only by deleting the account |
| Coverage | Curated tools plus a path to the full API | A fixed list with no way to reach more |
| Billing | A unit you can forecast | Per-call fees you cannot estimate |
| Multiple accounts | One connection per account, with scoped access | One account per tool |
| Clients | Streamable HTTP with OAuth | SSE only, or tokens in URLs |
| Writes | Read-only start, writes per connection, approval for risky actions | Writes on by default |
| Logs | Clear contents and retention | No answer |
| Compliance | Security overview, DPA and subprocessor list in writing | Nothing in writing |

## Trade-offs no MCP provider escapes

Every MCP provider trades something away, so decide which trade-off you can live with before you compare features.

- **Breadth or depth.** Huge catalogs often go shallow per tool. Deep tools take longer to build, so those catalogs grow more slowly.
- **Convenience or control.** Hosting saves work but puts tokens with a third party. Self-hosting keeps tokens in-house and puts OAuth, uptime and API changes on your team.
- **Flat or usage pricing.** Flat plans are easy to forecast but can cost more at low use. Usage pricing starts cheap and grows with every call.
- **Speed or safety.** Approval steps slow writes down. Skipping them makes mistakes faster too.
- **New or proven.** Newer providers often move faster and price lower, but they have less third-party validation.

## How Awwtomation answers the checklist

Awwtomation is a hosted MCP provider for business tools, and here is how it answers the checklist, weak spots included.

| Checklist item | Awwtomation |
|---|---|
| Credentials | Encrypted at rest with AES-256-GCM, never passed to the AI client |
| Revocation | Removing a teammate or a connection applies on the next request, with no personal access tokens |
| Coverage | 320+ business tools, a curated tool set by default, the rest of each API through on-demand tool search |
| Billing | Flat plans from $0, with tool calls never metered, billed or capped |
| Multiple accounts | One connection per provider account, with workspaces per client or brand |
| Clients and transport | Streamable HTTP with OAuth 2.1 and PKCE, no SSE |
| MCP revision | Up to 2025-11-25, with no 2026-07-28 or CIMD support |
| Writes | Read-only by default, an owner or admin allows writes per connection, no approval step |
| Team access | No access, Read, or Read and write per teammate and connection on paid plans |
| Compliance | Security overview and subprocessor list published, no SOC 2 report, SSO only on request for Enterprise |

It is also not a workflow builder, so nothing runs on a schedule, and its catalog is smaller than Zapier's, Composio's or Pipedream's. As a newer brand, it has less third-party validation than older names.

If those gaps matter less than flat pricing and multi-account control, read the [security overview](/legal/security-overview/) and [compare plans and limits](/pricing/).

## Sources

We checked these pages in December 2026, except where a fact carries another month.

- Zapier, MCP usage and billing: https://docs.zapier.com/mcp/overview/usage
- Composio, pricing for AI clients: https://composio.dev/pricing/for-you
- Composio, Platform pricing: https://composio.dev/pricing/platform
- Smithery, what is changing: https://smithery.ai/future
- Stripe, MCP docs: https://docs.stripe.com/mcp
- HubSpot, remote MCP server docs: https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server
- Microsoft Advertising, MCP server: https://about.ads.microsoft.com/en/solutions/technology/mcp-server
- MCP specification 2026-07-28, Changelog: https://modelcontextprotocol.io/specification/2026-07-28/changelog
- MCP specification 2026-07-28, Authorization: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- Claude docs, Add an unlisted connector: https://claude.com/docs/connectors/custom/add-unlisted

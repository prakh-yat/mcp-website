---
title: "Multiple Accounts MCP Setup for Shopify Stores and Agencies"
description: "Multiple accounts MCP setup: why most connectors handle one account, and how workspaces put many Shopify stores or agency clients behind one URL."
h1: "How Do You Run Multiple Accounts Through One MCP Server?"
slug: "/blog/multiple-accounts-one-mcp/"
category: "How-to"
primary_keyword: "multiple accounts mcp"
secondary_keywords: ["multiple shopify stores mcp", "mcp for agencies", "mcp for marketing agencies", "mcp for agencies with many clients", "seo mcp for agencies"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "MCP has no built-in idea of an account, so most connectors serve whichever single account signed in. To use multiple accounts, each account needs its own connection, and the model has to pick one per tool call. Some hosted MCP providers do this with workspaces per client or brand, so several Shopify stores can sit behind one URL."
faq:
  - q: "Can I connect multiple Shopify stores to one MCP server?"
    a: "Yes, if the server treats each store as its own connection. Shopify's own connector for Claude works with the store you connect, and you can switch it to another store you own after authorizing that store. A hosted MCP server with workspaces can hold each store as a separate connection, so one AI client can reach several stores in the same chat."
  - q: "Does MCP support multiple accounts?"
    a: "The protocol has no concept of an account. Each server decides how sign-in works and what its tools accept. Many servers store one sign-in and act on that account only. Others keep several connections and let the model choose one per call, for example with a tool that lists the available connections first."
  - q: "What is an MCP workspace?"
    a: "Workspace is not a term from the MCP spec. Some hosted MCP providers use it for a group of connections, usually one per client, brand or region. Each workspace keeps its own connections and usage data, and teammates get access per workspace, so a freelancer can see one client while the agency owner sees all of them."
  - q: "Is there an MCP setup for agencies with many clients?"
    a: "Yes. Agencies need three things from an MCP setup: a separate space per client, one connection per client account, and control over which teammate and AI client can reach each one. Hosted MCP providers with workspaces cover this. Check how each provider prices extra workspaces and connections, since agencies add them quickly."
  - q: "How does the AI know which account to use?"
    a: "It reads the labels. A multi-account server can offer a tool that lists every connection the client can reach, with its workspace and name. The model matches your wording to those labels, so name workspaces the way you speak, such as Acme US, and say the account in each request."
  - q: "Can different teammates see different client accounts?"
    a: "In Awwtomation, yes, on paid plans. Each teammate gets access per workspace and is set to No access, Read, or Read and write for each connection. Each AI client also reaches only the connections ticked when it signed in. The free Common plan has one workspace and one member."
  - q: "Do I need a separate MCP URL for each store or client?"
    a: "Not with Awwtomation. Every connection in every workspace sits behind one hosted MCP URL, and each AI client reaches only the connections you tick when it signs in. With single-account connectors, you usually add one connector per vendor and switch accounts inside it, which can mean a new authorization each time."
  - q: "Does adding more accounts raise the cost per tool call?"
    a: "Not on Awwtomation. Tool calls are never metered, billed or capped on any plan, so cost depends on workspaces and connections instead. Rare at $39 a month includes 3 workspaces and 15 connections, and extra connections cost $4 a month each. Count your accounts before you pick a plan."
---
One store, one CRM and one ad account is the easy case for MCP. It gets harder when you run three Shopify stores, or an agency with twenty clients who each have their own Google Ads, Klaviyo and GA4.

At that point the question is not whether an AI client can reach Shopify. It is whether it can tell the US store from the UK store, and whether a teammate who handles one client can see the others.

*Vendor connector behavior checked against Shopify, HubSpot and OpenAI docs, December 2026.*

## Why do most MCP connectors handle one account at a time?

Most MCP connectors store a single sign-in, so every tool call runs against whichever account authorized the connection.

The protocol does not force this. MCP has no concept of an account, and each server defines its own tool inputs. A server could accept an input that names the account, and whether it does is up to whoever built it.

Vendor docs show the single-account pattern clearly:

| Connector | How it handles accounts |
|---|---|
| Shopify connector for Claude | Works with the store you connected. A switch-shop action moves to another store you own and asks you to authorize it |
| HubSpot remote MCP server | You select one HubSpot account when you authorize the connection |
| ChatGPT apps | Some apps support more than one connected account, managed under Settings > Plugins. Availability depends on the app |

Shopify adds a practical warning. If the connector keeps answering about the store you left, start a new conversation, because earlier chats can keep the earlier connection.

For one store, this design is fine. It even has an upside, since a model cannot mix up accounts it cannot see.

## Where does one account at a time break down?

Single-account connectors break down when a question spans accounts, or when many people share many accounts.

- **Comparisons.** Asking which store had the higher refund rate means asking twice, authorizing again in between, then comparing by hand.
- **Agencies.** Twenty clients with three tools each means sixty sign-ins spread across connectors and chats.
- **Access control.** A freelancer who runs one client's ads should not see the other nineteen. With per-person connectors, access depends on who signed in where, which is hard to audit.
- **Regional stores.** A US, UK and AU store share products but not orders, currency or tax.

## How do workspaces and connections work?

Multi-account MCP works by giving each provider account its own connection, grouping connections into workspaces, and serving everything from one server URL.

`AI client -> one hosted MCP URL -> workspace (client or brand) -> connection (one account) -> provider API`

| Layer | What it is | Example |
|---|---|---|
| Hosted MCP URL | The one address every AI client adds | The same URL for the whole team |
| Workspace | A group of connections for one client, brand or region | Acme US and Acme UK |
| Connection | One provider account, signed in once | The Acme US Shopify store |
| Client grant | Which connections one AI client may reach | Claude sees both stores, Cursor sees one |

The rule that matters most: one connection is one provider account. Two Shopify stores are two connections, and an agency with eight clients on three tools each needs twenty-four.

Keep one workspace per client or brand. That keeps usage data, access and names apart, and it mirrors how agencies already bill and report.

## Common multi-account setups

Most multi-account setups take one of three shapes: a brand with regional stores, an agency with client accounts, or a bookkeeper with client companies.

| Setup | Workspaces | Connections | A typical question |
|---|---|---|---|
| A brand with US, UK and AU stores | 3, one per region | Each region's Shopify store, ads and email | Which region grew fastest last month? |
| An agency with 8 clients on 3 tools | 8, one per client | 24 | Which clients are over their ad budget this week? |
| A bookkeeper with 12 client companies | 12, one per client | 12 QuickBooks or Xero accounts | Which clients have invoices more than 60 days late? |

In each case the workspace is the unit people think in. It should carry the name people use, because that name ends up in prompts.

## How does the model pick the right account?

The model picks an account by reading the list of connections it can reach and matching your wording to their names.

A multi-account server needs a discovery tool for that list, showing each connection's workspace, provider and label. When two connections share a provider, each tool call then has to say which one it targets.

A question that spans accounts becomes the same tool called once per account:

`Your question -> list of connections -> one call per matching account -> one combined answer`

Good prompts make that easy:

> List the connections you can reach, grouped by workspace.

> Compare last week's orders and refund rate for the Acme US store and the Acme UK store.

> In the Acme UK workspace only, show Klaviyo flows that earned less than $100 in the past 30 days.

Names do most of the work. Labels like Store 2 or Client B give the model nothing to match, so name workspaces the way people say them in a prompt.

## How Awwtomation handles multiple accounts

Awwtomation keeps every provider account as its own connection inside a workspace, and serves all of them from one hosted MCP URL.

- Create a workspace per client or brand, each with separate connections and usage data.
- Connect each provider account once, so two stores on the [Shopify MCP server](/mcp-servers/shopify/) are two connections.
- When an AI client signs in, you tick which connections it may reach. A `list_connections` tool shows the model what it was granted.
- On paid plans, each teammate gets access per workspace and is set to No access, Read, or Read and write per connection.
- Every connection starts read-only. An owner or admin turns on Allow write actions per connection, and the free Common plan stays read-only.
- Removing a teammate or a connection takes effect on the next request.

There are two limits to weigh. Once writes are allowed, they run when the model calls them, with no approval step. And Free has one workspace and one member, so multi-client setups start on a paid plan.

Provider credentials are encrypted at rest with AES-256-GCM and never passed to the AI client. The [security overview](/legal/security-overview/) has the detail.

## MCP for agencies

For agencies, MCP works best with one workspace per client, read-only access by default, and teammates limited to the clients they serve.

- **Keep clients apart.** An AI client reaches only the workspaces and connections you granted it, so a setup for one client cannot wander into another.
- **Split reporting from changes.** Leave reporting connections read-only, and allow writes only where someone owns the result.
- **Match the usual stack.** SEO and marketing agencies tend to need the same tools per client, such as GA4, Search Console, an ad account and an email platform.
- **Name things the way the team talks.** Client names on workspaces make prompts like the ones above work on the first try.

The [MCP for agencies page](/industries/agencies/) walks through agency setups in more depth.

## Common mistakes with multiple accounts

Most mix-ups with multiple accounts come from vague names, broad grants and write access left on where nobody needs it.

- **Generic labels.** Store 2 and Client B force the model to guess. Use the names your team says out loud.
- **Granting every AI client everything.** A client used for one brand's reporting needs only that brand's connections. Untick the rest when it signs in.
- **Writes on for reporting setups.** If a setup only reads, keep its connections read-only, so a misread prompt cannot change data.
- **Comparing without naming.** A prompt that says compare the stores leaves the model to choose. Name each account and the date range.
- **Slow offboarding.** When a client or teammate leaves, remove their access and connections the same day.

## When you do not need multi-account MCP

You do not need a multi-account setup if you run one account per tool, or switch between two accounts only now and then.

Shopify's own connector for Claude suits a single store. Shopify says it adds no extra Shopify fee, and it blocks refunds, order cancellations, returns and gift card changes even when you allow write access.

In ChatGPT, an app that supports more than one connected account can cover a personal and a work login. A multi-account setup earns its place once accounts multiply, when you want them in one chat, or when different people should see different accounts.

## What does multi-account MCP cost on Awwtomation?

On Awwtomation you pay for workspaces and connections, not usage, because tool calls are never metered, billed or capped.

| Plan | Price per month | Workspaces | Connections | Members |
|---|---|---|---|---|
| Common | $0 | 1 | 2 | 1 |
| Rare | $39 | 3 | 15 | 2 |
| Epic | $89 | 10 | 60 | 8 |
| Legendary | $199 | 25 | 150 | 20 |
| Enterprise | From $600 | Custom | Custom | Custom |

Extra connections cost $4 a month, and extra workspaces cost $12 a month. Annual billing gives two months free.

Count before you choose. An agency with eight clients on three tools each needs eight workspaces and twenty-four connections, which fits Epic. See [plans and limits](/pricing/) for the full comparison.

Awwtomation is not a workflow tool, so nothing runs on a schedule, and its catalog is smaller than the biggest automation platforms. The [checklist for choosing an MCP provider](/blog/how-to-choose-an-mcp-provider/) covers what else to weigh.

To add the URL to an AI client, follow the guide to [connecting Claude](/blog/how-to-connect-claude-to-business-tools/) or [connecting ChatGPT](/blog/how-to-connect-chatgpt-to-business-tools/).

## Sources

We checked these pages in December 2026.

- Shopify Help Center, Shopify connector for Claude: https://help.shopify.com/en/manual/ai-powered-tools/connecting-ai-tools/shopify-connector-for-claude
- HubSpot developer docs, Integrate with the remote HubSpot MCP server: https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server
- OpenAI Help Center, Connecting and managing app accounts in ChatGPT: https://help.openai.com/en/articles/20001494-connecting-and-managing-app-accounts-in-chatgpt

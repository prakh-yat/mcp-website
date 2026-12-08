---
title: "CRM MCP Servers Compared: HubSpot, Salesforce and More"
description: "CRM MCP servers from HubSpot, Salesforce, Pipedrive, Zoho and others compared on sign-in, write access, plans and billing, plus prompts for sales teams."
h1: "CRM MCP Servers: How HubSpot, Salesforce and Others Compare"
slug: "/blog/ai-crm-mcp/"
category: "Use cases"
primary_keyword: "crm mcp"
secondary_keywords: ["crm mcp server", "hubspot mcp", "salesforce mcp", "ai crm"]
date: "2026-12-06"
updated: "2026-12-06"
summary: "A CRM MCP server lets an AI client such as Claude or ChatGPT search, read and update CRM records with your existing permissions. HubSpot, Salesforce, Pipedrive, Zoho, Microsoft Dataverse, Attio and Close now run official remote servers. They differ in plan requirements, write limits and billing, so compare those before you connect one."
faq:
  - q: "What is a CRM MCP server?"
    a: "A CRM MCP server exposes CRM actions, such as searching deals, reading a contact or logging a note, as tools an AI client can call through the Model Context Protocol. You sign in with your CRM account, and the server acts with your permissions. You then ask questions in plain language in Claude, ChatGPT or another client."
  - q: "Does HubSpot have an MCP server?"
    a: "Yes. HubSpot's remote MCP server at mcp.hubspot.com became generally available on 13 April 2026. It uses OAuth with PKCE and acts as the signed-in user. It can create and update contacts, companies, deals, tickets, line items, products and activities, asks for confirmation before writes, and keeps quotes, invoices, orders and marketing objects read-only."
  - q: "Does Salesforce have an MCP server?"
    a: "Yes. Salesforce Hosted MCP Servers became generally available on 29 April 2026 for Enterprise Edition orgs and above. They are off by default and enabled in Setup. In December 2026 Salesforce announced agent registration and future metering of Agent Actions, and said GA MCP servers released before December 2026 will retire in December 2027."
  - q: "Which CRM MCP server is best?"
    a: "The best one is usually your own CRM vendor's server, because it respects your existing permissions and needs no extra service. Plans matter, though. Pipedrive and Close include MCP on every plan, while Salesforce needs Enterprise Edition or above. If you run several CRMs or portals, a hosted service that serves them all may fit better."
  - q: "Can AI update my CRM through MCP?"
    a: "Usually yes, within limits. HubSpot asks for confirmation before creates and updates. Pipedrive offers read, create and update tools but no deletes. Attio auto-approves reads and asks before writes. Microsoft Dataverse requires explicit approval for deletes. Start with reads, then turn on writes for the people and records that need them."
  - q: "Is an AI CRM the same as a CRM MCP server?"
    a: "Not quite. AI CRM can mean the assistant built into your CRM, such as HubSpot Breeze or Salesforce Agentforce, which works inside that CRM. A CRM MCP server instead lets a general AI client reach your CRM, often alongside other tools like ads, payments and support, so one answer can draw on all of them."
  - q: "Do CRM MCP servers cost extra?"
    a: "It depends on the vendor. Pipedrive applies token limits by plan and sells extra tokens. Zoho CRM MCP calls use API credits. Microsoft bills Dataverse MCP in Copilot Credits for agents built outside Copilot Studio. Salesforce plans to meter Agent Actions after 30 days' notice. Close and monday.com include MCP on every plan."
  - q: "Can I connect several HubSpot portals to one AI client?"
    a: "Not with HubSpot's own connectors, which link one HubSpot account to one Claude or ChatGPT account at a time. You disconnect and reconnect to switch. A hosted MCP service can hold several portals at once, with each portal as its own connection, which suits agencies that manage a portal per client."
---
Sales and RevOps teams ask a CRM the same questions every week. Which deals went quiet, who is this account, what did we promise them, and did they pay.

Since mid-2025, nearly every major CRM has shipped an MCP server so an AI client can answer those questions directly. This guide compares the official servers as of December 2026, shows prompts that work, and covers the plan and billing details that catch teams out.

## What a CRM MCP server does

A CRM MCP server turns CRM actions into tools an AI client can call, using your sign-in and your permissions. The model picks a tool, the server makes the API call as you, and the records come back for the model to summarize.

`AI client -> CRM MCP server -> CRM API (as the signed-in user)`

That is different from the AI built into a CRM. Both are called "AI CRM", and each has a place.

| | Built-in CRM AI | CRM connected over MCP |
|---|---|---|
| Examples | HubSpot Breeze, Salesforce Agentforce | Claude, ChatGPT or Cursor plus a CRM MCP server |
| Where you work | Inside the CRM | In the AI client |
| Data it sees | Mainly that CRM | The CRM plus any other connected tool |
| Best for | Packaged agents and in-app help | Ad hoc questions and cross-tool analysis |

If every question lives inside one CRM, the built-in assistant may be all you need. MCP earns its place when an answer needs the CRM plus ads, payments or support data.

## Official CRM MCP servers compared

As of December 2026, most major CRMs run an official remote MCP server, but plan requirements and write rules vary widely.

| CRM | Sign-in | Plans | Writes | Notes |
|---|---|---|---|---|
| HubSpot | OAuth with PKCE, acts as the user | Remote server for HubSpot accounts; Claude connector needs a paid Claude plan | Core CRM objects, with confirmation | Quotes, invoices, orders and marketing objects read-only |
| Salesforce | OAuth with PKCE through an External Client App | Enterprise Edition and above | Separate servers for reads, changes and deletes | Off by default; agent registration and metering announced |
| Pipedrive | OAuth, inherits role and visibility | All plans | Read, create, update; no deletes | Token limits by plan |
| Zoho CRM | Zoho sign-in, limited to the user's CRM role | Four prebuilt servers | Data operations, customization, workflow | Calls use API credits |
| Microsoft Dataverse | Microsoft Entra ID | Dynamics 365 and Power Platform | Yes; deletes need explicit approval | Copilot Credits for agents outside Copilot Studio |
| Attio | OAuth | Attio workspaces | Reads auto-approved, writes confirmed | Launched February 2026 |
| Close | OAuth, or API key with read and write scopes | Every plan, Solo to Scale | Safe and destructive writes scoped separately | One organization per connection |
| HighLevel | OAuth, pick a sub-account | HighLevel accounts | Each action runs in one sub-account | No API key or private token needed |

Smaller CRMs are catching up. monday.com and Insightly offer MCP servers on every plan, Keap documents a custom connector for Claude, and Copper runs a read-only beta for Claude. We found no official MCP server for Freshsales, though Freshdesk has one.

## HubSpot MCP: three ways in

HubSpot gives you three official routes, and the right one depends on your AI client.

- **Remote MCP server.** Generally available since 13 April 2026 at mcp.hubspot.com. It acts as the signed-in user and respects their permissions. Its CRM write tool asks for explicit confirmation before any create or update. With HubSpot's Sensitive Data setting on, conversation data is blocked.
- **HubSpot connector for Claude.** Launched 29 July 2025 for paid Claude plans. It can view, create and update records but not delete them, handles bulk writes of up to 10 records, and links one HubSpot account per Claude account.
- **HubSpot app for ChatGPT.** Available on all HubSpot tiers, with one HubSpot account per ChatGPT account.

If HubSpot is your only tool and you run one portal, start here. There is nothing extra to buy or manage.

## Salesforce MCP: hosted servers and new agent rules

Salesforce Hosted MCP Servers became generally available on 29 April 2026 for every Enterprise Edition org and above. They are off by default, an admin enables them in Setup, and clients connect through OAuth with PKCE via an External Client App. Separate servers cover reads, changes and deletes, so an admin can expose only what a team needs.

On 3 December 2026, Salesforce published new rules for third-party agents:

- Every API request a registered third-party agent makes, directly or over MCP, becomes an Agent Action.
- Agent Actions are not metered at the December release. Salesforce will give 30 days' written notice before metering starts.
- Personal agents get a monthly per-user allowance, then draw on Flex Credits. Sandboxes and Developer Edition orgs are not metered.
- Customers buying or renewing on or after 8 December 2026 must register personal agents by 8 March 2027.
- GA MCP servers released before December 2026 will be retired in December 2027.

If you plan a Salesforce rollout, talk to your account executive about registration and the allowance before usage grows.

## Prompts that work with any CRM MCP server

The best CRM prompts are reads that save a rep twenty minutes of clicking, plus small writes you can check. These work with any of the servers above.

### Pipeline review

> List open deals over $10,000 with no logged activity in the last 14 days. Group them by owner and show stage, amount and close date.

This only sees activity that was logged to the deal, so an untracked phone call still looks quiet.

### Pre-call account brief

> Brief me on Acme Corp before my 2pm call: main contacts, open deals, the last five emails or meetings, and any open support tickets. Keep it to one page.

The connection needs read access to each object type. If tickets are out of scope, that part of the brief comes back empty.

### Data hygiene check

> Count contacts with no associated company, no lifecycle stage or a free webmail address. Show the three counts and 20 examples of each. Change nothing.

Fixing the records is a separate step and a write, so review the examples first.

### Logging after a call

> Add this call summary as a note on the Acme renewal deal, and create a task for me to send pricing by Friday: [paste summary]

This one writes. In HubSpot, creating a note and linking it to a deal are separate API steps, so check that the note shows on the deal.

### Ad spend per won deal

> List last quarter's closed-won deals with the original source of the main contact. Then pull Google Ads cost by campaign for the same quarter. What did paid search cost per won deal?

This needs your CRM and Google Ads. A deal only matches a campaign if the campaign name reached the contact record.

### Deals against payments

> For deals marked closed-won in October, check whether Stripe shows a paid invoice for the same customer by 30 November. Flag any without one.

This needs your CRM and Stripe. Matches are by name or email, so expect a few false flags.

## Common mistakes when connecting a CRM to AI

Most CRM problems with AI come from access that is too wide or numbers that nobody checked.

- **Connecting as an admin.** The server acts as you, so an admin login gives the model admin reach.
- **Bulk updates without a preview.** Ask for the list of changes first, then apply them.
- **Acting on a summary alone.** Confirm win and loss patterns in a CRM report before changing strategy.
- **Ignoring metering.** Pipedrive tokens, Zoho API credits, Microsoft Copilot Credits and Salesforce Agent Actions all have limits.
- **Expecting automation.** MCP answers when someone asks. Follow-up sequences still belong in your CRM's own workflows.

## When a hosted MCP service fits better

Official CRM servers are the right default for one CRM and one account. A hosted service fits better when you run several CRMs or portals, or want the CRM next to ads, payments and support in one chat.

Awwtomation serves 320+ business tools from one hosted MCP URL, including [HubSpot](/mcp-servers/hubspot/), [Salesforce](/mcp-servers/salesforce/), [Pipedrive](/mcp-servers/pipedrive/) and [GoHighLevel](/mcp-servers/gohighlevel/). Each portal or org is its own connection, and workspaces keep clients apart, which suits [agencies](/industries/agencies/). Provider credentials stay encrypted on our side and never reach the AI client.

Every connection starts read-only, and Free stays read-only. On paid plans an owner turns on writes per connection, and there is no separate approval step after that, so keep your client's confirmation prompt on. Our catalog is smaller than Zapier's or Composio's, and we support MCP revisions up to 2025-11-25.

Browse the [CRM, email and SMS stack](/mcp-servers/crm-email-sms/), follow the [HubSpot and Claude setup guide](/mcp-servers/hubspot/claude/), or compare plans on the [pricing page](/pricing/).

## Sources

- HubSpot, remote MCP server GA (13 April 2026): https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available
- HubSpot, remote MCP server tools: https://developers.hubspot.com/docs/apps/developer-platform/build-apps/remote-mcp-server-tools
- HubSpot, connector for Claude: https://knowledge.hubspot.com/integrations/set-up-and-use-the-hubspot-connector-for-claude
- HubSpot, connect HubSpot to ChatGPT: https://knowledge.hubspot.com/integrations/connect-your-hubspot-account-to-chatgpt
- Salesforce, Hosted MCP Servers GA (29 April 2026): https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available
- Salesforce Help, Agent Actions in headless use cases (3 December 2026): https://help.salesforce.com/s/articleView?id=005360285&type=1
- Pipedrive, MCP server: https://www.pipedrive.com/en/features/mcp-server
- Pipedrive, MCP tools: https://support.pipedrive.com/en/article/mcp-tools
- Zoho CRM, MCP overview: https://www.zoho.com/crm/developer/docs/mcp/overview.html
- Microsoft, Dataverse MCP server: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp
- Microsoft, Dataverse MCP FAQ: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp-faq
- Attio, MCP overview: https://docs.attio.com/mcp/overview
- Close, MCP server docs: https://developer.close.com/mcp
- HighLevel, MCP server help: https://help.gohighlevel.com/support/solutions/articles/155000005741-how-to-setup-and-use-the-highlevel-mcp-server
- monday.com, MCP integration: https://developer.monday.com/api-reference/docs/integrate-with-monday-mcp
- Insightly, CRM MCP server: https://documentation.insightly.com/hc/en-us/articles/53666895075476-What-Is-the-Insightly-CRM-MCP-Server
- Keap via Thryv, Claude custom connector: https://learn.thryv.com/hc/en-us/articles/42512021865741-Connect-Claude-to-Keap-Using-a-Custom-Connector
- Copper, MCP: https://www.copper.com/mcp
- Freshdesk, MCP server: https://support.freshdesk.com/support/solutions/articles/50000012670

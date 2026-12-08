---
title: "ChatGPT MCP Connector: How to Add a Custom MCP Server"
description: "Add a ChatGPT MCP connector from Plugins as a custom MCP server. See which plans allow it, whether resources and prompts work, and how to set one up."
h1: "How Do You Add an MCP Connector to ChatGPT?"
slug: "/blog/how-to-connect-chatgpt-to-business-tools/"
category: "How-to"
primary_keyword: "chatgpt mcp connector"
secondary_keywords: ["can chatgpt mcp connector use resources and prompts or only tools", "chatgpt mcp client", "chatgpt mcp tools", "chatgpt custom mcp", "chatgpt mcp resource", "mcp support with a custom gpt"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "A ChatGPT MCP connector is now called a custom MCP server. You add one on chatgpt.com from Plugins, using the plus button and Add custom MCP server. OpenAI offers full MCP support on Business and Enterprise/Edu and read and fetch access on Pro. ChatGPT works through tools; resources mostly carry UI, and prompts are undocumented."
faq:
  - q: "Can a ChatGPT MCP connector use resources and prompts, or only tools?"
    a: "Plan on tools only. OpenAI's MCP docs say plugins primarily use tools. ChatGPT reads resources when a tool links one as its UI template through MCP Apps, and it reads the server's instructions. OpenAI does not document support for MCP prompts, so put that guidance in tool descriptions or server instructions instead."
  - q: "Which ChatGPT plans support custom MCP servers?"
    a: "OpenAI says custom MCP server connections and full MCP support are available on Business and Enterprise/Edu, and Pro users can connect servers with read and fetch permissions. On Business, only admins and owners create and publish them. On Enterprise and Edu, admins and owners create and publish them, and an admin can let selected members create one. OpenAI's help article does not mention Free, Go or Plus. Setup works on the web only."
  - q: "Do I still need developer mode to add an MCP server to ChatGPT?"
    a: "No. OpenAI's current help article says you do not need to turn on Developer Mode first. You add a custom MCP server directly from Plugins on chatgpt.com, accept the risk warning, and create it as a plugin. Older guides that start in Settings under developer mode describe the previous flow."
  - q: "Can ChatGPT connect to a local MCP server?"
    a: "Not directly. ChatGPT only connects to remote servers with a public HTTPS endpoint, over SSE or streaming HTTP. It cannot start a process on your computer. For a server inside a private network, OpenAI offers a Secure MCP Tunnel as the connection type instead of a public URL."
  - q: "Can a custom GPT use MCP?"
    a: "No. Custom GPTs reach outside APIs through actions, not MCP, and OpenAI says custom GPTs are scheduled to retire on December 11, 2026. Actions do not carry over in the migration to plugins. OpenAI says rebuilding that connection may need a custom MCP server and some technical setup."
  - q: "Does ChatGPT ask before an MCP tool changes data?"
    a: "Usually. ChatGPT decides when to ask for confirmation from the plugin's permissions and the context of the action, and it treats any tool without the readOnlyHint annotation as a write. You can let it remember your approve or deny choice for the rest of a conversation. OpenAI also says it may block some risky actions."
  - q: "Which MCP transports does ChatGPT support?"
    a: "OpenAI's help article lists SSE and streaming HTTP. Streamable HTTP is the current MCP transport, and SSE is the older one that the spec has since replaced. If a server offers both, use its Streamable HTTP endpoint, which is usually a URL ending in /mcp. ChatGPT does not run stdio servers."
  - q: "Can I use a ChatGPT MCP connector on mobile?"
    a: "Not for now. OpenAI's help article answers the question of mobile support with web only. Add and test custom MCP servers at chatgpt.com in a browser, and expect them to work there rather than in the ChatGPT phone apps. Check the article again before you plan around mobile use."
---
OpenAI keeps renaming this feature. Its help article on the topic once covered developer mode and MCP apps. Today it is called Connecting custom MCP servers in ChatGPT, and the server you add becomes a plugin.

Search results still mix the old and new names, which is why many setup guides no longer match the screen. This guide uses OpenAI's current wording. It also answers the question developers ask most: what a ChatGPT MCP connector can use besides tools.

*ChatGPT plan and menu details checked against OpenAI's help center and developer docs, December 2026.*

## What is a ChatGPT MCP connector?

A ChatGPT MCP connector is a remote MCP server that ChatGPT calls as an MCP client, so the model can use that server's tools in your chats. OpenAI now calls it a custom MCP server, and once you create it, it lives in ChatGPT as a plugin.

`ChatGPT on the web -> OpenAI's servers -> your MCP server over HTTPS -> your tool's API`

ChatGPT discovers the server's tools, picks one when your request matches it, and shows you the result. The server needs a public HTTPS address, because ChatGPT connects from OpenAI's side, not from your computer. The [ChatGPT client guide](/ai-clients/chatgpt/) shows which ChatGPT surfaces support custom MCP servers.

## Which ChatGPT plans support custom MCP servers?

OpenAI offers full custom MCP support on ChatGPT Business and Enterprise/Edu, and read and fetch access on Pro.

| Plan | What OpenAI's help article says | Who can add a server |
|---|---|---|
| Business | Full MCP support | Admins and owners create and publish |
| Enterprise and Edu | Full MCP support | Admins and owners create, test and publish. An admin can let selected members create, through the Create plugins with MCPs permission |
| Pro | Read and fetch permissions | You |
| Plus, Go and Free | Not mentioned | Not stated |

Treat Plus as unconfirmed. OpenAI's article leaves it out, yet Microsoft's Advertising setup guide from October 2026 still lists Plus with developer mode. Check the help article before you plan around it.

Other limits apply on every plan:

- **Web only.** Add and use custom MCP servers at chatgpt.com, not in the phone apps.
- **Remote only.** ChatGPT cannot start a server on your computer. For a private network, OpenAI offers a Secure MCP Tunnel.
- **Sign-in.** Servers can use OAuth, no authentication, or a mix where listing tools needs no sign-in.
- **Deep research.** It can use custom MCP plugins, but for read and fetch actions only.

## Can a ChatGPT MCP connector use resources and prompts, or only tools?

Plan on tools only. ChatGPT calls your server's tools, reads its instructions, and uses resources mainly to render a tool's UI, while OpenAI does not document any use of MCP prompts.

MCP defines three kinds of server feature. OpenAI's own MCP page lists them as tools, resources and prompts. It then says plainly that plugins primarily use tools.

| MCP feature | What it is | ChatGPT support, December 2026 |
|---|---|---|
| Tools | Functions the model calls with structured inputs | Yes, both read and write |
| Resources | Data or content the client can read | Partial. Used as UI templates for MCP Apps |
| Prompts | Reusable prompt templates | Not documented |
| Server instructions | Guidance the server returns when a session starts | Yes, read alongside tool metadata |
| search and fetch tools | A pair that older ChatGPT connectors required | No longer required |

Resources show up in one place. To render a widget, a server exposes the UI as a resource with the MIME type `text/html;profile=mcp-app` and links it from a tool through `_meta.ui.resourceUri`. ChatGPT also honors the older `_meta["openai/outputTemplate"]` key.

So a resource reaches ChatGPT when a tool points to it, not as a file the user browses. If your server leans on resources or prompts, adapt it:

- Expose key documents through a read tool, such as `get_brand_guidelines`, so the model can fetch them on demand.
- Move prompt templates into tool descriptions or the server's instructions.
- Mark read tools with `readOnlyHint`. ChatGPT treats any tool without it as a write, so a plain read can stop for a confirmation.

## Three ways to connect ChatGPT to business tools

You can connect ChatGPT to business tools through a built-in app, a vendor's MCP server added as a custom plugin, or one hosted MCP URL that serves many tools.

| | Built-in app | Vendor server as a custom plugin | One hosted MCP URL |
|---|---|---|---|
| Where you add it | The Plugins directory | Plugins > Add custom MCP server | Plugins > Add custom MCP server |
| Plans | Check the app's listing | Pro for reads, Business and Enterprise/Edu for full use | Same as the vendor route |
| Setup | Install and sign in | The vendor's URL and sign-in | One URL, one sign-in, then pick connections |
| Tools covered | One vendor | One vendor | Many vendors |
| Best for | Popular tools with an official app | Tools with an official MCP server | Many tools in one plugin |

If a built-in app covers your tool and your task, use it. The custom routes matter when a tool has no app, or when you want many tools without adding a plugin for each.

## Add one hosted MCP URL to ChatGPT

To add a hosted MCP URL, connect your tools with the hosting provider, then add its single URL in ChatGPT as one custom MCP server.

With Awwtomation, every connected tool is served from `https://app.awwtomation.com/mcp`. You need Pro for reads, or a Business, Enterprise or Edu role that can create plugins.

1. Create an Awwtomation account and connect each tool once, such as HubSpot, GA4 or QuickBooks.
2. On chatgpt.com, open **Plugins**, select the plus button, then **Add custom MCP server**.
3. Enter a name and, if you like, a description. Then paste `https://app.awwtomation.com/mcp` as the server URL under Connection.
4. Choose **OAuth** for authentication. There is no API key or personal access token to paste.
5. Read the risk warning, tick **I understand and want to continue**, then select **Create as a plugin**.
6. Review the tools, install the plugin and sign in when asked. On the Awwtomation screen, tick the connections ChatGPT may reach.
7. Start a new chat, type **@** and pick the plugin. Start with a read, such as asking which connections it can see.

Before you rely on it, note the limits on both sides:

- On Pro, expect reads only, because OpenAI limits Pro to read and fetch permissions.
- Awwtomation's free Common plan is read-only with two connections. Writes need a paid plan, and an owner or admin turns on Allow write actions per connection.
- Awwtomation has no approval step for writes. ChatGPT's own confirmation is the check, so read each one before you approve it.

## How to get ChatGPT to call the right tool

ChatGPT picks a tool by matching your request to tool names and descriptions, so prompts that name the app, the account and the date range work best.

> In HubSpot, list deals that moved to Closed Won this month, with amount and owner.

> In GA4, compare sessions and conversions by channel for the last 28 days against the 28 days before.

> In Meta Ads, which ad sets had a cost per purchase above $40 last week?

> From QuickBooks, list invoices more than 30 days overdue, largest first.

Start a new chat and @mention the plugin first, so ChatGPT knows to use it. Each tool has its own setup notes: [HubSpot in ChatGPT](/mcp-servers/hubspot/chatgpt/), [GA4 in ChatGPT](/mcp-servers/google-analytics-4/chatgpt/), [Meta Ads in ChatGPT](/mcp-servers/meta-ads/chatgpt/), [QuickBooks in ChatGPT](/mcp-servers/quickbooks/chatgpt/) and [Klaviyo in ChatGPT](/mcp-servers/klaviyo/chatgpt/).

## Custom GPTs and MCP

Custom GPTs do not use MCP, and OpenAI is retiring them, so new tool connections belong in custom MCP servers instead.

OpenAI's migration FAQ says custom GPTs are scheduled to retire on December 11, 2026. FedRAMP workspaces and Enterprise workspaces with an approved deferral have until February 28, 2027. Enterprise workspaces could not create new GPTs after October 26, 2026.

GPTs move to plugins or projects, and a GPT's instructions become a skill in the new plugin. Custom actions do not transfer. OpenAI says rebuilding that kind of connection may need a custom MCP server and some technical setup.

If a GPT action called your own API, wrapping that API in an MCP server is the natural path. If it called a common business tool, look for a built-in app or a hosted MCP connection before you write code.

## Common mistakes with ChatGPT MCP connectors

Most problems come from outdated instructions, the wrong plan, or a server ChatGPT cannot reach.

- **Hunting for the developer mode toggle.** You no longer need it. Start from Plugins.
- **Expecting writes on Pro.** Pro gets read and fetch permissions only.
- **Using a localhost URL.** ChatGPT needs a public HTTPS endpoint or a Secure MCP Tunnel.
- **Building on MCP prompts.** ChatGPT does not document them. Expose that content through tools.
- **Skipping readOnlyHint.** Unmarked tools count as writes, so reads can stop for confirmation.
- **Testing in the phone app.** Custom MCP servers are web only.

## Where to start

Start with a built-in app if one covers your tool, and move to a hosted URL when you need several tools in one plugin.

A vendor's own MCP server is a good middle step when you need one tool that has no app. A hosted URL saves you from adding and maintaining a plugin per vendor.

To try the hosted route, Awwtomation's free Common plan includes two read-only connections, and tool calls are not metered on any plan. See [plans and limits](/pricing/) for workspaces and write access. Claude follows different rules, covered in [connecting Claude to business tools](/blog/how-to-connect-claude-to-business-tools/).

## Sources

We checked these pages in December 2026.

- OpenAI Help Center, Connecting custom MCP servers in ChatGPT: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt
- OpenAI developer docs, Add custom MCP server: https://developers.openai.com/api/docs/guides/custom-mcp-server
- OpenAI developer docs, MCP server concepts: https://developers.openai.com/apps-sdk/concepts/mcp-server
- OpenAI developer docs, Add UI to your MCP server: https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt
- OpenAI developer docs, Build an MCP server: https://developers.openai.com/plugins/build/mcp-server
- OpenAI Help Center, Custom GPT retirement and migration FAQ: https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq
- Microsoft Learn, Microsoft Advertising MCP setup: https://learn.microsoft.com/en-us/advertising/guides/mcp-setup?view=bingads-13

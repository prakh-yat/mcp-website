---
title: "Connect Claude to Business Tools: Connectors and MCP Setup"
description: "Connect Claude to business tools with directory connectors or a custom MCP URL. See which plans allow custom connectors and how to add Microsoft Ads."
h1: "How Do You Connect Claude to Your Business Tools?"
slug: "/blog/how-to-connect-claude-to-business-tools/"
category: "How-to"
primary_keyword: "connect claude to business tools"
secondary_keywords: ["connect microsoft ads to claude", "claude mcp connector", "connect claude to business", "claude desktop mcp", "claude desktop integrations"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "Open Customize > Connectors in Claude. Add a listed connector from the directory, or choose Add custom connector and paste a remote MCP server URL. Custom connectors work on every Claude plan, with Free limited to one. A single hosted URL can carry many tools, including Microsoft Ads, through that one slot."
faq:
  - q: "How do I connect Microsoft Ads to Claude?"
    a: "Use Microsoft's official Microsoft Advertising MCP server as a custom connector, or a hosted MCP URL that includes Microsoft Ads. Microsoft's route needs an app registered in Microsoft Entra ID, Claude's callback URL as a redirect URI, and the app's client ID entered as your own OAuth client in Claude. Microsoft's docs describe reporting and analysis tasks."
  - q: "What is a Claude MCP connector?"
    a: "A Claude MCP connector is a remote MCP server added to your Claude account. Claude calls its tools during a chat to read or change data in another app. Claude reaches the server from Anthropic's cloud, so the server needs a public HTTPS address. Connectors you add on the web also appear in Claude Desktop."
  - q: "Which Claude plans support custom connectors?"
    a: "Anthropic lists custom connectors on Free, Pro, Max, Ultra, Team and Enterprise. Free accounts can add one custom connector. On Team and Enterprise, an Owner or Primary Owner adds the connector for the organization, and each member then connects with their own sign-in. Directory connectors are available to all users."
  - q: "How do I add an MCP server to Claude Desktop?"
    a: "For a remote server, add it as a custom connector under Customize > Connectors, and it works in Desktop, on the web and in the mobile apps. For a local server, install a desktop extension or add the server to claude_desktop_config.json. Local servers run on your computer with your user permissions and only work in Desktop."
  - q: "What are Claude Desktop integrations?"
    a: "Claude Desktop connects to other apps in three ways: remote connectors tied to your Claude account, desktop extensions, and local MCP servers in a config file. Use a connector for cloud tools such as Shopify, HubSpot or Microsoft Ads. Use an extension or a local server for files, scripts and developer tools on your computer."
  - q: "Can Claude connect to an MCP server on localhost or a private network?"
    a: "Not as a connector. Claude reaches connectors from Anthropic's cloud, so the server must be reachable on the public internet over HTTPS. You can allowlist Anthropic's IP ranges in your firewall, and Enterprise plans can use MCP tunnels. For a server on your own machine, use Claude Desktop's local servers or Claude Code instead."
  - q: "Can one Claude connector reach several business tools?"
    a: "Yes, if the server behind it hosts several tools. A hosted MCP provider can serve Shopify, Google Ads, HubSpot and others from one URL, so Claude sees them through a single custom connector. On Claude Free, that matters because the plan allows only one custom connector. Directory connectors usually cover one vendor each."
  - q: "Why can't I change a Claude custom connector's sign-in settings?"
    a: "Claude does not let you edit a custom connector's authentication after you add it. To switch the OAuth client type or other sign-in options, remove the connector and add it again with the new settings. Keep the options Claude marks as Detected unless the server's documentation tells you to pick something else."
---
Claude can work inside the apps that run your business, from ad accounts to your store and CRM. It does this through MCP, the Model Context Protocol, an open standard for linking AI clients to outside tools. In Claude, each of those links is called a connector.

With a connector on, you can ask for last week's ad spend or yesterday's unfulfilled orders, and Claude fetches the numbers itself. The catch is picking a route, because plan limits, sign-in options and setup work differ for each one.

*Claude plan and menu details checked against Anthropic's help center and docs, December 2026.*

## What is a Claude MCP connector?

A Claude MCP connector is a remote MCP server that you add to your Claude account, so Claude can call that server's tools in any chat. Every request follows the same path:

`Claude (web, Desktop or mobile) -> Anthropic's cloud -> remote MCP server -> your tool's API`

Two facts follow from that path:

- **The server must be public.** Claude connects from Anthropic's cloud, not from your laptop. The server needs an HTTPS address on port 443, so a localhost URL will not work.
- **Connectors follow your account.** Anthropic says remote connectors are brokered through your Claude account across claude.ai, Claude Desktop, Cowork and the mobile apps.

Claude Desktop can also run MCP servers on your own computer. That is a separate feature, covered further down.

## Three ways to connect Claude to business tools

You can connect Claude to business tools in three ways: a listed connector from Anthropic's directory, a vendor's own MCP server added as a custom connector, or one hosted MCP URL that serves many tools.

| | Directory connector | Vendor server as a custom connector | One hosted MCP URL |
|---|---|---|---|
| Where you add it | Customize > Connectors, from the directory | Customize > Connectors > Add custom connector | Customize > Connectors > Add custom connector |
| Who runs the server | Usually the vendor | The vendor | A hosting provider |
| Sign-in | Click Connect, then the vendor's sign-in | Whatever the vendor's server needs, sometimes your own OAuth app | One sign-in to the provider, then pick connections |
| Uses Claude Free's one custom slot | No | Yes, one per vendor | Yes, one for every tool behind it |
| Best for | One or two popular tools | A tool with an official server outside the directory | Many tools, or tools with no listed connector |

Start with the directory if your tool is listed and its connector does what you need. It takes the least setup and leaves your custom slot free. Custom connectors cover everything else.

## Claude custom connectors: which plans allow them?

Every Claude plan allows custom connectors, but Free accounts get only one, and on Team and Enterprise an owner adds them for the whole organization.

| Plan | Custom connectors | Who adds them |
|---|---|---|
| Free | One | You |
| Pro, Max and Ultra | Allowed, no limit stated | You |
| Team | Allowed | An Owner or Primary Owner, in Organization settings > Connectors |
| Enterprise | Allowed | An Owner or Primary Owner, or a custom role given that permission |

Team and Enterprise members do not paste URLs themselves. They find the connector, labeled as custom, and click Connect to sign in with their own account.

A few sign-in details trip people up:

- Claude reads the server's settings and marks its sign-in choice as Detected. Keep that choice unless the server's docs say otherwise.
- For OAuth, Claude can identify itself in three ways: its published identity (CIMD), automatic registration (DCR), or your own OAuth client. Pick your own client when a vendor gives you a client ID, and a secret if it uses one, to enter.
- You cannot edit sign-in settings after you add a connector. To change them, remove the connector and add it again.
- A URL ending in /sse switches Claude to the older SSE transport. Use the server's Streamable HTTP endpoint if it has one.
- A server behind a firewall can allowlist Anthropic's IP ranges, and Enterprise plans can use MCP tunnels for private networks.

## Connect Microsoft Ads to Claude

You can connect Microsoft Ads to Claude in two ways: add Microsoft's official MCP server as a custom connector, or use a hosted MCP URL that includes Microsoft Ads.

Microsoft announced its Microsoft Advertising MCP server in June 2026. Its product page names Claude, ChatGPT and Copilot as clients, and the server lives at `https://partner.api.bingads.microsoft.com/ext/mcp/vnext`.

Microsoft's setup guide, updated October 20, 2026, asks Claude users for some Azure work first. You register an app in Microsoft Entra ID with the Azure CLI and add Claude's callback URL as a redirect URI.

Then you add the connector with **Your own OAuth client** as the OAuth client and enter that app's client ID. Work and personal Microsoft accounts can both sign in.

Microsoft's use-case guide, updated December 3, 2026, sticks to reporting and analysis. It covers performance summaries, keyword and audience reviews, anomaly checks, change history and comparisons with Google Ads. None of its scenarios edit campaigns.

A hosted URL suits teams that want Microsoft Ads next to Google Ads, Meta Ads or GA4 in one connector. It does not remove setup on the Microsoft side, so check the [Microsoft Ads MCP server page](/mcp-servers/microsoft-ads/) for what that connection asks for.

| | Microsoft's MCP server | Hosted MCP URL |
|---|---|---|
| Run by | Microsoft | The hosting provider |
| Claude setup | Your own Entra app and OAuth client ID | One custom connector shared by all your tools |
| Other ad platforms in the same connector | No | Yes, such as Google Ads and Meta Ads |
| Campaign edits | Microsoft's docs cover reporting and analysis | Depends on the provider and your plan |
| Claude Free slot | Uses your one custom connector | Uses the same slot for every tool |

Prompts that suit Microsoft Ads data:

> Compare Microsoft Ads and Google Ads spend, clicks and conversions for the last 30 days, with cost per conversion side by side.

> List Microsoft Ads keywords that spent more than $50 last week with zero conversions.

## Add one hosted MCP URL to Claude

To add a hosted MCP URL, connect your tools with the hosting provider first, then add its single URL to Claude as one custom connector.

Awwtomation works this way. Every tool you connect is served from `https://app.awwtomation.com/mcp`, and there is nothing to deploy or keep running.

1. Create an Awwtomation account and connect each tool once, such as Microsoft Ads, Google Ads or Shopify.
2. In Claude, open **Customize > Connectors**, select **+**, then **Add custom connector**. On Team or Enterprise, an owner does this in Organization settings > Connectors.
3. Paste `https://app.awwtomation.com/mcp` exactly as shown and click **Continue**. Check the name Claude fills in.
4. Keep OAuth as the sign-in method and pick **Automatic registration (DCR)** as the OAuth client. Some versions of the form call it Register automatically. Awwtomation does not support CIMD, and there is no token or secret to paste.
5. Click **Add**, then **Connect**. Sign in to Awwtomation and tick the connections Claude may reach.
6. In a chat, switch the connector on from the **+** menu. Start with a read, such as asking which connections it can see.

In Claude Code, the same URL takes one command: `claude mcp add --transport http awwtomation https://app.awwtomation.com/mcp`. Then run `/mcp` inside Claude Code to sign in.

Know the limits before you choose this route:

- On Claude Free, the hosted URL takes your one custom connector, but that slot then covers every tool behind it.
- Awwtomation's free Common plan is read-only with two connections. Write actions need a paid plan, and an owner or admin turns on Allow write actions for each connection.
- Once writes are allowed, they run when Claude calls them. Awwtomation has no approval step, so keep Claude's own approval prompts for write tools.
- It is not a workflow builder. Nothing runs on a schedule, and a tool runs only when Claude calls it in a chat.

## Claude Desktop MCP: connectors, extensions and local servers

Claude Desktop supports three kinds of MCP connection: remote connectors from your Claude account, desktop extensions, and local servers you add to a config file.

| | Remote connector | Desktop extension | Local server |
|---|---|---|---|
| Runs on | The provider's servers | Your computer | Your computer |
| Added from | Customize > Connectors | Desktop app settings | claude_desktop_config.json |
| Package | A URL | A one-click .mcpb bundle | A command you write |
| Works on web and mobile | Yes | No | No |
| Access | What you grant at sign-in | Your user permissions | Your user permissions |
| Best for | Cloud business tools | Packaged local tools | Files, scripts and developer tools |

If you searched for Claude Desktop integrations, a connector is usually what you want for business apps. Local options make sense when the data sits on your machine. The [Claude Desktop client guide](/ai-clients/claude-desktop/) and the [Claude web client guide](/ai-clients/claude-web/) cover what each app supports.

## After you connect: tool access and approvals

After you connect, you decide which connectors each chat uses and which tools need your approval.

- Switch connectors on per chat from the **+** menu, or type **/**.
- With 10 or more connectors, Anthropic suggests changing Tool access from Auto to On demand. Claude then loads tools only when a task needs them.
- Claude can ask before it runs a tool. **Always allow** removes that prompt for the tool, so save it for read tools you trust.
- On Team and Enterprise, owners can set each tool to Always allow, Needs approval or Blocked for everyone. Individuals can block a tool on the connector's page.
- In Research, Claude may call connector tools without asking again. Anthropic advises turning off write tools before you start.

## Prompts to try once Claude is connected

The best first prompts are reads you can check against the tool's own dashboard.

> Which Shopify orders from yesterday are still unfulfilled? Give the order number, customer and total.

> Which Google Ads campaigns lost impression share to budget last week?

> List HubSpot deals in the Proposal stage with no activity in the past 14 days.

Ask about one account and one date range at first. Once the numbers match, move on to questions across tools, such as ad spend against store revenue. Setup guides for [Shopify with Claude](/mcp-servers/shopify/claude/), [Google Ads with Claude](/mcp-servers/google-ads/claude/) and [HubSpot with Claude](/mcp-servers/hubspot/claude/) list what each connection can do.

## Common mistakes when connecting Claude

Most failed setups come from a server Claude cannot reach, a wrong sign-in choice, or too many tools switched on at once.

- **A localhost URL.** Claude connects from Anthropic's cloud, so it cannot see your machine.
- **An /sse URL** when the server also offers Streamable HTTP.
- **Trying to edit sign-in settings.** Remove the connector and add it again instead.
- **Spending Free's one slot** on a single-tool server when you need several tools.
- **Always allow on write tools.** Keep a prompt between Claude and anything that changes data.
- **Expecting a config-file server on claude.ai.** Local servers only run in Claude Desktop.

## Which route should you choose?

Choose the directory when one or two listed connectors cover your work, and a hosted URL when you need many tools in one place.

A vendor's own server is the right call when you want that vendor's exact tools and support, as with Microsoft's server for ad reporting. A hosted URL saves you from managing a connector per vendor, and it fits Claude Free's single slot.

To try the hosted route, Awwtomation's free Common plan includes two read-only connections, and tool calls are not metered on any plan. [Compare plans and limits](/pricing/) for workspaces, connections and write access.

Using ChatGPT too? [Adding an MCP connector to ChatGPT](/blog/how-to-connect-chatgpt-to-business-tools/) follows different plan rules.

## Sources

We checked these pages in December 2026.

- Anthropic Help Center, Get started with custom connectors using remote MCP: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- Anthropic Help Center, Use connectors to extend Claude's capabilities: https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- Claude docs, Add an unlisted connector: https://claude.com/docs/connectors/custom/add-unlisted
- Claude Code docs, MCP: https://code.claude.com/docs/en/mcp
- Microsoft Advertising, MCP server: https://about.ads.microsoft.com/en/solutions/technology/mcp-server
- Microsoft Learn, MCP setup guide: https://learn.microsoft.com/en-us/advertising/guides/mcp-setup?view=bingads-13
- Microsoft Learn, MCP use cases: https://learn.microsoft.com/en-us/advertising/guides/mcp-use-cases?view=bingads-13

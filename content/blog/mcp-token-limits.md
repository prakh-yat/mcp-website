---
title: "MCP Token Limits: Why Too Many Tools Fill Your Context"
description: "MCP token limits explained: what tool definitions cost in your context window, the 128-tool cap in VS Code, and how tool search cuts that load by over 85%."
h1: "MCP Token Limits: How Many Tools Can Your AI Client Handle?"
slug: "/blog/mcp-token-limits/"
category: "How-to"
primary_keyword: "mcp token limits"
secondary_keywords: ["mcp context window", "too many mcp tools", "mcp tool limit", "mcp context window limit"]
date: "2026-12-06"
updated: "2026-12-06"
summary: "MCP token limits come from tool definitions. Most AI clients send every connected tool's name, description and schema with each request, so in one Anthropic example five servers used about 55,000 tokens before any work began. Fewer servers, tool search and a small set of always-loaded tools keep the context window free for real work."
faq:
  - q: "What are MCP token limits?"
    a: "The MCP protocol sets no token limit of its own. The limit is your model's context window, which instructions, tool definitions, chat history and tool results all share. Tool definitions from MCP servers are often the biggest fixed slice, and some clients add their own caps on top, such as VS Code's limit of 128 tools per request."
  - q: "How many MCP tools is too many?"
    a: "Anthropic's tool search docs say tool selection accuracy drops once a model has more than 30 to 50 tools available. They suggest tool search from about 10 tools, or once definitions pass 10,000 tokens. VS Code stops at 128 tools per request. Below those numbers, the real test is whether the model keeps choosing the right tool."
  - q: "How do I fix 'Cannot have more than 128 tools per request' in VS Code?"
    a: "Open the tools picker in the Chat view and deselect single tools or whole MCP servers until fewer than 128 are enabled. VS Code also has an experimental setting, github.copilot.chat.virtualTools.threshold, which groups tools so the agent expands a group only when it needs it. Setting the threshold to 0 turns the grouping off."
  - q: "Does Claude Code have an MCP tool limit?"
    a: "Claude Code has no fixed cap on tools per server, and its docs say the practical limit is your context window budget. Tool search is on by default, so only tool names and server instructions load when a session starts, and full definitions load when the model searches for them. Setting ENABLE_TOOL_SEARCH to false turns it off."
  - q: "Does Cursor limit MCP tools?"
    a: "The current docs for Cursor, now renamed Grok Build, state no tool limit. Since January 2026 the agent gets only tool names up front and reads full descriptions from synced files when it needs them. Cursor reported that this cut total agent tokens by 46.9 percent in runs that called an MCP tool, with results varying by server count."
  - q: "What is MCP tool search?"
    a: "Tool search swaps a long list of tool definitions for one small search tool. The model searches the catalog and only the matching definitions load into context. In Anthropic's example, this cut the context used before any work from about 77,000 tokens to about 8,700, and it improved tool selection accuracy in Anthropic's own tests."
  - q: "Do MCP tool definitions cost money?"
    a: "Yes, if you pay per token. Every tool definition loaded into a request counts as input tokens, even when the model never calls that tool. Deferring unused tools with tool search, disconnecting idle servers and keeping tool results small all lower the bill. A stable tool list also lets prompt caching cut the repeat cost."
  - q: "Why does my AI say the context window is full?"
    a: "Everything in a chat shares one window: system instructions, tool definitions, your messages, the model's replies and every tool result. Long chats and large tool outputs fill it fastest. Start a fresh chat, turn off MCP servers you are not using and ask for filtered results instead of full exports."
---
The first MCP server you connect feels free. By the fifth, replies slow down, the model starts reaching for the wrong tool and long chats hit the context limit early.

The cause is usually not the model or the server. It is the tool list itself, which many clients send in full before you type a word. This guide shows how big that list gets, which clients cap it, and what actually brings it down.

## What MCP token limits really are

MCP itself sets no token limit. The limit is the model's context window, and MCP tool definitions take a fixed slice of it on every request.

Everything in a chat shares that one window:

- the system prompt and your instructions
- tool definitions from every connected [MCP server](/blog/what-is-an-mcp-server/)
- your messages and the model's replies
- tool results, such as a list of 300 orders

A tool definition has three parts: a name, a description written for the model, and a JSON schema for its inputs. A business API tool with many optional fields can run to hundreds of tokens on its own. Unless the client defers them, all of those definitions travel with every request, whether the model uses them or not.

## How much context MCP tools use

Anthropic's published numbers show a few popular servers using tens of thousands of tokens before any work starts. These figures come from its advanced tool use post of 24 November 2025.

| Server | Tools | Approximate tokens |
|---|---|---|
| GitHub | 35 | 26,000 |
| Slack | 11 | 21,000 |
| Sentry | 5 | 3,000 |
| Grafana | 5 | 3,000 |
| Splunk | 2 | 2,000 |
| **Total** | **58** | **55,000** |

The same post puts a Jira server at about 17,000 tokens on its own. Anthropic says it has seen tool definitions take 134,000 tokens before optimization.

Tool count is a poor guide to cost. Slack's 11 tools cost almost as much as GitHub's 35, because description length and schema size matter more than the number of tools.

The flow is simple:

`Connected MCP servers -> tool definitions -> every request -> model context`

## Why too many MCP tools hurt

Too many MCP tools hurt because the model has to choose among more similar options with less room left for the actual task. The damage shows up in four places.

**Less room for work.** Every token spent on definitions is one fewer for documents, data and chat history.

**Lower accuracy.** Anthropic's tool search docs say selection gets worse once more than 30 to 50 tools are available. In Anthropic's internal tests on large tool libraries, tool search raised accuracy from 49% to 74% on Claude Opus 4, and from 79.5% to 88.1% on Opus 4.5.

**Higher cost.** Definitions are input tokens, so per-token billing charges you for them on every turn.

**Name clashes.** Two servers may both offer `search` or `create_contact`. The MCP tools specification says clients that combine servers should disambiguate names, for example with a prefix, but not every client does.

Tool results add to the load. Claude Code warns when one MCP tool result passes 10,000 tokens, and caps results at 25,000 tokens by default through `MAX_MCP_OUTPUT_TOKENS`.

## MCP tool limits by client

Only some clients publish a hard MCP tool limit, and the trend is toward loading tools on demand. These are the limits stated in each vendor's own docs in December 2026.

| Client | Hard cap | How it handles many tools |
|---|---|---|
| VS Code (GitHub Copilot) | 128 tools per request | Deselect tools in the picker. Experimental virtual tools group the rest |
| Claude Code | None. The context window is the limit | Tool search on by default. Only names and server instructions load at start |
| Claude API | Up to 10,000 deferred tools per request | Tool search tool with `defer_loading` per tool or on the MCP toolset |
| Cursor (now Grok Build) | None stated | Tool names up front, full descriptions read from synced files |

Past VS Code's cap, a request fails with the message "Cannot have more than 128 tools per request". In the other clients, nothing stops you from adding tools. The context window and accuracy decide how far you can go.

Client rules change often. Check the docs before you plan a setup with dozens of servers.

## Signs that MCP tools are crowding your context

You can usually spot a crowded context from how the client behaves before you ever count a token. These are the common symptoms and what tends to cause them.

| Symptom | Likely cause | First thing to try |
|---|---|---|
| The model calls a similar but wrong tool | Too many overlapping tools loaded | Turn off servers the task does not need |
| Replies get slow from the first message | Large tool definitions sent on every turn | Turn on tool search or deferred loading |
| Long chats end early or forget the start | Tool results piling up in history | Start a fresh chat and ask for filtered results |
| A request fails with a tool count error | A client cap, such as VS Code's 128 | Deselect tools or enable virtual tools |
| Bills rise while usage feels flat | Definitions billed as input tokens each turn | Defer unused tools and keep the list stable for caching |

If you use the Claude API, the response's usage field shows input tokens per request. Compare a request with your MCP servers attached against one without them. The gap is roughly what your tool definitions cost.

## How to cut MCP token usage

The quickest fixes are to connect fewer servers, turn on tool search, and keep tool results small. Most teams need two or three of these, not all of them.

### Connect only what the task needs

Turn off servers a task does not use. VS Code lets you deselect single tools or whole servers per chat. Claude lets you switch tools off per conversation. A reporting session rarely needs your code host, and a coding session rarely needs your ad accounts.

### Split work by role

Give each kind of work its own setup. A marketing setup might hold ads, analytics and email. A support setup might hold the help desk and the store. Each one loads a short list, and neither sees tools it has no reason to call. This also narrows what a prompt injection could reach, which our [MCP security best practices](/blog/mcp-security-best-practices/) cover in more depth.

### Turn on tool search

With tool search, the model gets one small search tool instead of every definition. In Anthropic's example, context used before any work fell from about 77,000 tokens to about 8,700, and its docs say the saving is typically over 85 percent.

- **Claude API:** add the tool search tool and set `defer_loading` on the MCP toolset's default config, or per tool.
- **Claude Code:** on by default.
- **Cursor:** dynamic context discovery, which Cursor said cut total agent tokens by 46.9% in runs that used an MCP tool.
- **VS Code:** virtual tools, set by `github.copilot.chat.virtualTools.threshold`.

Anthropic suggests tool search once you have 10 or more tools, or more than 10,000 tokens of definitions. It also advises keeping the three to five tools you use most loaded at all times. Definitions still count as input tokens once they load, so search reduces the bill rather than removing it.

### Ask for smaller tool results

A narrow question returns fewer rows. Compare these two requests:

> Show me all my orders.

> Show orders over $500 from the last 7 days with order number, customer email and total. Leave out line items.

The second returns a short table. The first can return thousands of rows and push earlier context out of the window.

The same applies to finance and analytics:

> Give me last month's profit and loss summary by category. Do not list individual transactions.

> From GA4, show the top 20 landing pages by sessions last week with sessions, conversions and revenue only.

### Prefer servers with a few general tools

Some servers expose a small set of general tools in place of hundreds of narrow ones. Stripe's MCP server offers generic tools to search, describe, read and write across its API, which Stripe says reaches much of the API without growing the context window. HighLevel's server takes a similar approach, with a few tools to find, describe and run operations.

The trade-off is an extra step. The model searches or describes before it calls, which adds a round trip but keeps the definitions you pay for small.

### If you build a server, keep the list short and stable

The 2026-07-28 MCP specification says servers should return `tools/list` in a deterministic order. A stable order lets clients cache the list, which raises prompt cache hit rates. Short, precise descriptions help both accuracy and cost.

The MCP roadmap published in August 2026 also lists progressive discovery under improved primitives, so expect more of this pattern in the protocol itself.

## Common mistakes with MCP context

Most context problems come from a handful of habits.

- **Connecting everything just in case.** Each idle server still costs tokens on every request unless your client defers it.
- **Judging cost by tool count.** Eleven verbose tools can cost more than thirty terse ones.
- **Turning tool search off to see every tool.** You trade a little convenience for a lot of context.
- **Asking for raw exports.** A full order or invoice dump can fill the window in one call.
- **Running one endless chat.** Old tool results stay in context until the chat ends. Start fresh when the topic changes.

## Using many business tools without filling the context

A hosted MCP service can make this problem worse or better, depending on how it loads tools. One that exposes every operation of every connected provider at once would blow past any client limit.

Awwtomation serves 400+ business tools from one hosted MCP URL, and loads a curated tool set for each connected provider by default. The rest of each provider's API stays reachable through on-demand tool search on every plan. Each provider gets helper tools, `<provider>_search_tools`, `<provider>_describe_tool` and `<provider>_raw_operation`, so the model loads a definition only when a task needs it.

You also control reach at sign-in. Each AI client signs in separately and you tick which connections it may use, so a support client never loads your ad accounts. Tool calls are never metered on our side, though your model provider still bills the tokens.

If you only use one tool, that vendor's own server may be smaller still. To see what each provider exposes, browse the [MCP server catalog](/mcp-servers/), check how [Claude Code handles MCP](/ai-clients/claude-code/), read [how to choose an MCP provider](/blog/how-to-choose-an-mcp-provider/), or compare plans on the [pricing page](/pricing/).

## Sources

- Anthropic, Introducing advanced tool use (24 November 2025): https://www.anthropic.com/engineering/advanced-tool-use
- Claude docs, Tool search tool: https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool
- Claude docs, MCP connector toolset configuration: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
- Claude Code docs, MCP: https://code.claude.com/docs/en/mcp
- VS Code docs, Use tools in chat: https://code.visualstudio.com/docs/agents/run/tools
- GitHub Blog, Making Copilot smarter with fewer tools: https://github.blog/ai-and-ml/github-copilot/how-were-making-github-copilot-smarter-with-fewer-tools/
- Cursor, Dynamic context discovery (6 January 2026): https://cursor.com/blog/dynamic-context-discovery
- Grok Build docs (formerly Cursor), MCP: https://docs.grok.com/build/agents-window/mcp
- Stripe, MCP server docs: https://docs.stripe.com/mcp
- HighLevel, MCP server docs: https://marketplace.gohighlevel.com/docs/other/mcp
- MCP specification 2026-07-28, Tools: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- MCP roadmap (22 August 2026): https://blog.modelcontextprotocol.io/posts/mcp-roadmap/

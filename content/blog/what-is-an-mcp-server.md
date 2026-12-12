---
title: "What Is an MCP Server? Meaning, Examples and How It Works"
description: "What is an MCP server? A program that gives AI apps tools and data from one system. Learn how MCP servers work, local vs remote, and see real examples."
h1: "What Is an MCP Server, and How Does It Work?"
slug: "/blog/what-is-an-mcp-server/"
category: "MCP basics"
primary_keyword: "what is an mcp server"
secondary_keywords: ["mcp server meaning", "mcp server example", "how do mcp servers work", "mcp server examples", "what does an mcp server do"]
date: "2026-12-06"
updated: "2026-12-12"
summary: "An MCP server is a program that exposes one system, such as Shopify, GitHub or a folder of files, to AI apps through the Model Context Protocol. It lists the tools, resources and prompts it offers, runs a tool when the AI calls it, and returns the result, usually by calling that system's own API."
faq:
  - q: "What is an MCP server in simple terms?"
    a: "An MCP server is a program that lets an AI app use another system. It tells the app which actions it offers, runs one when the AI asks, and sends back the result. A GitHub MCP server, for example, lets an assistant read issues and work with pull requests."
  - q: "What is the difference between an MCP server and an MCP client?"
    a: "The server offers tools and data from one system. The client is the connector inside the AI app that talks to one server. When you add three servers to an app such as VS Code or Claude Desktop, the app creates three clients, one for each connection."
  - q: "What is an example of an MCP server?"
    a: "GitHub's MCP server is a well-known example. It lets an AI app browse repositories, manage issues and pull requests, and check workflow runs. Others include Sentry's server for error tracking and the Filesystem and Git reference servers, which the MCP project maintains as teaching examples."
  - q: "How do MCP servers work?"
    a: "The AI app first asks the server for its list of tools. When you ask a question, the model picks a tool and the app sends the call. The server checks the inputs, does the work, often through the product's API, and returns text or structured data for the model to use."
  - q: "Where do MCP servers run?"
    a: "Either on your computer or on the internet. A local server is started by your AI app and talks over stdio, which suits files and developer tools. A remote server lives at a URL and talks over Streamable HTTP, which suits business apps, teams and browser-based assistants."
  - q: "Do I need to build my own MCP server?"
    a: "Usually not. Many products now offer an official MCP server, and hosted providers run servers for many business tools at once. Building your own makes sense for internal systems or custom logic. Official SDKs exist for TypeScript, Python, C#, Go, Rust, Ruby, Java and more."
  - q: "Are MCP servers safe?"
    a: "A server is code that acts with your credentials, so trust depends on who runs it. Check the maintainer, read the tool list, and note which tools can write or delete. Start read-only. Clients must treat a tool's safety hints as untrusted unless the server itself is trusted."
  - q: "Can one MCP server connect to many tools?"
    a: "Most servers cover one product, such as GitHub or Sentry. Some hosted providers put many products behind a single server URL and sign-in, so one connection in your AI app reaches several tools. Each product still has its own tools and its own connected account underneath."
---
The word server suggests a machine humming in a data center. Here it just means software that answers requests. An MCP server can be a small process on your laptop or a service on the internet, and either way you never touch hardware.

This guide covers the server side of MCP: what a server offers, how a request moves through it, where servers run and who builds them. If the protocol itself is new to you, start with [what MCP is and why it matters](/blog/what-is-mcp/).

## MCP server meaning

An MCP server is a program that speaks the Model Context Protocol on behalf of one system, so AI apps can use that system without a custom integration. The MCP docs describe servers as "programs that expose specific capabilities to AI applications." Each server usually wraps one thing, such as Sentry, GitHub or a folder of files.

Three roles meet in every MCP connection:

- The **host** is the AI app you use, such as Claude Desktop, ChatGPT or VS Code.
- The **client** is a connector the host creates for each server.
- The **server** is the program at the other end, offering tools and data.

You choose the host and the servers. The host manages the clients for you.

## What does an MCP server do?

An MCP server offers up to three kinds of building blocks: tools the model can call, resources the app can read and prompts the user can pick.

| Building block | What it is | Business example | Who decides when it is used |
|---|---|---|---|
| Tools | Actions with defined inputs | Search orders, create an invoice, send a message | The model |
| Resources | Data the app reads by URI | A file, a database schema, a price list | The app |
| Prompts | Reusable instruction templates | Weekly sales review, summarize my meetings | The user |

Most business servers center on tools, because tools let an AI read and change records. Here is a tool definition for a made-up order search:

```json
{
  "name": "search_orders",
  "title": "Search orders",
  "description": "Find orders by status, date range or customer email",
  "inputSchema": {
    "type": "object",
    "properties": {
      "status": { "type": "string", "enum": ["open", "fulfilled", "refunded"] },
      "created_after": { "type": "string", "format": "date" },
      "customer_email": { "type": "string" }
    }
  },
  "annotations": { "readOnlyHint": true }
}
```

The model reads the name and description to judge when the tool fits, and the input schema tells it which arguments are valid. The `readOnlyHint` annotation says the tool changes nothing. It is only a hint, though, and the spec tells clients to treat annotations as untrusted unless the server is trusted.

The spec also suggests naming rules. Tool names should be 1 to 128 characters and use only letters, digits, underscores, hyphens and dots.

## How do MCP servers work?

MCP servers work in a loop: the app discovers the server's tools, the model picks one, and the server runs it and returns the result.

`You -> AI app (host) -> MCP client -> MCP server -> provider API`

| Step | What happens | Who does it |
|---|---|---|
| Discover | The client asks for the tool list with `tools/list` | AI app |
| Choose | The model reads tool names and descriptions and picks one | Model |
| Confirm | The app may ask you to approve the call | You |
| Call | The client sends `tools/call` with arguments | AI app |
| Run | The server checks the inputs and calls the provider's API with its credential | Server |
| Answer | The result comes back, and the model writes its reply | Server, then model |

The model never talks to the provider directly. It sees tool definitions and tool results, nothing more. The server holds the credential and decides which actions exist, so your choice of server is the main control over what an AI can touch.

Failures come back in two forms. A malformed request gets a protocol error, while a failed action, such as a bad date, returns as a tool result flagged as an error. That lets the model fix its input and try again.

For message formats, versions and transports in depth, read our [Model Context Protocol deep dive](/blog/model-context-protocol/).

## Local vs remote MCP servers

A local MCP server runs on your computer and talks over stdio, while a remote server runs at a URL and talks over Streamable HTTP.

| | Local server | Remote server |
|---|---|---|
| Where it runs | On your machine, started by the AI app | As a web service at a URL |
| Transport | stdio | Streamable HTTP |
| Sign-in | Credentials from environment variables | OAuth 2.1, if the server requires sign-in |
| Works in web apps such as claude.ai | No | Yes |
| Shared across a team | No | Yes |
| Who keeps it running | You | The provider |
| Best for | Files, local repos, developer tools | SaaS tools, teams, several devices |

Web assistants need the remote kind. Claude reaches custom connectors from Anthropic's cloud rather than your device, so the server must be reachable on the public internet. ChatGPT is the same: you add a remote server from Plugins as a custom MCP server, and it cannot start one on your computer.

Some products offer both kinds. GitHub runs a hosted server and also ships one you can run locally. Sentry hosts a remote server with OAuth sign-in, and its command-line tool can start a local one.

Our comparison of [remote vs local MCP servers](/blog/remote-vs-local-mcp-servers/) goes deeper into the trade-offs.

## Who builds MCP servers?

MCP servers come from four kinds of builders: product vendors, the MCP project itself, independent developers and hosted providers.

| Type | Who builds it | Examples | What to check |
|---|---|---|---|
| Vendor | The company behind the product | GitHub, Sentry | Which operations it exposes |
| Reference | The MCP project | Filesystem, Git, Fetch, Memory, Time | Built for learning, not production |
| Community | Independent developers | Open-source servers on GitHub | Maintainer, last update, permissions |
| Hosted provider | A company that runs servers for many products | Business tool platforms | Security docs, catalog, pricing |

"Official" can mean two things. It can mean built by the product's vendor, or listed in the MCP Registry, a metadata catalog of public servers that the project runs in preview. The registry stores metadata, not code, and mainly feeds other directories.

The reference servers need a caveat. The MCP project keeps a small set, including Everything, Fetch, Filesystem, Git, Memory, Sequential Thinking and Time, and calls them educational examples. Earlier servers for GitHub, Slack, Google Drive, PostgreSQL and Puppeteer now sit in an archive, so check a server's README before you rely on it.

## MCP server examples

Well-known MCP server examples include GitHub's and Sentry's servers for remote use, and the Filesystem and Git reference servers for local use.

| Server | Built by | Runs | What it lets an AI do |
|---|---|---|---|
| GitHub MCP server | GitHub | Remote or local | Browse code, manage issues and pull requests, check Actions runs |
| Sentry MCP server | Sentry | Remote, or local through Sentry's CLI | Search errors, triage issues, analyze performance |
| Filesystem | MCP project | Local | Read and write files inside folders you allow |
| Git | MCP project | Local | Read, search and change Git repositories |
| Fetch | MCP project | Local | Fetch web pages and convert them for the model |

### Business tool servers in action

Business servers wrap SaaS apps such as Shopify, HubSpot or GA4. Here is how three requests play out.

> Which products sold fewer than 10 units in the last 30 days but still have more than 100 in stock?

A [Shopify MCP server](/mcp-servers/shopify/) answers this with two reads: recent orders and current inventory. Nothing in the store changes.

> Create a follow-up task for every HubSpot deal over $10,000 with no activity in 14 days.

This request writes data. It should run only where write access is switched on, and only after the read answers have proved reliable.

> Which Meta Ads campaigns drove the most GA4 purchases last week?

Two servers answer together. The model calls each one and joins the numbers itself, so check the first few answers against a report you trust.

## Common misconceptions about MCP servers

The biggest misconception is that a connected server lets the AI do anything, when it can only call the tools that server lists.

- **"Connecting a server gives the AI free rein."** The model sees only listed tools, and the spec says a human should be able to deny any call. Apps differ in how they do this, and Claude's help center notes that Anthropic does not verify custom connectors.
- **"A read-only hint is a guarantee."** Annotations are claims made by the server. Read the tool list yourself.
- **"The vendor's server covers the whole API."** The vendor decides which operations to expose. If your task needs one it left out, you need a broader server.
- **"More tools are always better."** Every tool definition the app loads takes room in the model's context window. Our guide to [MCP token limits](/blog/mcp-token-limits/) explains the trade-off.
- **"One server covers every product."** A server usually wraps one product. Hosted providers group many behind one sign-in, but each product keeps its own tools and account.

## How to get an MCP server

You can get an MCP server four ways: use the vendor's own, build one with an official SDK, use a hosted provider, or have your agent call paid tools through a marketplace.

- **Use the vendor's server.** Search the product's docs for "MCP". This suits one product you use heavily.
- **Build your own.** This suits internal systems. Tier 1 SDKs cover TypeScript, Python, C#, Go, Rust and Ruby, and the MCP Inspector helps you test. You own hosting, sign-in and upkeep.
- **Use a hosted provider.** This suits teams that need several business tools without running servers.
- **Use a pay-per-call marketplace.** This suits agents that need paid data and tools from several providers, without a subscription to each.

<aside class="pick" aria-label="Pay-per-call marketplace: Delegate">
<p class="pick__label">Pay-per-call marketplace</p>
<p class="pick__name"><a target="_blank" rel="noopener" href="https://dlgt.io/">Delegate</a><span>dlgt.io</span></p>
<p>Delegate is a marketplace where AI agents pay per call for over a thousand APIs, tools and data sources, reached over MCP by any MCP-capable agent. Providers pass a KYB-type check, and listings are benchmarked continuously against delivered results, with rank coming from verified outcomes and no paid placement.</p>
<dl>
<div><dt>Best for</dt><dd>Agents that need paid data and tools from several providers, with a quote before each job.</dd></div>
<div><dt>Pricing</dt><dd>No subscription. Each job is quoted before it runs and billed per result.</dd></div>
<div><dt>Limitation</dt><dd>Delegate lists paid services an agent calls, not open source servers to install yourself.</dd></div>
</dl>
</aside>

Before you connect any server, ask five questions:

- Who maintains it, and when was it last updated?
- Which tools can write or delete?
- Where does the provider credential live?
- How do you revoke access later?
- Does your AI app support its transport and sign-in?

Awwtomation is one hosted provider for business tools. It runs MCP servers for 400+ tools across ecommerce, advertising, analytics, payments, CRM and support, all behind one hosted MCP URL, with nothing to deploy. Provider credentials are encrypted on its side and never reach the AI client.

It does not cover local files or Git repos, so keep a local server for those. Browse the [MCP server catalog](/mcp-servers/) or see our picks of the [best MCP servers by use case](/blog/best-mcp-servers/).

## Sources

- MCP docs, Understanding MCP servers: https://modelcontextprotocol.io/docs/learn/server-concepts
- MCP docs, Architecture overview: https://modelcontextprotocol.io/docs/learn/architecture
- MCP specification, Tools (2026-07-28): https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- MCP Registry: https://modelcontextprotocol.io/registry/about
- MCP SDKs: https://modelcontextprotocol.io/docs/sdk
- MCP reference servers: https://github.com/modelcontextprotocol/servers
- GitHub MCP server: https://github.com/github/github-mcp-server
- Sentry MCP server: https://mcp.sentry.dev/
- Claude Help Center, custom connectors: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- OpenAI Help Center, Connecting custom MCP servers in ChatGPT: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt

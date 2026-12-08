---
title: "Remote vs Local MCP Servers: stdio vs Streamable HTTP"
description: "Remote vs local MCP servers compared: stdio on your machine or Streamable HTTP at a URL. See how setup, sign-in, security and client support differ."
h1: "What Is the Difference Between Remote and Local MCP Servers?"
slug: "/blog/remote-vs-local-mcp-servers/"
category: "MCP basics"
primary_keyword: "remote vs local mcp servers"
secondary_keywords: ["remote mcp server", "local mcp server", "stdio vs streamable http", "remote vs local mcp server"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "A local MCP server runs on your own computer, started by the AI client and connected over stdio. A remote MCP server runs on the internet at a URL and talks over Streamable HTTP, usually with OAuth sign-in. Use local for files and developer tools, and remote for SaaS data, teams and web clients."
faq:
  - q: "What is the difference between a local and a remote MCP server?"
    a: "A local MCP server is a program your AI client starts on your computer and talks to over stdio. A remote MCP server is a web service at a URL that clients reach over Streamable HTTP, usually with OAuth sign-in. The tools look the same to the model; what changes is where the code runs and who holds the credentials."
  - q: "What is the difference between stdio and Streamable HTTP?"
    a: "With stdio, the client launches the server as a subprocess and they exchange JSON-RPC messages over standard input and output. With Streamable HTTP, the server is an independent process with one HTTP endpoint that accepts POST requests and can stream replies with Server-Sent Events. stdio suits local tools; Streamable HTTP suits shared and remote servers."
  - q: "Is SSE deprecated in MCP?"
    a: "Yes. The standalone HTTP+SSE transport from the 2024-11-05 spec was replaced by Streamable HTTP in 2025-03-26, and the 2026-07-28 revision lists it as deprecated. Streamable HTTP can still use SSE to stream responses. Some clients, including ChatGPT and Cursor, still accept SSE servers for compatibility, but new servers should use Streamable HTTP."
  - q: "Can ChatGPT or Claude use a local MCP server?"
    a: "ChatGPT cannot. It connects only to remote servers with a public HTTPS endpoint, or through OpenAI's Secure MCP Tunnel. Claude on the web connects from Anthropic's cloud, so it cannot reach localhost either. Claude Desktop and Claude Code can run local servers, and so can Cursor and Codex."
  - q: "What is a remote MCP server?"
    a: "A remote MCP server is an MCP server that runs as a web service instead of on your computer. You add its URL to an AI client, sign in, usually with OAuth, and the client sends requests over Streamable HTTP. Vendors, hosting providers or your own team can run one, and many users can share it."
  - q: "What is a local MCP server?"
    a: "A local MCP server is a program on your own machine that your AI client launches when it starts. It usually talks over stdio and reads credentials from environment variables or a config file. It can reach local files, databases and developer tools, and it runs with your user permissions, so install only servers you trust."
  - q: "Are remote MCP servers secure?"
    a: "They can be, if the operator follows the authorization spec. It calls for OAuth 2.1 with PKCE, tokens issued for that one server, and no token passthrough to other services. Check where the provider stores your credentials, what it logs, and how you revoke access. Start with read-only tools until you trust the setup."
  - q: "Are local MCP servers safer than remote ones?"
    a: "Not always. A local server runs code with your user permissions, and the MCP security guide warns about malicious startup commands and malicious payloads inside servers. Local configs also often hold API keys in plain text. Local wins when data must never leave your machine. For cloud data, a trusted remote server with OAuth can carry less risk."
---
Every MCP server does the same job: it offers tools, and sometimes resources and prompts, to an AI client. Remote and local servers differ in where that code runs, how the client reaches it, and who holds the credentials.

That difference decides which clients can use a server, how sign-in works, and what can go wrong. It also explains why a server that works in Claude Desktop can fail in ChatGPT. If MCP servers are new to you, start with [what an MCP server is](/blog/what-is-an-mcp-server/).

*Spec details checked against MCP revisions 2025-11-25 and 2026-07-28 and client docs, December 2026.*

## What is a local MCP server?

A local MCP server is a program that runs on your own computer, launched by your AI client and connected to it over stdio.

The client reads a command from its config, such as `npx` or `uvx` with a package name, and starts the server as a subprocess. The two exchange newline-delimited JSON-RPC messages over standard input and output. The server writes logs to standard error, and it stops when the client quits.

A local server can reach whatever your user account can reach: files, a local database, Git or a browser. That is its strength and its risk.

Credentials usually come from environment variables. The authorization spec says stdio servers should not use its OAuth flow and should read credentials from the environment instead.

Local servers can also speak HTTP on localhost. In that case the spec says they should bind to 127.0.0.1, must validate the Origin header, and should authenticate connections, which guards against DNS rebinding.

## What is a remote MCP server?

A remote MCP server is a web service at a URL that many clients and users can reach over Streamable HTTP.

You paste the URL into your client and sign in. Behind the scenes, the server answers the first unauthorized request with a 401 that points to its protected resource metadata (RFC 9728). The client then finds the authorization server, runs OAuth 2.1 with PKCE in your browser, and receives a token issued for that one server.

The server holds the upstream credentials for the tool it wraps, such as a Shopify or HubSpot token. The spec forbids passing the client's token through to that upstream API, so the server uses its own.

Web and mobile clients depend on remote servers. Claude on the web, for example, reaches custom connectors from Anthropic's cloud, so a localhost address can never work there.

## Remote vs local MCP servers at a glance

Local servers trade reach for direct access to your machine, while remote servers trade some trust in an operator for zero install and shared access.

| | Local MCP server | Remote MCP server |
|---|---|---|
| Where it runs | Your computer | A cloud or company server |
| Transport | stdio, sometimes HTTP on localhost | Streamable HTTP |
| How you add it | A command in a config file, or a packaged extension | A URL |
| Sign-in | Credentials from environment variables | OAuth 2.1 with PKCE, or a key |
| Where secrets live | On your machine, often in a config file | With the server operator |
| Access to local files | Yes | No |
| Works in web and mobile clients | No | Yes |
| Users | One person, one client | Many people and clients |
| Updates | Each machine updates on its own | The operator updates once |
| Availability | While your client runs | Always on, if run well |
| Main risk | Code running with your permissions | Trusting a third party with access |
| Best for | Files, code, local databases | SaaS tools, teams, web clients |

## stdio vs Streamable HTTP

stdio is a pipe between two processes on one machine, while Streamable HTTP is a network protocol with one endpoint that any authorized client can call.

The MCP spec defines these two standard transports. Its 2025-11-25 revision says clients should support stdio whenever possible. Streamable HTTP arrived in 2025-03-26 and replaced the older HTTP+SSE transport.

| | stdio | Streamable HTTP |
|---|---|---|
| Connection | The client starts the server as a subprocess | The client sends HTTP POST requests to one endpoint |
| Messages | Newline-delimited JSON-RPC on stdin and stdout | JSON-RPC in HTTP bodies, optionally streamed with SSE |
| Sessions | The life of the process | The MCP-Session-Id header in 2025-11-25, removed in 2026-07-28 |
| Sign-in | Environment variables | OAuth 2.1 under the authorization spec |
| Clients per server | One | Many |
| Typical use | Local tools and development | Hosted and shared servers |

The 2026-07-28 revision reworks Streamable HTTP in ways that matter to anyone running a server:

- **Stateless requests.** The initialize handshake and the MCP-Session-Id header are gone. Each request carries its own protocol version and capabilities.
- **New required headers.** Requests carry MCP-Protocol-Version, Mcp-Method and Mcp-Name.
- **No standalone stream.** The GET stream gives way to a subscriptions/listen method, and resumability is removed.
- **SSE formally deprecated.** The old HTTP+SSE transport is now marked deprecated.
- **Fallback.** Clients that support both eras try the new style first, then fall back to initialize.

Many servers and clients still negotiate 2025-11-25 or earlier. Check which revision a client and server agree on before you rely on newer behavior.

## How does authorization differ?

Local servers take credentials from their environment, while remote servers sign users in with an OAuth flow defined by the MCP authorization spec.

- **Local.** You put an API key or token in an environment variable or config file. Anyone who can read that file can use the key.
- **Remote discovery.** The client finds the authorization server through RFC 9728 metadata, then runs OAuth 2.1 with PKCE.
- **Token audience.** The client names the server with a resource indicator (RFC 8707), so the token works for that server only.
- **Client registration.** The 2026-07-28 spec prefers Client ID Metadata Documents. Dynamic Client Registration still works for compatibility but is now deprecated, and pre-registered clients remain an option.
- **No passthrough.** A remote server must reject tokens not issued for it, and it must not forward the client's token upstream.

Authorization is optional in the spec. Still, any remote server that touches business data should require it. The [guide to MCP OAuth](/blog/mcp-oauth-explained/) explains the flow in more detail.

## Which clients support remote and local servers?

Desktop and developer clients usually support both kinds of server, while web clients support remote servers only.

| Client | Local servers | Remote servers | Notes |
|---|---|---|---|
| Claude on the web | No | Yes, as custom connectors | Connects from Anthropic's cloud |
| Claude Desktop | Yes, via config file or desktop extension | Yes, through your Claude account | Local servers stay in Desktop |
| Claude Code | Yes | Yes, HTTP recommended | Its docs mark SSE as deprecated |
| ChatGPT | No | Yes, SSE or streaming HTTP | Web only, with a Secure MCP Tunnel for private networks |
| Codex | Yes | Yes, Streamable HTTP | OAuth with CIMD or DCR |
| Cursor | Yes | Yes, Streamable HTTP or SSE | OAuth supported |

The [AI clients overview](/ai-clients/) covers more clients. The [Claude Code client guide](/ai-clients/claude-code/) shows a client that mixes both kinds.

## Which one should you use?

Use a local server when the data or tool lives on your machine, and a remote server when it lives in a SaaS app or must be shared.

### Choose a local server when

- You work with files, a Git repo or a local database.
- Data must not leave the device.
- You are building a server and want the fastest test loop.
- The tool needs no account at all.

### Choose a remote server when

- The data already lives in a SaaS tool such as Shopify, HubSpot or GA4.
- You use ChatGPT, Claude on the web or a phone.
- A team needs the same access with one sign-in flow and central revocation.
- You want API keys off laptops.

### A mixed setup is normal

Many developers run local servers for the repo and remote servers for business data. Clients treat both the same once connected, so one prompt can use both:

> Read the release notes in this repo, then list the HubSpot deals whose contacts asked for those fixes.

The file read goes to a local server over stdio. The HubSpot lookup goes to a remote server over Streamable HTTP.

## Common misconceptions about remote and local MCP

The most common mistake is to treat local as automatically safe and remote as automatically risky.

- **Local is always safer.** The MCP security guide lists malicious startup commands, malicious payloads inside servers, and DNS rebinding against servers left running on localhost. A local server runs with your privileges. See [MCP security best practices](/blog/mcp-security-best-practices/).
- **Remote means a copy of my data.** Not by default. A remote server can relay requests to the upstream API without storing results. Ask the operator what it logs and for how long.
- **SSE is a transport to build on.** HTTP+SSE is deprecated. Streamable HTTP can still stream with SSE, which is a different thing.
- **Every client supports both.** Web clients support remote servers only.
- **OAuth is mandatory.** The spec makes authorization optional, though a server that touches business data should use it.

## Getting started with either kind

Start from where your data lives. For data on your machine, pick a well-known local server and limit what it can touch. For data in SaaS tools, use a vendor's server, run your own, or use a hosting provider.

Running your own remote server means you own OAuth, uptime and API changes. The [checklist for choosing an MCP provider](/blog/how-to-choose-an-mcp-provider/) covers the hosted side, including billing and access control.

Awwtomation is one hosted option for business tools. It serves every connected tool from one hosted MCP URL over Streamable HTTP with OAuth, and it does not support the older SSE transport.

It negotiates MCP revisions up to 2025-11-25 and covers SaaS tools only, so keep a local server for files and code. The [MCP server catalog](/mcp-servers/) shows what it connects.

## Sources

We checked these pages in December 2026.

- MCP specification 2025-11-25, Transports: https://modelcontextprotocol.io/specification/2025-11-25/basic/transports
- MCP specification 2026-07-28, Transports: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
- MCP specification 2026-07-28, Streamable HTTP: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- MCP specification 2026-07-28, Changelog: https://modelcontextprotocol.io/specification/2026-07-28/changelog
- MCP specification 2026-07-28, Authorization: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- MCP Security Best Practices: https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices
- Anthropic Help Center, Get started with custom connectors using remote MCP: https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- Claude Code docs, MCP: https://code.claude.com/docs/en/mcp
- OpenAI Help Center, Connecting custom MCP servers in ChatGPT: https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt
- OpenAI developer docs, Add custom MCP server: https://developers.openai.com/api/docs/guides/custom-mcp-server
- OpenAI Codex docs, MCP: https://developers.openai.com/codex/mcp
- Cursor docs, MCP: https://cursor.com/docs/context/mcp

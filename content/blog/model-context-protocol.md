---
title: "Model Context Protocol Specification: A Technical Guide"
description: "The Model Context Protocol is the open spec linking AI apps to tools. See its architecture, JSON-RPC, transports, OAuth and every revision to 2026-07-28."
h1: "Model Context Protocol: How the MCP Specification Works"
slug: "/blog/model-context-protocol/"
category: "MCP basics"
primary_keyword: "model context protocol"
secondary_keywords: ["mcp model context protocol", "model context protocol specification", "mcp spec 2025-11-25", "mcp spec 2026-07-28", "mcp specification versions"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "The Model Context Protocol (MCP) is an open specification for connecting AI applications to external tools and data. A host runs one client per server, and they exchange JSON-RPC 2.0 messages over stdio or Streamable HTTP. Servers offer tools, resources and prompts. The current revision, 2026-07-28, made the core protocol stateless."
faq:
  - q: "What is the Model Context Protocol?"
    a: "The Model Context Protocol is an open standard that defines how AI applications connect to external systems. It sets the roles (host, client and server), the JSON-RPC messages they exchange, the transports that carry them and an OAuth-based authorization model for remote servers. Anthropic released it in November 2024."
  - q: "What is the latest MCP spec version?"
    a: "The current revision is 2026-07-28. It removed the initialize handshake and protocol sessions, added server/discover and multi round-trip requests, and deprecated roots, sampling, logging and Dynamic Client Registration. The previous revision, 2025-11-25, remains common because SDKs and clients adopt new revisions on their own schedules."
  - q: "What changed in the MCP spec 2025-11-25?"
    a: "Revision 2025-11-25 made Client ID Metadata Documents the recommended way to register OAuth clients, added OpenID Connect Discovery, incremental scope consent and URL-mode elicitation, introduced experimental tasks and icons, set JSON Schema 2020-12 as the default dialect, and formalized governance with working groups and SDK tiers."
  - q: "What changed in MCP 2026-07-28?"
    a: "The 2026-07-28 revision made the core stateless. Each request now carries its protocol version and client capabilities in _meta, servers implement server/discover, and multi round-trip requests replace server-initiated requests. It added routing headers and cache hints, moved tasks to an extension, and deprecated roots, sampling, logging and the old HTTP+SSE transport."
  - q: "Does MCP use JSON-RPC?"
    a: "Yes. Every MCP message is a JSON-RPC 2.0 request, response or notification, whatever the transport. Requests carry a method such as tools/list or tools/call, an id and parameters. Responses return either a result or an error, and tool failures come back as results flagged with isError."
  - q: "What transports does MCP support?"
    a: "MCP defines two standard transports. Stdio runs a local server as a subprocess and passes newline-delimited messages. Streamable HTTP sends each message as a POST to one endpoint and replies with JSON or a request-scoped SSE stream. The older HTTP+SSE transport is deprecated, and custom transports are allowed."
  - q: "Who maintains the Model Context Protocol?"
    a: "MCP's maintainers run the protocol, with David Soria Parra and Den Delimarsky among its lead maintainers. Since December 2025 it has been a project of the Agentic AI Foundation, a directed fund under the Linux Foundation. Changes go through public enhancement proposals, known as SEPs, that working groups and maintainers review."
  - q: "Is the HTTP+SSE transport still supported?"
    a: "It is deprecated. HTTP+SSE came from the 2024-11-05 revision, Streamable HTTP replaced it in 2025-03-26, and the 2026-07-28 revision says new implementations should not adopt it. Some clients still accept it for older servers. ChatGPT, for example, still lists both SSE and streaming HTTP for custom MCP servers."
---
This is the technical companion to our [plain-language introduction to MCP](/blog/what-is-mcp/). It covers what the specification defines and how the pieces fit, from roles and messages to transports, authorization and versions.

The spec is published at modelcontextprotocol.io in dated revisions. This guide follows the current one, 2026-07-28, and flags where 2025-11-25 differs, because SDKs and clients move between revisions at different speeds.

## What the Model Context Protocol defines

The Model Context Protocol defines the roles, messages and rules that let an AI application use external tools and data through one standard interface. The project has four parts: the specification, official SDKs, developer tools such as the MCP Inspector, and reference servers.

The architecture docs are clear about scope. MCP covers how context is exchanged, not how an app uses its model or manages the context it receives. The design draws on the Language Server Protocol, which standardized how code editors talk to language tools.

## MCP architecture: hosts, clients and servers

MCP has three roles: a host application, one client per connection inside it, and a server at the other end of each connection.

| Role | Responsibility | Example |
|---|---|---|
| Host | The AI application. Creates clients, asks for consent, combines context | Claude Desktop, VS Code, ChatGPT |
| Client | Holds one connection to one server | One per server the user adds |
| Server | Provides tools, resources and prompts from one system | Sentry's remote server, a local filesystem server |

The docs use VS Code as an example host. Connected to Sentry's server and a local filesystem server, it runs two clients. A local stdio server usually serves one client, while a remote server usually serves many.

The protocol has two layers. The **data layer** is the JSON-RPC 2.0 message set for discovery, server features, client features and utilities such as progress, cancellation and pagination. The **transport layer** moves those messages and handles authorization, and the same messages run over any transport.

## JSON-RPC messages in practice

Every MCP message is a JSON-RPC 2.0 request, response or notification. Suppose a user asks a store assistant:

> Which orders are still open?

The model picks an order search tool, and the client sends a `tools/call` request. Under 2026-07-28, that request also carries the protocol version, client details and client capabilities in `_meta`:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "search_orders",
    "arguments": { "status": "open" },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": { "name": "example-client", "version": "1.0.0" },
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}
```

In 2026-07-28, every result also states a `resultType`. The value `complete` means the call finished, and `input_required` means the server needs more input first:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "resultType": "complete",
    "content": [{ "type": "text", "text": "3 open orders: #1042, #1047, #1051" }],
    "isError": false
  }
}
```

Errors come in two kinds. A protocol error, such as an unknown tool, is a standard JSON-RPC error. A tool execution error, such as an invalid date, is a normal result with `isError: true`, which the model can read and fix.

## Lifecycle and capability negotiation

Up to 2025-11-25, every connection opens with an `initialize` handshake; from 2026-07-28, each request declares its version and capabilities on its own.

In 2025-11-25, the client opens with a request like this. The server answers with its version and capabilities, and the client confirms with `notifications/initialized`:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": "2025-11-25",
    "capabilities": { "elicitation": {} },
    "clientInfo": { "name": "example-client", "version": "1.0.0" }
  }
}
```

If the server supports the requested version, it echoes it back. If not, it replies with another version it supports, usually its latest, and the client disconnects if it cannot use that one. On HTTP, later requests repeat the agreed version in the `MCP-Protocol-Version` header.

| | 2025-11-25 | 2026-07-28 |
|---|---|---|
| Handshake | `initialize`, then `notifications/initialized` | None |
| Version check | Once per connection | On every request, in `_meta` |
| Server details and capabilities | In the `initialize` result | From `server/discover` |
| Sessions | `Mcp-Session-Id` header on HTTP | Removed; state lives in explicit handles |
| Server needs input mid-call | Server sends its own request | Multi round-trip request |
| Change notifications | Standalone GET stream | `subscriptions/listen` |
| Unsupported version | Negotiated down in `initialize` | `UnsupportedProtocolVersionError` (-32022) |

Capabilities tell each side what the other can do. Clients declare features such as elicitation, sampling and roots, and servers declare tools, resources, prompts, completions and logging. A server must not send an input request the client never declared, and optional extensions are negotiated in a separate `extensions` field.

### Multi round-trip requests

Multi round-trip requests (MRTR) let a server ask for more input without holding a connection open. They are allowed only on `tools/call`, `resources/read` and `prompts/get`.

The server returns `resultType: "input_required"` with `inputRequests`, such as an elicitation, plus an optional opaque `requestState`. The client gathers the answers and retries with `inputResponses` and the same `requestState`, under a new JSON-RPC id. Servers must treat `requestState` as attacker-controlled and protect it with an HMAC or authenticated encryption when it affects authorization or business logic.

## Primitives: tools, resources, prompts and more

Servers offer three primitives (tools, resources and prompts), and clients offer elicitation, while sampling and roots are now deprecated.

| Primitive | Offered by | Purpose | Status in 2026-07-28 |
|---|---|---|---|
| Tools | Server | Actions with JSON Schema inputs, chosen by the model | Active |
| Resources | Server | Data addressed by URI, chosen by the application | Active |
| Prompts | Server | Templates chosen by the user, often shown as slash commands | Active |
| Elicitation | Client | Lets a server ask the user for input | Active |
| Sampling | Client | Lets a server ask the host's model for a completion | Deprecated |
| Roots | Client | Tells servers which folders are in scope | Deprecated |

Tools are model-controlled, but the spec says a human should always be able to deny a call. Clients must treat tool annotations, such as a read-only hint, as untrusted unless the server is trusted. Our guide to [what an MCP server exposes](/blog/what-is-an-mcp-server/) shows these primitives from the user's side.

Elicitation has two modes. Form mode collects structured answers the client can see. URL mode sends the user to a web page, and servers must use it for passwords, API keys, tokens and payment details.

Logging was deprecated along with sampling and roots. The migration advice is direct: pass paths as tool parameters, call model APIs directly and log to stderr or OpenTelemetry.

## Transports: stdio and Streamable HTTP

MCP defines two standard transports: stdio for local servers and Streamable HTTP for remote ones.

| Transport | How messages travel | Typical use | Status |
|---|---|---|---|
| stdio | The client launches the server and exchanges newline-delimited JSON-RPC over stdin and stdout | Local tools and files | Active |
| Streamable HTTP | Each message is a POST to one endpoint; the reply is JSON or a request-scoped SSE stream | Remote and shared servers | Active |
| HTTP+SSE | A long-lived SSE stream plus a separate POST endpoint | Servers built for 2024-11-05 | Deprecated |

Streamable HTTP gained stricter rules in 2026-07-28:

- Every request carries `Mcp-Method` and an `MCP-Protocol-Version` header that must match `_meta`.
- Calls to `tools/call`, `resources/read` and `prompts/get` add `Mcp-Name`, so gateways can route without parsing the body.
- A header that disagrees with the body gets a 400 with error -32020.
- Servers must validate the `Origin` header and return 403 for bad values, which blocks DNS rebinding.
- There is no GET stream, no session and no resumption.

Clients that support both eras try a modern request first. If the server returns a 400 without a recognized modern error, the client falls back to `initialize`. For the practical side of the choice, see [stdio vs Streamable HTTP in practice](/blog/remote-vs-local-mcp-servers/).

## Authorization in MCP

Authorization is optional in MCP: HTTP servers that need it follow an OAuth 2.1 profile, and stdio servers read credentials from their environment.

- The MCP server is an OAuth 2.1 resource server and must publish protected resource metadata (RFC 9728).
- Authorization servers publish metadata through RFC 8414 or OpenID Connect Discovery.
- Clients must use PKCE and send the `resource` parameter (RFC 8707), and servers must check each token's audience.
- Clients register with a pre-registered ID, then a Client ID Metadata Document, then Dynamic Client Registration, which 2026-07-28 deprecates.
- Clients must validate the `iss` parameter (RFC 9207) when it is present, a 2026-07-28 addition.
- Servers must never pass a client's token through to an upstream API.

Our guide to [MCP OAuth and authorization](/blog/mcp-oauth-explained/) walks through the full flow.

## Security principles

The spec sets security principles for hosts and servers, but it states that the protocol cannot enforce them. The principles cover user consent and control, data privacy and tool safety.

In plain terms, users should approve what data is shared and which actions run. Hosts should not pass resource data elsewhere without consent. Tools can run arbitrary code, so hosts must get explicit consent before invoking one.

The spec is blunt about the limits: "MCP itself cannot enforce these security principles at the protocol level." Enforcement lives in hosts, servers and the people who configure them, which is why [MCP security best practices](/blog/mcp-security-best-practices/) matter.

## MCP spec versions: revision history

MCP has five published revisions, each named by date: 2024-11-05, 2025-03-26, 2025-06-18, 2025-11-25 and the current 2026-07-28.

A revision's date marks its last backwards-incompatible change, and each revision is labeled Draft, Current or Final. Deprecated features stay for at least 12 months before removal, with a shorter window only under an expedited exception.

| Revision | Status | Main changes |
|---|---|---|
| 2024-11-05 | Final | First release: capability negotiation; tools, resources, prompts, sampling, roots and logging; stdio and HTTP+SSE |
| 2025-03-26 | Final | OAuth 2.1 authorization; Streamable HTTP replaces HTTP+SSE; tool annotations; audio content; completions |
| 2025-06-18 | Final | Structured tool output; elicitation; resource links; servers become OAuth resource servers; JSON-RPC batching removed |
| 2025-11-25 | Final | Client ID Metadata Documents; OpenID Connect Discovery; URL-mode elicitation; experimental tasks; icons; formal governance |
| 2026-07-28 | Current | Stateless core; `server/discover`; MRTR; routing headers; cache hints; tasks become an extension |

### MCP spec 2025-11-25

Revision 2025-11-25 was the last one built on sessions and the `initialize` handshake. Its main changes:

- **Authorization:** Client ID Metadata Documents became the recommended registration method, OpenID Connect Discovery joined RFC 8414, and servers could ask for extra scopes step by step through `WWW-Authenticate`.
- **Elicitation:** URL mode for sensitive flows, standards-based enums and default values.
- **Tools and sampling:** tool naming guidance, icons and tool calling inside sampling.
- **Tasks:** experimental support for long-running requests.
- **Smaller fixes:** JSON Schema 2020-12 as the default dialect, input validation errors returned as tool errors, and 403 for an invalid `Origin` header.
- **Governance:** a formal governance model, working groups and interest groups, and SDK tiers.

Servers built on SDKs that have not adopted 2026-07-28 still negotiate this revision. Awwtomation, for example, supports revisions up to 2025-11-25 and does not implement 2026-07-28.

### MCP spec 2026-07-28

Revision 2026-07-28 rebuilt the core around stateless, self-contained requests, so any server instance can answer any request. Beyond the lifecycle changes above, it:

- moved tasks to the `io.modelcontextprotocol/tasks` extension;
- added `ttlMs` and `cacheScope` cache hints and asked servers to return `tools/list` in a stable order;
- required clients to validate a returned `iss`, made `application_type` mandatory for DCR and keyed client credentials by issuer;
- deprecated roots, sampling, logging, HTTP+SSE and Dynamic Client Registration.

At release, the TypeScript, Python, Go and C# SDKs supported it, with Rust in beta.

## Extensions, SDKs and the registry

Optional features now ship as extensions, and official SDKs implement the core protocol in ten languages.

Extensions use identifiers like `io.modelcontextprotocol/tasks`, move through Experimental, Beta and Stable stages, and are always opt-in. Official ones include MCP Apps for interactive interfaces (Stable), Tasks (Beta), Skills over MCP (Beta), and two Stable auth extensions: OAuth Client Credentials and Enterprise-Managed Authorization.

| Tier | SDKs |
|---|---|
| Tier 1 | TypeScript, Python, C#, Go, Rust, Ruby |
| Tier 2 | Java |
| Tier 3 | Swift, PHP, Kotlin |

SDKs adopt new revisions on their own schedules, so check which revision yours supports before you rely on a feature. The MCP Registry, still in preview, is the official metadata catalog for public servers, and it mainly serves other directories.

## Governance and roadmap

MCP is an open project under the Agentic AI Foundation, a directed fund of the Linux Foundation, and its maintainers set the technical direction.

The foundation launched on December 9, 2025, co-founded by Anthropic, Block and OpenAI, with support from Google, Microsoft, AWS, Cloudflare and Bloomberg. MCP joined as a founding project next to goose and AGENTS.md. The announcement said the Linux Foundation would not dictate MCP's technical direction.

Changes go through enhancement proposals, called SEPs, which are now filed as pull requests and triaged by working groups. The roadmap published in August 2026 names five priorities: agentic messaging primitives, HTTP-native transport work, agent identity and enterprise security, improved primitives, and a better SDK developer experience.

## Common misreadings of the spec

The most common misreading is assuming every client and server already runs the newest revision.

- **"Everyone runs 2026-07-28."** SDKs and clients adopt revisions at different times, so check the version a connection actually uses.
- **"Stateless means no state."** State moves into explicit handles that tools return and accept, and servers check authorization on every call.
- **"Deprecated means removed."** Deprecated features keep working for at least 12 months.
- **"Annotations make a tool safe."** They are hints, untrusted unless the server is trusted.
- **"More tools help the model."** Each definition costs context. See [how tool definitions affect context size](/blog/mcp-token-limits/).

## How to start building with MCP

Start by choosing the revision your SDK supports, then build a small server and test it with the MCP Inspector before you add authorization.

- Read the architecture overview, then the spec pages for your target revision.
- Pick a Tier 1 SDK where you can.
- Use stdio for local testing, then Streamable HTTP for remote use.
- Add OAuth to any HTTP server that touches private data.
- Watch the changelog and the deprecated features registry.

If you want to use MCP with business tools rather than build servers, a hosted service saves the work. Awwtomation runs MCP servers for 320+ business tools behind one hosted MCP URL, over Streamable HTTP with OAuth sign-in, for [AI clients that support remote MCP](/ai-clients/).

## Sources

- MCP specification, latest: https://modelcontextprotocol.io/specification/latest
- MCP versioning: https://modelcontextprotocol.io/specification/versioning
- Changelogs: https://modelcontextprotocol.io/specification/2026-07-28/changelog and https://modelcontextprotocol.io/specification/2025-11-25/changelog
- Earlier changelogs: https://modelcontextprotocol.io/specification/2025-06-18/changelog and https://modelcontextprotocol.io/specification/2025-03-26/changelog
- First revision: https://modelcontextprotocol.io/specification/2024-11-05
- Lifecycle, 2025-11-25: https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle
- Transports: https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
- Multi round-trip requests: https://modelcontextprotocol.io/specification/2026-07-28/basic/patterns/mrtr
- Tools: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
- Elicitation: https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
- Authorization: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- Architecture overview: https://modelcontextprotocol.io/docs/learn/architecture
- SDKs: https://modelcontextprotocol.io/docs/sdk
- Extensions: https://modelcontextprotocol.io/extensions/overview
- Registry: https://modelcontextprotocol.io/registry/about
- 2026-07-28 release post: https://blog.modelcontextprotocol.io/posts/2026-07-28/
- MCP joins the Agentic AI Foundation: https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/
- MCP roadmap: https://blog.modelcontextprotocol.io/posts/mcp-roadmap/

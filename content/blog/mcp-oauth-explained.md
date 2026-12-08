---
title: "MCP OAuth Explained: How MCP Authorization Works in 2026"
description: "MCP OAuth explained: how remote MCP servers use OAuth 2.1, PKCE, protected resource metadata, Client ID Metadata Documents and DCR under the current spec."
h1: "MCP OAuth: How OAuth 2.1 Authorization Works in MCP"
slug: "/blog/mcp-oauth-explained/"
category: "MCP basics"
primary_keyword: "mcp oauth"
secondary_keywords: ["mcp authorization", "oauth 2.1 mcp", "mcp dynamic client registration", "client id metadata documents", "mcp oauth flow"]
date: "2026-12-06"
updated: "2026-12-08"
summary: "MCP OAuth is the authorization layer for remote MCP servers. The server acts as an OAuth 2.1 resource server and points clients to its authorization server through protected resource metadata. The client signs the user in with PKCE, requests a token bound to that server, and registers through a Client ID Metadata Document or Dynamic Client Registration."
faq:
  - q: "Does MCP use OAuth?"
    a: "Yes, for remote servers. The MCP authorization spec is built on OAuth 2.1 with PKCE, and HTTP-based servers that need sign-in should follow it. Authorization is optional, so public servers can skip it. Local stdio servers should not use it and read credentials from their environment instead."
  - q: "Which OAuth version does MCP use?"
    a: "MCP uses OAuth 2.1, specifically IETF draft 13 (draft-ietf-oauth-v2-1-13). Around it, the spec adds RFC 9728 protected resource metadata, RFC 8414 or OpenID Connect Discovery for server metadata, RFC 8707 resource indicators, RFC 9207 issuer identification, and Client ID Metadata Documents for client registration."
  - q: "What is a Client ID Metadata Document?"
    a: "It is a small JSON file at an HTTPS URL, and that URL serves as the client's ID. The file must list client_id, client_name and redirect_uris, and client_id must match the URL exactly. The authorization server fetches it, checks the redirect URI and can cache it, so no registration step is needed."
  - q: "Is Dynamic Client Registration deprecated in MCP?"
    a: "Yes, as of revision 2026-07-28. DCR still works and stays in the spec for backwards compatibility, but Client ID Metadata Documents are now the recommended method. Clients should try a pre-registered ID first, then CIMD, then DCR. Under MCP's lifecycle policy, deprecated features remain for at least 12 months."
  - q: "Why does MCP require PKCE?"
    a: "PKCE stops a stolen authorization code from being useful. The client creates a secret, sends a hash of it with the sign-in request, and reveals the secret only when it trades the code for a token. MCP clients must use it, with the S256 method when they can."
  - q: "Can an MCP server pass my token to the upstream API?"
    a: "No. The spec forbids token passthrough. A token issued for the MCP server must not be forwarded to the API behind it. If the server calls an upstream API, it uses a separate token issued by that API's own authorization server, which keeps each hop's permissions and audit trail separate."
  - q: "Do local MCP servers need OAuth?"
    a: "No. The spec says servers on the stdio transport should not follow the OAuth flow. A local server runs as a process your AI app starts, so it takes credentials such as API keys from its environment. The OAuth flow applies to servers that clients reach over HTTP."
  - q: "What is the difference between MCP authentication and authorization?"
    a: "Authentication proves who you are, and it happens on the authorization server's sign-in page, by password, Google or SSO. Authorization decides what the AI app may do afterward, through the access token and its scopes. The MCP spec defines the authorization flow and leaves the sign-in method to each provider."
---
Remote MCP servers sit on the open internet and act on private data, so they need to know which app is calling and on whose behalf. The first revision of MCP left that to each server. Since revision 2025-03-26, the spec has defined an OAuth-based authorization model, and each revision since has tightened it.

This guide follows the current revision, 2026-07-28, and notes where 2025-11-25 differs, because servers and clients adopt revisions at different times. For the protocol as a whole, see our [Model Context Protocol technical guide](/blog/model-context-protocol/).

## Does MCP use OAuth?

Yes: remote MCP servers that require sign-in use OAuth 2.1, while local stdio servers skip OAuth and take credentials from their environment. Authorization is optional, so a public server with no private data can run without it. When an HTTP server does add it, the spec says it should follow the MCP authorization profile.

That profile is a careful selection of existing standards rather than something new:

- **OAuth 2.1** (IETF draft 13) for the core flow.
- **RFC 9728**, protected resource metadata, so a server can name its authorization server.
- **RFC 8414 or OpenID Connect Discovery**, so clients can find the authorization server's endpoints.
- **RFC 8707**, resource indicators, so each token is bound to one server.
- **RFC 9207**, issuer identification, to stop mix-up attacks.
- **Client ID Metadata Documents and RFC 7591 Dynamic Client Registration**, for client registration.

Local servers handle credentials differently. Our comparison of [remote vs local MCP servers](/blog/remote-vs-local-mcp-servers/) explains both.

## Who does what in MCP authorization

MCP uses standard OAuth roles: the MCP server is the resource server, the AI app is the client, and an authorization server issues tokens.

| OAuth role | In MCP | Example |
|---|---|---|
| Resource server | The MCP server | A hosted server at `https://mcp.example.com/mcp` |
| Client | The MCP client inside the AI app | Claude, ChatGPT, Cursor |
| Authorization server | Signs the user in and issues tokens | Run with the MCP server or as a separate service |
| Resource owner | The person granting access | You, clicking Allow |

There is often a fifth party: the upstream API the server calls, such as a CRM. That hop has its own token, and the two must never mix.

## The MCP OAuth flow, step by step

An MCP OAuth flow has three stages: discovery, sign-in with PKCE, and a bearer token on every request.

| Step | What happens | Standard |
|---|---|---|
| 1 | The client calls the server without a token and gets a 401, usually with a `WWW-Authenticate` header that points to resource metadata | RFC 9728 |
| 2 | The client fetches the protected resource metadata, which lists one or more authorization servers | RFC 9728 |
| 3 | The client fetches the authorization server's metadata and checks that its `issuer` matches | RFC 8414, OIDC Discovery |
| 4 | The client gets a client ID: pre-registered, a CIMD URL, or DCR | CIMD, RFC 7591 |
| 5 | The client opens the sign-in page with a PKCE challenge, `state` and the `resource` parameter | OAuth 2.1, RFC 8707 |
| 6 | You sign in and approve, and the authorization server redirects back with a code and, ideally, `iss` | RFC 9207 |
| 7 | The client checks `iss`, then trades the code, PKCE verifier and `resource` for an access token | OAuth 2.1 |
| 8 | Every MCP request carries `Authorization: Bearer <token>`, and the server checks the token's audience | RFC 6750, RFC 8707 |

Discovery has fallbacks. If the 401 lacks a metadata URL, the client tries `/.well-known/oauth-protected-resource`, first with the MCP endpoint's path appended and then at the root. For authorization server metadata, it tries the OAuth well-known URL and then the OpenID Connect variants.

The issuer check in step 3 is strict. If the `issuer` in the metadata does not match the authorization server the client asked for, the client must not use that metadata.

### The flow from the user's side

Most of these steps are invisible. When you first connect a CRM's MCP server, steps 1 to 4 run in the background, and a browser tab opens for steps 5 and 6. After you approve, every question carries the token.

> Which deals over $10,000 closed this month?

A request that needs more access can trigger a second, smaller consent.

> Move the Acme deal to Closed Won.

If your first consent only covered reading, the server can answer 403 with `insufficient_scope`. The client asks you to approve the extra scope, then retries the call.

## How clients register: CIMD vs DCR

An MCP client gets its client ID in one of three ways, and since 2025-11-25 the spec has preferred Client ID Metadata Documents over Dynamic Client Registration.

| Method | How it works | In 2025-11-25 | In 2026-07-28 |
|---|---|---|---|
| Pre-registration | A client ID agreed in advance, built in or entered by the user | Tried first | Tried first |
| Client ID Metadata Documents (CIMD) | The client ID is an HTTPS URL that serves a JSON metadata file | Recommended | Recommended |
| Dynamic Client Registration (DCR) | The client posts its details to a registration endpoint and receives an ID | Optional | Optional and deprecated |

Clients should try these in that order and ask the user for details only if none works. A client uses CIMD when the authorization server advertises `client_id_metadata_document_supported`, and DCR when it publishes a `registration_endpoint`.

The shift took three revisions. Revision 2025-06-18 said clients and authorization servers should support DCR. In 2025-11-25, CIMD became the recommendation and DCR stayed for backwards compatibility, and in 2026-07-28 DCR was formally deprecated.

### Client ID Metadata Documents

With CIMD, the client ID is itself a URL. The client hosts a JSON file there, and the authorization server fetches it when the client first asks to sign someone in.

```json
{
  "client_id": "https://app.example.com/oauth/client.json",
  "client_name": "Example AI App",
  "redirect_uris": ["https://app.example.com/oauth/callback"]
}
```

The rules are short:

- The URL must use HTTPS and include a path.
- The file must contain `client_id`, `client_name` and `redirect_uris`.
- `client_id` must match the URL exactly.
- The authorization server validates redirect URIs against the file and may cache it.

CIMD fits MCP because most clients and servers have never met. A client keeps one portable ID across every authorization server, and servers do not have to store a registration for each new client.

The spec also lists risks for authorization servers to handle. Fetching a client's URL can be abused for server-side request forgery, and localhost redirect URIs can let one app pose as another. Authorization servers must show users the redirect hostname.

### Dynamic Client Registration

Dynamic Client Registration (RFC 7591) lets a client register on the fly. It posts its metadata to the authorization server's registration endpoint and receives a new client ID.

Under 2026-07-28, registrations must state an `application_type` of native or web. Clients must also key stored credentials by issuer and register again if the authorization server changes.

OpenAI's guide to adding a custom MCP server to ChatGPT shows the order in practice. ChatGPT uses static credentials when it has them, then CIMD, then DCR.

## PKCE, resource indicators and the issuer check

Three checks do most of the security work: PKCE protects the authorization code, the resource parameter binds the token to one server, and the issuer check stops mix-ups.

- **PKCE.** Clients must use it, with `S256` where they can. If the authorization server's metadata lacks `code_challenge_methods_supported`, the client must refuse to continue.
- **Resource indicators.** The `resource` parameter goes on both the authorization and token requests, using the server's canonical URI, even if the authorization server ignores it. The MCP server must reject tokens issued for anyone else.
- **Issuer check.** New in 2026-07-28. Authorization servers should return `iss` with the code and advertise that they do. Clients must compare it with the issuer they recorded before redeeming the code, and reject a response that leaves out a promised `iss`.
- **Step-up scopes.** A server can answer 403 with `insufficient_scope`. The client then asks for the old and new scopes together, so first-time consent can stay small.
- **Token hygiene.** Tokens travel in the `Authorization` header, never in a query string. Authorization servers must rotate refresh tokens for public clients.

## No token passthrough

An MCP server must never forward the token it received to an upstream API; it needs its own token, issued by that API's authorization server.

The rule prevents a confused deputy. If a server forwarded client tokens, the upstream API might trust a request the MCP server never checked, and its logs would point at the wrong party.

Proxy servers that use one static client ID with a third-party provider carry an extra duty. They must get the user's consent for each dynamically registered client before sending anyone to the third party's sign-in page.

When a server needs a user to authorize a third-party service mid-task, URL-mode elicitation handles it. The user finishes that sign-in in a browser, and the third-party credentials never pass through the AI app. [MCP security best practices](/blog/mcp-security-best-practices/) covers the wider risks.

## What changed from 2025-11-25 to 2026-07-28

The 2026-07-28 revision kept the OAuth 2.1 core and tightened the client's checks.

| Change | 2025-11-25 | 2026-07-28 |
|---|---|---|
| Issuer (`iss`) check | Not required | Clients must validate `iss` when present |
| Dynamic Client Registration | Optional | Optional and deprecated |
| `application_type` in DCR | Not required | Required |
| Client credentials | No issuer rule | Must be keyed by issuer |
| Client ID Metadata Documents | Recommended | Recommended |
| PKCE, resource indicators, no passthrough | Required | Required |

A client that applies the stricter checks still works with an older authorization server. The issuer check only applies when the authorization server sends `iss` or promises to.

## Checklists for builders

These checks cover the spec's main requirements for each side of the connection.

**MCP server and authorization server**

- Publish protected resource metadata that lists at least one authorization server.
- Return 401 with a `resource_metadata` URL and the `scope` the request needs.
- Validate every token's audience, and answer 401 for invalid or expired tokens.
- Use 403 with `insufficient_scope` for step-up.
- Never forward client tokens upstream.
- Serve authorization endpoints over HTTPS and match redirect URIs exactly.
- Support CIMD, and send `iss` in authorization responses.

**MCP client**

- Support both discovery paths and both metadata formats.
- Use PKCE with `S256`, and send `resource` on both requests.
- Use `state`, and validate `iss` before redeeming a code.
- Prefer pre-registration, then CIMD, then DCR.
- Key stored client credentials by issuer.
- Keep tokens out of URLs and logs.

## How Awwtomation handles MCP OAuth

Awwtomation secures its MCP endpoint with OAuth 2.1 and PKCE, protected resource metadata (RFC 9728), authorization server metadata (RFC 8414) and Dynamic Client Registration. It negotiates MCP revisions up to 2025-11-25 and does not implement 2026-07-28 or Client ID Metadata Documents, so AI clients register through DCR.

For a person, the flow is short. You sign in to Awwtomation with Google, or with email and password plus an emailed one-time code, then tick which connections that AI client may reach. There are no personal access tokens to copy, and SSO is available on request for Enterprise.

- Provider credentials, such as those for Shopify or Xero, are encrypted at rest with AES-256-GCM and never passed to the AI client.
- Removing a teammate or a connection takes effect on the next request.
- The free Common plan is read-only. On paid plans every connection starts read-only, and an owner or admin turns on "Allow write actions" per connection.
- Each teammate can have No access, Read, or Read and write on each connection.
- Once writes are allowed, they run when the model calls them, with no extra approval step, so turn them on deliberately.
- Legendary and Enterprise add an IP allowlist of up to 50 IPv4 or IPv6 entries or CIDR ranges.

Read the [security overview](/legal/security-overview/) and the [list of subprocessors](/legal/subprocessors/) for detail. Compare plans on the [pricing page](/pricing/), or pick your AI client in the [setup guides](/setup-guides/).

## Sources

- MCP authorization (2026-07-28): https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- Authorization server discovery: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/authorization-server-discovery
- Client registration: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/client-registration
- Authorization security considerations: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations
- MCP authorization (2025-11-25): https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization
- MCP authorization (2025-06-18): https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization
- MCP changelog, 2026-07-28: https://modelcontextprotocol.io/specification/2026-07-28/changelog
- MCP changelog, 2025-11-25: https://modelcontextprotocol.io/specification/2025-11-25/changelog
- MCP changelog, 2025-03-26: https://modelcontextprotocol.io/specification/2025-03-26/changelog
- MCP elicitation (2026-07-28): https://modelcontextprotocol.io/specification/2026-07-28/client/elicitation
- OpenAI developer docs, Add custom MCP server: https://developers.openai.com/api/docs/guides/custom-mcp-server
- OAuth 2.1 draft 13: https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1-13
- RFC 9728, OAuth 2.0 Protected Resource Metadata: https://datatracker.ietf.org/doc/html/rfc9728

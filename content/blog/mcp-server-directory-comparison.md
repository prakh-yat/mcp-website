---
title: "MCP Server Directory and Registry List: 10 Compared (2026)"
description: "Compare every major MCP server directory: the official MCP Registry, GitHub's registry, awesome lists, Glama, PulseMCP, mcp.so, Smithery and Docker."
h1: "MCP Server Directories and Registries Compared (2026)"
slug: "/blog/mcp-server-directory-comparison/"
category: "Buyer guide"
primary_keyword: "mcp server directory"
secondary_keywords: ["mcp registry", "official mcp registry", "mcp server list", "mcp directory", "public mcp servers list", "claude mcp directory", "mcp server registry database"]
date: "2026-12-06"
updated: "2026-12-06"
summary: "No single MCP server directory is complete. Use the official MCP Registry to confirm who published a server, Glama for the widest search, PulseMCP to separate official from community servers, and the Docker MCP Catalog for signed local images. Smithery is now a directory only. A listing is never a security review."
faq:
  - q: "What is the official MCP registry?"
    a: "The official MCP Registry is the metadata registry run by the Model Context Protocol project at registry.modelcontextprotocol.io. It launched in preview on September 8, 2025, backed by Anthropic, GitHub, PulseMCP and Microsoft. Publishers prove they own a namespace through GitHub, DNS or HTTP. It stores metadata only, does not host servers, and leaves security scanning to others."
  - q: "What is the best MCP server directory?"
    a: "It depends on the job. Use the official MCP Registry to confirm who published a server, Glama for the largest searchable index, PulseMCP to filter official servers from community ones, and the Docker MCP Catalog when you want signed images to run locally. Inside Claude or ChatGPT, the built-in directory is the quickest way to add a reviewed connector."
  - q: "Is there a complete list of MCP servers?"
    a: "No. On December 6, 2026, Glama listed 137,850 servers, MCP Market 59,724, PulseMCP 21,467, mcp.so 21,090 and GitHub's registry 1,142. The numbers differ because each directory crawls, deduplicates and reviews in its own way. Large counts include many forks, tests and abandoned projects, so a bigger list is not a better one."
  - q: "What is the difference between an MCP registry and an MCP directory?"
    a: "A registry is a machine-readable source of server metadata that other tools read through an API, such as the official MCP Registry. A directory is a website where people browse, search and compare servers, such as Glama or mcp.so. Many directories pull from the official registry and add their own ratings, filters and descriptions on top."
  - q: "Is awesome-mcp-servers official?"
    a: "No. The awesome-mcp-servers lists on GitHub are community projects, not part of the MCP project. The largest, punkpeye/awesome-mcp-servers, had about 98,900 stars on December 6, 2026 and syncs with a web directory on Glama. It marks which entries come from the vendor, but it does not test or audit the servers it lists."
  - q: "Are servers in MCP directories safe?"
    a: "Not automatically. The official registry checks namespace ownership but leaves security scanning to others. Docker builds and signs the local images in its catalog, and Anthropic and OpenAI review what enters their client directories, but Anthropic says its Verified label is not a security audit. Read the vendor's docs, check what each tool can change, and start read-only."
  - q: "Does Smithery still host MCP servers?"
    a: "No. Arcade announced it had acquired Smithery on August 5, 2026, and Smithery shut down its hosting and connection features on October 31, 2026. That included its MCP proxy, hosted server URLs, API, accounts and API keys. Smithery now runs as a public directory that points to each vendor's own server URL, so you connect to the vendor directly."
  - q: "How do I get a server into the official MCP registry?"
    a: "You describe the server in a server.json file and publish it to the registry. First you prove you own the namespace: a GitHub account for io.github names, or a DNS or HTTP challenge for your own domain. The registry accepts public servers only. Once published, downstream directories such as GitHub's MCP Registry can pick the server up automatically."
  - q: "Is Awwtomation an MCP registry?"
    a: "No. Awwtomation is not a registry or a directory, and it does not list servers built by others. It hosts its own MCP servers for 320+ business tools and serves every connection you make from one hosted MCP URL. Use the registries in this guide to discover servers, and a hosted provider when you would rather not run servers yourself."
---

There are now more places to find MCP servers than good reasons to use most of them. Some are registries built for software to read. Some are lists kept by volunteers. Others are catalogs inside an AI client or a container platform.

This guide compares 10 MCP server directories and registries, explains what each one checks, and shows how to vet a server whichever list you found it on. Counts and policies were checked on **December 6, 2026**. New to the topic? Start with [what an MCP server is](/blog/what-is-an-mcp-server/). Want picks rather than places to search? See our [best MCP servers](/blog/best-mcp-servers/) list.

## MCP registry vs MCP directory: what is the difference?

An MCP registry stores server metadata for software to read, while an MCP directory is a website where people browse and compare servers.

| Type | What it is | Examples |
|---|---|---|
| Registry | Machine-readable metadata with an API | Official MCP Registry, GitHub MCP Registry |
| Directory | Searchable website with filters and pages | Glama, PulseMCP, mcp.so, MCP Market, Smithery |
| Curated list | A README on GitHub, edited by pull request | awesome-mcp-servers |
| Catalog | Servers packaged for one product | Docker MCP Catalog, Claude and ChatGPT directories |

The official registry sits upstream. It is built for aggregators, and many directories read from it, then add ratings, filters and descriptions. That is why one server can look different from site to site.

A gateway is a different thing again. It routes live traffic to servers rather than listing them.

## MCP server directories compared

These are the 10 main MCP server directories and registries, with their type, size, what each checks and who each suits.

| Directory | Type | Size on Dec 6, 2026 | What it checks | Best for |
|---|---|---|---|---|
| Official MCP Registry | Registry (preview) | No public count | Namespace ownership | Confirming the publisher |
| GitHub MCP Registry | Registry | 1,142 servers | Synced from the official registry | One-click VS Code installs |
| awesome-mcp-servers (punkpeye) | Curated list | 54 categories | Maintainers merge pull requests | Browsing by category |
| Glama | Directory | 137,850 servers | License, quality and maintenance grades | The widest search |
| PulseMCP | Directory | 21,467 servers | Official and community labels | Filtering for official servers |
| mcp.so | Directory | 21,090 servers | Submissions reviewed before listing | Servers, clients and skills together |
| MCP Market | Directory | 59,724 servers | Official and featured labels | Leaderboards and categories |
| Smithery | Directory, no hosting | No public count | Verified vendor URLs | Finding a vendor's direct URL |
| Docker MCP Catalog | Catalog | 300+ servers | Docker builds and signs local images | Running local servers safely |
| Claude Connectors Directory | Client catalog | No public count | Anthropic review and Verified label | Adding connectors in Claude |

Size is the least useful column. The best MCP server directory for you depends on whether you need breadth, trust or a fast install.

## The official MCP Registry

The official MCP Registry at registry.modelcontextprotocol.io is the closest thing to a canonical MCP server registry database, but it is still a preview.

- It launched in preview on September 8, 2025, backed by Anthropic, GitHub, PulseMCP and Microsoft.
- It stores a `server.json` record for each server, with its name, description, version and where to get it.
- It proves who published a server. A name like `io.github.username/server` needs that GitHub account, and `com.example/server` needs a DNS or HTTP challenge on that domain.
- It accepts public servers only and leaves security scanning to downstream directories.
- It warns that breaking changes or data resets may happen during the preview.

It has a web view with search, but it is built for machines. The project asks host apps to read from downstream registries through its OpenAPI spec rather than call it directly. The code is not designed for self-hosting either.

## GitHub MCP Registry

GitHub's MCP Registry at github.com/mcp is the easiest directory for developers who work in VS Code.

It launched on September 16, 2025 and listed 1,142 servers on December 6, 2026, sorted by GitHub stars and community activity. Servers published to the official registry appear automatically. Each listing offers one-click install in VS Code.

For companies, GitHub added internal registry and allowlist controls for VS Code, in public preview. That lets an admin limit which servers developers can add.

## Awesome MCP server lists on GitHub

The awesome-mcp-servers lists are community-kept README files that sort servers by category, and they remain a popular way to browse.

- **punkpeye/awesome-mcp-servers** had about 98,900 stars and 54 categories on December 6, 2026. A legend marks official implementations, language, cloud or local scope, and operating system. A web version syncs with Glama.
- **wong2/awesome-mcp-servers** has about 4,400 stars and splits entries into Reference, Official and Community. It no longer accepts pull requests and takes submissions through mcpservers.org.

Lists are fast to skim but hard to keep current. A server that was good last spring may now be archived, so check its repo before you use it.

## Glama

Glama is the largest MCP server directory, with 137,850 servers indexed on December 6, 2026.

It splits listings into remote, local and hybrid servers and lets you filter for official or claimed ones. Only 9,538 were marked official, which shows how much of any large index is community work. Each server gets letter grades for license, quality and maintenance, and you can sort by usage, downloads or stars.

Glama also sells MCP hosting and a gateway. Keep in mind that the directory and the products sit side by side.

## PulseMCP

PulseMCP is the best directory for separating official servers from community ones.

It listed 21,467 servers on December 6, 2026 and updates daily. Filters cover remote availability, Anthropic reference servers, official providers and community builds. PulseMCP helped launch the official registry and offers its own API with a key.

One catch: new submissions and listing changes were paused while it reworks how it takes in listings.

## mcp.so and MCP Market

mcp.so and MCP Market are broad community directories that list clients and agent skills as well as servers.

- **mcp.so** listed 21,090 servers, 1,762 of them remote, plus 396 clients, 279 agent skills and 184 CLI tools. Submissions are reviewed before they go live. It hosts nothing.
- **MCP Market** listed 59,724 servers across 21 categories, with official and featured labels, leaderboards, agent skills and clients.

Both are good for discovery. Neither tells you much about security.

## Smithery after the Arcade deal

Smithery is now a directory only: it no longer hosts servers or proxies connections.

Arcade announced it had acquired Smithery on August 5, 2026. On October 31, 2026, Smithery shut down its MCP proxy, managed identity, hosted server URLs, API, Connect, Toolbox, accounts and API keys. Its CLI and SDKs are deprecated, and paid plans were refunded back to August 5.

What remains is a public, non-proxied registry. Verified listings show each vendor's direct MCP URL, such as `mcp.linear.app/mcp` for Linear. If you used Smithery URLs, switch to the vendor's own. Our page on [Smithery alternatives](/alternatives/smithery/) covers hosted options.

## Docker MCP Catalog

The Docker MCP Catalog is the safest directory for running local servers, because Docker builds and signs the images itself.

It lists 300+ servers. Local servers ship as signed containers with full provenance and SBOM metadata, and remote servers are listed too. Organizations can build custom catalogs. Publishers submit through the docker/mcp-registry repo, and approved servers appear within 24 hours.

## Directories inside AI clients

Claude and ChatGPT each have a built-in directory, and for most non-developers that is the best place to start.

- **The Claude Connectors Directory** is one catalog for claude.ai, Claude Desktop, mobile, Claude Code and Cowork. A Verified label means Anthropic tested the tools, though Anthropic says it is not a security audit. Ranking follows usage, with no paid placement, and any paid plan can submit a connector.
- **ChatGPT's plugin directory** now covers ChatGPT and Codex. A submission needs a public HTTPS MCP server, domain verification and a tool scan before review, and OpenAI scans published servers daily.

Client directories are small and reviewed. You trade breadth for a basic level of trust.

## Which MCP server directory should you use?

Use the directory that matches what you are trying to do, and check the official registry when the publisher matters.

- **You want a tool inside Claude or ChatGPT.** Start with the client's own directory. It is small, reviewed and installs in a few clicks.
- **You code in VS Code.** Use the GitHub MCP Registry for one-click installs.
- **You are building a client, gateway or internal catalog.** Read the official MCP Registry through its API.
- **You are researching what exists.** Search Glama for breadth, then PulseMCP to narrow to official servers.
- **You run servers on your own machine.** Pull signed images from the Docker MCP Catalog.
- **You need a vendor's remote URL.** Check the vendor's docs first, then Smithery's verified listings.

## How to vet a server from any directory

No directory listing proves a server is safe, so vet every server the same way before you connect it.

- **Check the publisher.** Prefer the vendor's own server. The official registry's namespace check helps here.
- **Prefer remote servers with OAuth** for SaaS tools, so you never paste a long-lived key. Our guide to [remote vs local MCP servers](/blog/remote-vs-local-mcp-servers/) explains the trade-offs.
- **Read the tool list.** Look for write and delete tools, and use read-only modes where they exist.
- **Check activity.** A recent release and answered issues beat a high star count.
- **Pin and contain local servers.** Pin versions and run them in containers, such as Docker's signed images.

An AI client with web access can do the first pass for you:

> "Look up the MCP server for our project tool in the official MCP Registry and the vendor's docs. Tell me who publishes it, whether it is remote or local, how it signs in, and which tools can change or delete data."

Our [MCP security best practices](/blog/mcp-security-best-practices/) go deeper on each step.

## Where Awwtomation fits

Awwtomation is not an MCP registry or directory, and it does not list servers built by others.

It hosts its own MCP servers for 320+ business tools, across ads, analytics, ecommerce, payments and CRM, and serves every connection from one hosted MCP URL. That gives you one publisher to vet instead of many.

It has trade-offs: a smaller catalog than Zapier, Composio or Pipedream, no SOC 2 report, and a newer brand with less outside validation. If you are comparing hosted providers rather than directories, read [how to choose an MCP provider](/blog/how-to-choose-an-mcp-provider/) or browse the [Awwtomation server catalog](/mcp-servers/).

## Sources

- Official MCP Registry: https://registry.modelcontextprotocol.io/
- MCP Registry docs: https://modelcontextprotocol.io/registry/about
- MCP Registry preview announcement: https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/
- GitHub MCP Registry: https://github.com/mcp
- GitHub MCP Registry launch: https://github.blog/ai-and-ml/github-copilot/meet-the-github-mcp-registry-the-fastest-way-to-discover-mcp-servers/
- GitHub internal registry controls: https://github.blog/changelog/2025-11-18-internal-mcp-registry-and-allowlist-controls-for-vs-code-stable-in-public-preview/
- punkpeye/awesome-mcp-servers: https://github.com/punkpeye/awesome-mcp-servers
- wong2/awesome-mcp-servers: https://github.com/wong2/awesome-mcp-servers
- Glama: https://glama.ai/mcp/servers
- PulseMCP: https://www.pulsemcp.com/servers
- mcp.so: https://mcp.so/
- MCP Market: https://mcpmarket.com/
- Smithery: https://smithery.ai/future
- Arcade on Smithery: https://www.arcade.dev/blog/smithery-joins-arcade/
- Docker MCP Catalog: https://docs.docker.com/ai/mcp-catalog-and-toolkit/catalog/
- Claude Connectors Directory: https://claude.com/docs/connectors/directory
- Claude connector verification: https://claude.com/docs/connectors/verification
- ChatGPT plugin submission: https://developers.openai.com/apps-sdk/deploy/submission

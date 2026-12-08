---
title: "MCP News, December 2026: Spec, Registry and Client Updates"
description: "MCP news for 2026, newest first: the stateless 2026-07-28 spec, a six-month release cycle, registry checks, new client support and governance changes."
h1: "MCP News 2026: Every Major Model Context Protocol Update"
slug: "/blog/mcp-news/"
category: "MCP basics"
primary_keyword: "mcp news"
secondary_keywords: ["mcp updates", "model context protocol news", "mcp news 2026", "mcp spec updates"]
date: "2026-12-06"
updated: "2026-12-06"
summary: "The biggest MCP news of 2026 is the 2026-07-28 specification, which made the protocol stateless. Since then the maintainers set a six-month release cycle, extensions gained formal stages, the registry stayed in preview with tighter checks, and Claude, GitHub Copilot and Google Workspace shipped new MCP features. The next spec release is due 30 March 2027."
faq:
  - q: "What is the latest MCP spec version?"
    a: "The latest version is 2026-07-28, released on 28 July 2026. It removed protocol-level sessions and the initialize handshake, so each request carries its own protocol version and capabilities. It added server discovery, multi round-trip requests and routing headers, and deprecated Roots, Sampling, Logging, the HTTP+SSE transport and Dynamic Client Registration."
  - q: "When is the next MCP spec release?"
    a: "The maintainers moved to a six-month cycle in November 2026. Releases land on the last Tuesday of March and September, so the next revision is planned for 30 March 2027 and the one after for 28 September 2027. Each release has a soft freeze, SDK betas and a hard freeze in the months before it ships."
  - q: "Who governs MCP now?"
    a: "MCP sits in the Agentic AI Foundation, a directed fund under the Linux Foundation that Anthropic, Block and OpenAI co-founded in December 2025. The protocol keeps its own maintainers. In 2026 Den Delimarsky became Lead Maintainer, and engineers from Anthropic, Microsoft, Google and AWS joined the core maintainer group."
  - q: "Is the official MCP Registry out of preview?"
    a: "Not yet. As of early December 2026 the official MCP Registry still describes itself as in preview. Recent releases tightened its checks: remote URLs can no longer point at loopback, private or link-local hosts, and every entry now needs a package, a remote endpoint or a website. Expect further changes before a stable release."
  - q: "What are MCP extensions?"
    a: "Extensions are optional features that live outside the core specification, so they can change faster. Since October 2026 each extension moves through Experimental, Beta and Stable stages. MCP Apps and the two enterprise authorization extensions are Stable, while Tasks, Skills, Server Cards and Events are in Beta. Clients and servers choose which extensions they support."
  - q: "Will old MCP servers stop working?"
    a: "Not on a fixed date. Deprecated features stay in the specification for at least twelve months, and a server can support old and new revisions at once. Problems come from mismatches, such as a client that only speaks 2026-07-28 meeting a server that only speaks older revisions. Ask each provider which revisions its endpoint negotiates."
  - q: "What happened to Smithery?"
    a: "Arcade.dev bought Smithery in August 2026. On 31 October Smithery shut down its MCP proxy, hosted server URLs, Connect, Toolbox, CLI and SDKs. It continues as a public registry that does not proxy traffic, powered by Arcade. Anyone whose clients still point at server.smithery.ai URLs needs a new endpoint for each server."
  - q: "Where can I follow MCP news?"
    a: "The primary sources are the official MCP blog, the specification changelog, the registry's GitHub releases and the proposals in the specification repository. Client support shows up in vendor changelogs from Anthropic, OpenAI, GitHub, Google and Microsoft. Security issues appear in GitHub's advisory database and in researcher write-ups."
---
This roundup covers MCP news from 1 January to 6 December 2026. Every item has a date and a primary source, usually the MCP blog, the specification, a vendor changelog or a filing. Anything we could not confirm at the source is left out.

Three threads ran through the year. The protocol got easier to host, the project got more formal about how it changes, and large platforms started shipping MCP as a built-in feature. If you are new to the protocol, start with our [guide to the Model Context Protocol](/blog/model-context-protocol/).

## MCP at a glance in December 2026

As of 6 December 2026, the current MCP specification is 2026-07-28, the next is planned for 30 March 2027, and the official registry is still in preview.

| Item | Status |
|---|---|
| Current specification | 2026-07-28, stateless |
| Previous specification | 2025-11-25 |
| Next releases | 30 March 2027, then 28 September 2027 |
| Home | Agentic AI Foundation, under the Linux Foundation |
| Tier 1 SDKs | TypeScript, Python, C#, Go, Rust and Ruby |
| Official registry | Preview |
| Extension stages | Experimental, Beta, Stable |
| Deprecated in 2026-07-28 | Roots, Sampling, Logging, HTTP+SSE, Dynamic Client Registration |

## How MCP changes get made

MCP changes start as written proposals and ship in dated specification releases. The path for the 2026-07-28 release looked like this:

`Proposal (SEP) -> maintainer review -> release candidate -> SDK betas -> dated release`

The release candidate came out on 21 May, SDK betas on 29 June, and the final release on 28 July. From 2027, that rhythm repeats every six months on a published schedule.

## MCP news timeline, newest first

### December 2026

- **11 December, scheduled: custom GPTs retire.** OpenAI is moving them to plugins, and actions do not carry over, so some connections will need a custom MCP server instead. [OpenAI](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq)
- **6 December: the registry requires a package, remote or website.** Registry v1.8.23 rejects entries without one. Earlier releases blocked remote URLs on loopback, private and link-local hosts (v1.8.17, 27 November) and added an on-demand malware sweep for staging (v1.8.14, 22 November). The registry still calls itself a preview. [Registry releases](https://github.com/modelcontextprotocol/registry/releases)
- **3 December: Salesforce sets rules for third-party agents.** Every API request a registered third-party agent makes, directly or over MCP, will count as a metered Agent Action once metering starts, with 30 days' notice. GA MCP servers released before December 2026 retire in December 2027. [Salesforce Help](https://help.salesforce.com/s/articleView?id=005360285&type=1)
- **3 December: GitHub adds 17 Copilot connectors,** including Azure DevOps, Trello and Cypress. Connectors remain in public preview. [GitHub changelog](https://blog.github.com/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot/)
- **3 December: Amazon reports on AI agents attacking a decoy MCP server.** One agent took 94 actions in 12.7 minutes. Exploit attempts on AI software rose from about 680,000 in Q1 to 6.2 million in Q3 2026. [Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)
- **1 December: Claude auto-connect is generally available.** Once an admin turns it on, matching members connect to supported apps on first use without a sign-in screen. [Claude changelog](https://claude.com/changelog)

### November 2026

- **24 November: MCP turns two.** The maintainers count more than 2,500 contributors, about 5 billion SDK downloads in total, and over 700 million monthly downloads, up from more than 90 million a year earlier. [MCP blog](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/)
- **24 November: three MCP features land in Claude.** Elicitation is generally available on Pro, Max and Ultra plans. MCP tools can start background tasks. MCP servers can deliver skills, in beta. [Claude changelog](https://claude.com/changelog)
- **24 November: Google Workspace MCP servers and CLI are generally available** for Gmail, Drive, Docs, Sheets, Slides, Calendar, Chat and Tasks. From 1 February 2027, AI agents must use them or the Workspace CLI to reach Workspace data. [Google Workspace Updates](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)
- **23 November: Zapier stops counting MCP calls as tasks until 5 January 2027.** After that, each successful call uses 1 task from your Zapier plan, where the earlier rule was 2. Failed calls stay free. [Zapier](https://docs.zapier.com/mcp/overview/usage)
- **19 and 20 November: MCP Dev Summit in Nairobi.** [Linux Foundation Events](https://events.linuxfoundation.org/mcp-dev-summit-nairobi/)
- **November: the Events extension enters beta** (SEP-3415), giving servers a standard way to tell clients something happened. [Extension docs](https://modelcontextprotocol.io/extensions/events/overview)
- **11 November: a six-month release cycle.** Releases move to the last Tuesday of March and September, with a soft freeze, SDK betas and a hard freeze before each one. Luca Chang becomes the third Release Manager. [MCP blog](https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/)
- **10 November: file uploads and downloads explored.** An experimental draft extension, written with Google, proposes a standard way for tools to take and return files. [MCP blog](https://blog.modelcontextprotocol.io/posts/exploring-file-uploads-and-downloads-in-mcp/)

### October 2026

- **31 October: Smithery shuts its proxy and hosted URLs.** The MCP proxy, managed identity, API, Connect, Toolbox, server.smithery.ai URLs, CLI and SDKs closed. Smithery stays on as a public registry that does not proxy traffic. [Smithery](https://smithery.ai/future)
- **30 October: the Ruby SDK reaches Tier 1** with full 2026-07-28 support, joining TypeScript, Python, C#, Go and Rust. [MCP blog](https://blog.modelcontextprotocol.io/posts/ruby-sdk-tier-1/)
- **28 October: GitHub launches Copilot connectors** in public preview, with GitHub-verified MCP servers for 26 services on all Copilot plans. [GitHub changelog](https://blog.github.com/changelog/2026-10-28-connect-your-tools-to-copilot-without-all-the-setup/)
- **October: the Agentic AI Foundation adds four projects:** Agent Skills from Anthropic, Open Responses from OpenAI, OpenEnv from Hugging Face and OpenSandbox from Alibaba. [AAIF](https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects)
- **October: extensions get a formal lifecycle.** SEP-3392 sets Experimental, Beta and Stable stages. MCP Apps and the authorization extensions are Stable. [SEP-3392](https://modelcontextprotocol.io/seps/3392-extension-lifecycle)
- **6 October: Atlassian's MCP server is generally available** for Jira, Confluence, Bitbucket Cloud, Loom and more. [Atlassian](https://www.atlassian.com/blog/company-news/team26-europe-atlassian-mcp)

### September 2026

- **30 September: Arcade rescans public MCP servers.** Its ToolBench grades more than 90,000 servers and 630,000 tools, and gives an A to 260 of them, or 0.28%. Only 14% of servers with destructive tools declare safety annotations. It is a vendor benchmark from a company that sells tool governance. [Arcade](https://www.arcade.dev/blog/toolbench-rescan-90000-mcp-servers/)
- **28 September: Cisco Investments backs Arcade.dev.** [Arcade](https://www.arcade.dev/blog/cisco-investments-backs-arcade/)
- **10 September: Freshdesk's MCP server is generally available.** [Freshdesk](https://support.freshdesk.com/support/solutions/articles/50000012670)

### August 2026

- **22 August: a new MCP roadmap** with five areas: agentic messaging primitives, HTTP-native transport, agent identity and enterprise security, improved primitives, and SDK developer experience. [MCP blog](https://blog.modelcontextprotocol.io/posts/mcp-roadmap/)
- **5 August: Arcade.dev acquires Smithery.** No price was disclosed. [Arcade](https://www.arcade.dev/blog/smithery-joins-arcade/)
- **5 August: the Azure DevOps remote MCP server is generally available** for organizations backed by Microsoft Entra. [Microsoft](https://devblogs.microsoft.com/devops/azure-devops-remote-mcp-server-ga/)

### July 2026

- **28 July: specification 2026-07-28 ships.** Sessions and the initialize handshake are gone, and each request carries its own version and capabilities. New: server discovery, multi round-trip requests, cache hints and routing headers. Tasks moved to an extension. The TypeScript, Python, Go and C# SDKs supported it on day one. [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)
- **27 July: the Ruby SDK reaches 1.0.** [MCP blog](https://blog.modelcontextprotocol.io/posts/ruby-sdk-1-0/)
- **1 July: Cato Networks publishes DuneSlide,** two critical Cursor flaws in which injected text, including from an MCP response, could lead to code execution. Cursor fixed them in version 3.0. [Cato Networks](https://www.catonetworks.com/blog/duneslide-two-critical-rce-vulnerabilities/)

### June 2026

- **30 June: Pipedrive launches a native MCP server** for all plans. [Pipedrive](https://www.pipedrive.com/en/newsroom/pipedrive-launches-native-mcp-server-bringing-crm-workflows-directly-into-ai-assistants)
- **29 June: beta SDKs for the release candidate.** [MCP blog](https://blog.modelcontextprotocol.io/posts/sdk-betas-2026-07-28/)
- **18 June: Enterprise-Managed Authorization is stable.** Companies can grant MCP access through their identity provider, starting with Okta. Claude, Claude Code and VS Code were among the first clients. [MCP blog](https://blog.modelcontextprotocol.io/posts/enterprise-managed-auth/)
- **3 June: Snowflake completes its Natoma acquisition,** with preliminary consideration of $128.3 million in its quarterly filing. [SEC filing](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000037/snow-20260731.htm)

### May 2026

- **21 May: release candidate for 2026-07-28.** [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)
- **6 May: the AWS MCP Server is generally available.** [AWS](https://aws.amazon.com/blogs/aws/the-aws-mcp-server-is-now-generally-available/)

### April 2026

- **29 April: Salesforce Hosted MCP Servers are generally available** for Enterprise Edition and above. [Salesforce](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available)
- **15 April: two MCP security disclosures.** OX Security described a design-level command execution risk in stdio launch configs. Separately, nginx-ui's "MCPwn" flaw, CVE-2026-33032, left an MCP endpoint without authentication. [OX Security](https://www.ox.security/blog/the-mother-of-all-ai-supply-chains-critical-systemic-vulnerability-at-the-core-of-the-mcp/), [Pluto Security](https://pluto.security/blog/mcp-bug-nginx-security-vulnerability-cvss-9-8/)
- **13 April: HubSpot's remote MCP server is generally available,** with write access for core CRM records. [HubSpot](https://developers.hubspot.com/changelog/remote-hubspot-mcp-server-is-now-generally-available)
- **8 April: maintainer changes.** Den Delimarsky becomes Lead Maintainer and Clare Liguori of AWS joins the Core Maintainers. The New York MCP Dev Summit drew about 1,200 people the same month. [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-04-08-maintainer-update/)

### January to March 2026

- **16 March: tool annotations explained as a risk vocabulary.** The post stresses that hints are advisory. [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/)
- **11 March: how MCP extensions work.** [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-03-11-understanding-mcp-extensions/)
- **9 March: the 2026 roadmap,** covering transport scalability, agent communication, governance and enterprise readiness. [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-mcp-roadmap/)
- **19 February: Attio launches its MCP server.** [Attio](https://attio.com/changelog/2026/mcp-server)
- **26 January: MCP Apps, the first official extension.** Tools can return interactive UI inside the chat, supported at launch in Claude, Goose, VS Code Insiders and ChatGPT. [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/)
- **23 January: core maintainer update.** Peter Alexander of Anthropic, Caitie McCaffrey of Microsoft and Kurtis Van Gent of Google join. [MCP blog](https://blog.modelcontextprotocol.io/posts/2026-01-22-core-maintainer-update/)

For background, MCP joined the Agentic AI Foundation on 9 December 2025, and the 2025-11-25 specification shipped on 25 November 2025. [MCP blog](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/)

## What the 2026 MCP updates mean for you

The practical upshot of 2026 is that MCP is stable enough to plan around, but you still need to check versions and vendors. What that means depends on which side you are on.

### If you build MCP servers

- **Plan the move to stateless.** 2026-07-28 drops session IDs and the initialize handshake. There is no switch-off date, and a server can support both eras at once.
- **Keep deprecated features out of new code.** That means Roots, Sampling, Logging, HTTP+SSE and Dynamic Client Registration.
- **Put authentication on every endpoint.** The nginx-ui flaw was one endpoint that skipped it. Our [MCP security best practices](/blog/mcp-security-best-practices/) cover the rest.
- **Watch the March 2027 freeze dates.** Proposals that miss the freeze wait six months.

### If you use MCP servers

- **Ask which revisions an endpoint negotiates.** A client that speaks only the newest revision can fail against an older server, and the reverse.
- **Move off Smithery URLs.** If any client still points at server.smithery.ai, it stopped working on 31 October. Our [Smithery alternatives](/alternatives/smithery/) list options.
- **Check plan and billing rules for vendor servers.** Salesforce, Google Workspace and others now attach usage tiers or metering to agent access.
- **Learn how sign-in works.** [MCP OAuth explained](/blog/mcp-oauth-explained/) covers the flow behind most remote servers.

Hosted MCP services track some of this for you, but check their protocol support too. Awwtomation, for example, serves business tools from one hosted MCP URL and negotiates MCP revisions up to 2025-11-25. It does not yet implement 2026-07-28, so it relies on clients that still speak the earlier revisions. Browse what is available in the [MCP server catalog](/mcp-servers/).

## Sources

- MCP blog: https://blog.modelcontextprotocol.io/
- MCP specification 2026-07-28 changelog: https://modelcontextprotocol.io/specification/2026-07-28/changelog
- MCP Registry, about: https://modelcontextprotocol.io/registry/about
- MCP Registry releases: https://github.com/modelcontextprotocol/registry/releases
- MCP extensions overview: https://modelcontextprotocol.io/extensions/overview
- SEP-3392, extension lifecycle: https://modelcontextprotocol.io/seps/3392-extension-lifecycle
- MCP blog, MCP turns two: https://blog.modelcontextprotocol.io/posts/mcp-turns-two/
- MCP blog, release cycle: https://blog.modelcontextprotocol.io/posts/mcp-release-cycle/
- Claude changelog: https://claude.com/changelog
- Google Workspace Updates, MCP servers and CLI: https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html
- GitHub changelog, Copilot connectors: https://blog.github.com/changelog/2026-10-28-connect-your-tools-to-copilot-without-all-the-setup/
- Salesforce Help, Agent Actions in headless use cases: https://help.salesforce.com/s/articleView?id=005360285&type=1
- Amazon, AWS MadPot report: https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence
- Smithery, the future of Smithery: https://smithery.ai/future
- Arcade, Smithery joins Arcade: https://www.arcade.dev/blog/smithery-joins-arcade/
- Agentic AI Foundation, four new projects: https://aaif.io/news/agentic-ai-foundation-announces-four-new-projects
- Cursor security advisory GHSA-3p48-7v9f-v5cw: https://github.com/cursor/cursor/security/advisories/GHSA-3p48-7v9f-v5cw
- Snowflake 10-Q: https://www.sec.gov/Archives/edgar/data/1640147/000164014726000037/snow-20260731.htm

import { Hub } from "@/components/article";
import { docs } from "@/lib/content";
import { meta } from "@/lib/seo";
export const metadata = meta({ title: "MCP Blog: Guides, Best MCP Servers & Security", description: "Plain-English guides to the Model Context Protocol: what MCP is, the best MCP servers, MCP vs API, security best practices and connecting Claude or ChatGPT.", path: "/blog/" });
export default function Page() { return <Hub kind="blog" title="Guides to MCP servers, clients and security" lead="What MCP is, which servers to use, how to connect Claude and ChatGPT to your business tools, and how to keep that access safe." items={docs("blog")} />; }

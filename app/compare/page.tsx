import { Hub } from "@/components/article";
import { docs } from "@/lib/content";
import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Compare Awwtomation MCP with Composio, Zapier, Pipedream", description: "Side-by-side comparisons of Awwtomation MCP with Composio, Zapier MCP, Pipedream, Smithery, Klavis, Nango, Paragon and MintMCP: pricing, tools and fit.", path: "/compare/" });
export default function Page() { return <Hub kind="compare" title="Awwtomation compared with other MCP platforms" lead="Side-by-side comparisons with Composio, Zapier MCP, Pipedream, Smithery, Klavis, Nango, Paragon and MintMCP: setup, permissions, pricing and fit." items={docs("compare")} />; }

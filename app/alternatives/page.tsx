import { Hub } from "@/components/article";
import { docs } from "@/lib/content";
import { meta } from "@/lib/seo";
export const metadata = meta({ title: "Composio, Pipedream, Smithery & Zapier MCP Alternatives", description: "The best alternatives to Composio, Pipedream, Smithery and Zapier MCP in 2026, compared on pricing, setup, tool depth and who each one is for.", path: "/alternatives/" });
export default function Page() { return <Hub kind="alternatives" title="Alternatives to Composio, Pipedream, Smithery and Zapier MCP" lead="The options worth a look when one of these platforms stops fitting, and the kind of team each one suits." items={docs("alternatives")} />; }

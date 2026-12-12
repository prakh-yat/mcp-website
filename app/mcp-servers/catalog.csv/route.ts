import { server, servers } from "@/lib/data";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

// Export only the publicly listed tools. A large connector may expose more operations.
function cell(value: string | number) {
  const text = String(value).replace(/^([=+@-])/, "'$1");
  return `"${text.replaceAll('"', '""')}"`;
}

export function GET() {
  const rows = servers().map(({ slug, name, categoryLabel }) => {
    const entry = server(slug);
    if (!entry) throw new Error(`Missing catalog entry: ${slug}`);
    const read = entry.tools.filter(t => t.access === "read").length;
    return [name, categoryLabel, read, entry.tools.length - read, abs(`/mcp-servers/${slug}/`)];
  });
  const header = ["Server", "Category", "Listed read tools", "Listed write tools", "Setup URL"];
  const csv = [header, ...rows].map(row => row.map(cell).join(",")).join("\r\n");
  return new Response(csv, { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="awwtomation-mcp-servers.csv"',
    "X-Robots-Tag": "noindex"
  } });
}

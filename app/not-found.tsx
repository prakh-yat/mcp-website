import type { Metadata } from "next";
import { Btn } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="hero hero--grid wrap" data-tone="paper" aria-labelledby="hero-title" style={{ minHeight: "78vh", display: "grid", alignContent: "center" }}>
      <div className="head" data-enter="">
        <h1 className="h-hero" id="hero-title">
          This page is not here
        </h1>
        <p className="lead">The link may be old, or the page moved. The directory lists every MCP server we host.</p>
        <div className="actions">
          <Btn href="/mcp-servers/">Browse MCP servers</Btn>
          <Btn href="/" variant="ghost">
            Go to the home page
          </Btn>
        </div>
      </div>
    </section>
  );
}

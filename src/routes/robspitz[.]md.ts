import { createFileRoute } from "@tanstack/react-router";

import { buildCareerMarkdown } from "@/lib/wallet-knowledge.server";

// Rob's career as plain Markdown, for a visitor's own AI assistant to read.
export const Route = createFileRoute("/robspitz.md")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: () =>
        new Response(buildCareerMarkdown(), {
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
            "Access-Control-Allow-Origin": "*",
          },
        }),
    },
  },
});

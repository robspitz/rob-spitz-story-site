import { createFileRoute } from "@tanstack/react-router";

import { BeyondPage } from "@/components/site/BeyondPage";
import { SiteShell } from "@/components/site/SiteShell";
import { getRequestOrigin } from "@/lib/origin.functions";
import { beyondHead, sharedVerdict } from "@/lib/page-head";

export const Route = createFileRoute("/beyond-the-cv")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { result?: string } => {
    const result = search["result"];
    return typeof result === "string" && sharedVerdict("en", result) ? { result } : {};
  },
  loaderDeps: ({ search }) => ({ result: search.result }),
  loader: async ({ deps }) => ({ origin: await getRequestOrigin(), result: deps.result }),
  head: ({ loaderData }) => beyondHead("en", loaderData?.origin, loaderData?.result),
  component: BeyondTheCvPage,
});

function BeyondTheCvPage() {
  const { result } = Route.useSearch();
  return (
    <SiteShell activeSection="beyond">
      <BeyondPage openTest={Boolean(result)} />
    </SiteShell>
  );
}

// Beyond the CV in Spanish. Same page as "/beyond-the-cv": the language comes from the address.
import { createFileRoute } from "@tanstack/react-router";

import { BeyondPage } from "@/components/site/BeyondPage";
import { SiteShell } from "@/components/site/SiteShell";
import { getRequestOrigin } from "@/lib/origin.functions";
import { beyondHead, sharedVerdict } from "@/lib/page-head";

export const Route = createFileRoute("/es/beyond-the-cv")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { result?: string } => {
    const result = search["result"];
    return typeof result === "string" && sharedVerdict("es", result) ? { result } : {};
  },
  loaderDeps: ({ search }) => ({ result: search.result }),
  loader: async ({ deps }) => ({ origin: await getRequestOrigin(), result: deps.result }),
  head: ({ loaderData }) => beyondHead("es", loaderData?.origin, loaderData?.result),
  component: BeyondTheCvPageEs,
});

function BeyondTheCvPageEs() {
  const { result } = Route.useSearch();
  return (
    <SiteShell activeSection="beyond">
      <BeyondPage openTest={Boolean(result)} />
    </SiteShell>
  );
}

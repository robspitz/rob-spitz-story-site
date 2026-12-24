import { createFileRoute } from "@tanstack/react-router";

import { CvPage } from "@/components/site/CvPage";
import { getRequestOrigin } from "@/lib/origin.functions";
import { cvHead } from "@/lib/page-head";

export const Route = createFileRoute("/cv")({
  staticData: { sitemap: true },
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => cvHead("en", loaderData?.origin),
  component: CvPage,
});

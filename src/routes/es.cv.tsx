// The CV page in Spanish. Same page as "/cv": the language comes from the address.
import { createFileRoute } from "@tanstack/react-router";

import { CvPage } from "@/components/site/CvPage";
import { getRequestOrigin } from "@/lib/origin.functions";
import { cvHead } from "@/lib/page-head";

export const Route = createFileRoute("/es/cv")({
  staticData: { sitemap: true },
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => cvHead("es", loaderData?.origin),
  component: CvPage,
});

import { createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { CaseStudyPage } from "@/components/site/CaseStudyPage";
import { NotFound } from "@/components/site/NotFound";
import { SiteShell } from "@/components/site/SiteShell";
import { notFoundHead } from "@/lib/not-found-head";
import { getRequestOrigin } from "@/lib/origin.functions";
import { caseStudyHead } from "@/lib/page-head";
import { getCaseStudy, getNextCaseStudy } from "@/lib/work";

export const Route = createFileRoute("/work/$slug")({
  staticData: { sitemap: true },
  beforeLoad: async () => ({ origin: await getRequestOrigin() }),
  loader: async ({ params, context }) => {
    const study = getCaseStudy(params.slug);
    const next = getNextCaseStudy(params.slug);
    if (!study || !next) throw notFound();
    return { study, next, origin: context.origin };
  },
  head: ({ loaderData, match }) =>
    loaderData
      ? caseStudyHead("en", loaderData.origin, loaderData.study)
      : notFoundHead(match.context.origin),
  component: WorkCaseStudy,
  notFoundComponent: CaseStudyNotFound,
  errorComponent: CaseStudyError,
});

function WorkCaseStudy() {
  const { study, next } = Route.useLoaderData();
  return (
    <SiteShell activeSection="work">
      <CaseStudyPage study={study} next={next} />
    </SiteShell>
  );
}

function CaseStudyNotFound() {
  return <NotFound />;
}

function CaseStudyError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <NotFound
      title="This block didn't load"
      body="Something went wrong. Please try again in a moment."
    />
  );
}

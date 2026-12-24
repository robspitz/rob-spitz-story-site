import { createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { CaseStudyPage } from "@/components/site/CaseStudyPage";
import { NotFound } from "@/components/site/NotFound";
import { SiteShell } from "@/components/site/SiteShell";
import { notFoundHead } from "@/lib/not-found-head";
import { getRequestOrigin } from "@/lib/origin.functions";
import { caseStudyHead } from "@/lib/page-head";
import { contentFor } from "@/lib/i18n/content";
import { getNextCaseStudy } from "@/lib/work";

export const Route = createFileRoute("/es/work/$slug")({
  staticData: { sitemap: true },
  beforeLoad: async () => ({ origin: await getRequestOrigin() }),
  loader: async ({ params, context }) => {
    // The same case studies as in English, in their Spanish wording.
    const studies = contentFor("es").CASE_STUDIES;
    const study = studies.find((s) => s.slug === params.slug);
    const nextSlug = getNextCaseStudy(params.slug)?.slug;
    const next = studies.find((s) => s.slug === nextSlug);
    if (!study || !next) throw notFound();
    return { study, next, origin: context.origin };
  },
  head: ({ loaderData, match }) =>
    loaderData
      ? caseStudyHead("es", loaderData.origin, loaderData.study)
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

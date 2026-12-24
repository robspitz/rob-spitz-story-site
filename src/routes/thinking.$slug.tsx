import { createFileRoute, notFound, type ErrorComponentProps } from "@tanstack/react-router";

import { ArticlePage } from "@/components/site/ArticlePage";
import { NotFound } from "@/components/site/NotFound";
import { SiteShell } from "@/components/site/SiteShell";
import { notFoundHead } from "@/lib/not-found-head";
import { getRequestOrigin } from "@/lib/origin.functions";
import { articleHead } from "@/lib/page-head";
import { getArticle } from "@/lib/thinking";

export const Route = createFileRoute("/thinking/$slug")({
  staticData: { sitemap: true },
  beforeLoad: async () => ({ origin: await getRequestOrigin() }),
  loader: async ({ params, context }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article, origin: context.origin };
  },
  head: ({ loaderData, match }) =>
    loaderData
      ? articleHead("en", loaderData.origin, loaderData.article)
      : notFoundHead(match.context.origin),
  component: ThinkingArticle,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ThinkingArticle() {
  const { article } = Route.useLoaderData();
  return (
    <SiteShell>
      <ArticlePage article={article} />
    </SiteShell>
  );
}

function ArticleNotFound() {
  return <NotFound />;
}

function ArticleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <NotFound
      title="This block didn't load"
      body="Something went wrong. Please try again in a moment."
    />
  );
}

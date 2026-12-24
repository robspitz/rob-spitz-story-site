import { useLang } from "@/hooks/use-lang";
import { Link } from "@tanstack/react-router";

import type { Article } from "@/lib/thinking";

import { ProofLinkRow } from "./ProofLinkRow";
import { SourceLinks } from "./SourceLinks";

function BackHome() {
  const { paths, t } = useLang();
  return (
    <Link
      to={paths.home}
      className="chain-label inline-flex min-h-11 items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
    >
      <span aria-hidden="true">←</span> {t("Back home")}
    </Link>
  );
}

/** Long-form article: narrow column, large title, generous line height. */
export function ArticlePage({ article }: { article: Article }) {
  const { c, paths, t } = useLang();
  const others = c.ARTICLES.filter((a) => a.slug !== article.slug);
  return (
    <article className="mx-auto max-w-2xl px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-32">
      <BackHome />
      <header className="mt-8 border-b border-border pb-10">
        <p className="chain-label text-primary">{article.meta}</p>
        <h1 className="headline mt-5 text-[clamp(2.25rem,7vw,4rem)] text-foreground">
          {article.title}
        </h1>
      </header>
      <div className="mt-10 space-y-7 text-[1.125rem] leading-[1.8] text-foreground/90 sm:text-[1.1875rem]">
        {article.body.map((block) =>
          typeof block === "string" ? (
            <p key={block}>{block}</p>
          ) : (
            <h2 key={block.heading} className="headline pt-4 text-2xl text-foreground sm:text-[1.75rem]">
              {block.heading}
            </h2>
          ),
        )}
      </div>
      <aside
        aria-labelledby="takeaway-title"
        className="mt-12 rounded-md border border-primary/50 bg-card p-6 sm:p-8"
      >
        <h2 id="takeaway-title" className="chain-label text-primary">
          {t("The takeaway")}
        </h2>
        <p className="headline mt-4 text-xl leading-snug text-foreground sm:text-2xl">
          {article.takeaway}
        </p>
      </aside>
      {(article.proofs || article.sources) && (
        <section aria-labelledby="examples-title" className="mt-10">
          <h2 id="examples-title" className="chain-label text-muted-foreground">
            {t("The examples, in full")}
          </h2>
          {article.proofs && (
            <ul className="mt-2 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
              {article.proofs.map((proof) => (
                <li key={proof.label}>
                  <ProofLinkRow proof={proof} prefix={false} view="recruiter" />
                </li>
              ))}
            </ul>
          )}
          {article.sources && <SourceLinks sources={article.sources} className="mt-3" />}
        </section>
      )}
      {others.length > 0 && (
        <nav aria-labelledby="more-thinking-title" className="mt-12">
          <h2 id="more-thinking-title" className="chain-label text-muted-foreground">
            {t("More of my thinking")}
          </h2>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  to={paths.article}
                  params={{ slug: other.slug }}
                  className="group flex min-h-14 items-center justify-between gap-4 py-3 text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  {other.title}
                  <span aria-hidden="true" className="text-primary">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <footer className="mt-14 border-t border-border pt-6">
        <BackHome />
      </footer>
    </article>
  );
}

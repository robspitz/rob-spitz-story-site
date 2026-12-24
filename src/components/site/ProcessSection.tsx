import { useManc } from "@/hooks/use-site-modes";
import { Link } from "@tanstack/react-router";

import { useLang } from "@/hooks/use-lang";
import type { ProcessStep } from "@/lib/site";

import { ProofLinkRow } from "./ProofLinkRow";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

/** One step of the method. Always shown complete: nothing dims or waits for a scroll. */
function Step({ step, last }: { step: ProcessStep; last: boolean }) {
  const { t } = useLang();
  return (
    <li
      className="relative pb-8 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-5 lg:pt-10 lg:last:pr-0"
    >
      {!last && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-2 top-3 w-px bg-primary/60 lg:bottom-auto lg:left-3 lg:right-0 lg:top-2 lg:h-px lg:w-auto"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute left-2 top-1.5 z-10 size-3 -translate-x-1/2 rotate-45 border border-primary bg-primary shadow-[0_0_14px_1px_var(--color-primary)] lg:left-1.5 lg:top-2 lg:-translate-y-1/2 lg:translate-x-0"
      />
      <article
        className="flex h-full flex-col rounded-md border border-primary/45 bg-card/70 p-5 backdrop-blur-sm"
      >
        <p className="chain-label text-primary">
          {t("Step")} {step.step}
        </p>
        <h3 className="headline mt-4 text-2xl text-foreground lg:text-[1.375rem] xl:text-2xl">
          {step.title}
        </h3>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/80">{step.copy}</p>
        <ul aria-label={t("Proof")} className="mt-auto flex flex-col pt-4">
          {step.proofs.map((p) => (
            <li key={p.label}>
              <ProofLinkRow proof={p} />
            </li>
          ))}
        </ul>
      </article>
    </li>
  );
}

export function ProcessSection() {
  const { t } = useManc();
  const { c, paths, t: tl } = useLang();
  const PROCESS = c.PROCESS;
  const article = c.ARTICLES.find((a) => a.slug === PROCESS.article);
  const others = c.ARTICLES.filter((a) => a.slug !== PROCESS.article);
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeader id="process-title" label={PROCESS.label} heading={PROCESS.heading} />
        <Reveal delay={80}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85">
            {t(PROCESS.intro)}
          </p>
        </Reveal>

        <ol className="mt-12 lg:grid lg:grid-cols-5">
          {PROCESS.steps.map((s, i) => (
            <Step key={s.step} step={s} last={i === PROCESS.steps.length - 1} />
          ))}
        </ol>

        {article && (
          <Reveal className="mt-12">
            <Link
              to={paths.article}
              params={{ slug: article.slug }}
              className="btn-outline h-auto border-primary py-3 text-left text-primary"
            >
              <span>
                {tl("Read my take:")} {article.title}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
            {others.length > 0 && (
              <ul className="mt-3 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      to={paths.article}
                      params={{ slug: other.slug }}
                      className="inline-flex min-h-11 items-center gap-2 text-foreground/85 underline decoration-primary/0 underline-offset-4 transition-[text-decoration-color] hover:decoration-primary"
                    >
                      <span aria-hidden="true" className="text-primary">
                        →
                      </span>
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        )}
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { statStudy, type Stat } from "@/lib/site";
import type { SiteView } from "@/lib/view";
import { cn } from "@/lib/utils";

import { CountUp } from "./CountUp";
import { ContextLink, EvidenceLink } from "./EvidenceLink";
import { Reveal } from "./Reveal";

/** Width of the last cell so the final row of the full list has no empty cell (2, 3 and 4 columns). */
function lastCellSpan(count: number) {
  return cn(
    count % 2 === 1 && "col-span-2",
    count % 3 === 1 ? "md:col-span-3" : count % 3 === 2 ? "md:col-span-2" : "md:col-span-1",
    count % 4 === 1
      ? "lg:col-span-4"
      : count % 4 === 2
        ? "lg:col-span-3"
        : count % 4 === 3
          ? "lg:col-span-2"
          : "lg:col-span-1",
  );
}

/** The figure itself, counting up. Where its work has a case study, the number opens it. */
function StatNumber({ stat: s }: { stat: Stat }) {
  const study = statStudy(s);
  const { paths, t } = useLang();
  const number = (
    <CountUp
      value={s.value}
      {...(s.decimals !== undefined ? { decimals: s.decimals } : {})}
      {...(s.prefix !== undefined ? { prefix: s.prefix } : {})}
      {...(s.suffix !== undefined ? { suffix: s.suffix } : {})}
    />
  );
  // Same height as a linked figure, so every figure in a row sits on one line.
  if (!study) return <span className="inline-flex min-h-11 items-center">{number}</span>;
  return (
    <Link
      to={paths.study}
      params={{ slug: study }}
      className="inline-flex min-h-11 items-center underline decoration-transparent decoration-2 underline-offset-[0.18em] transition-colors hover:text-primary hover:decoration-primary focus-visible:decoration-primary"
    >
      {number}
      <span className="sr-only">
        {" "}
        {s.label}: {t("open the {where} case study").replace("{where}", s.where)}
      </span>
    </Link>
  );
}

/** The short view shows only the strongest figures; the full site shows them all. */
export function ProofBar({ view }: { view: SiteView }) {
  const { t } = useManc();
  const { c } = useLang();
  const { COMPANIES, HOME_SECTIONS, STATS } = c;
  const skim = view === "recruiter";
  const stats = skim ? STATS.filter((s) => s.skim) : STATS;
  return (
    <section
      id="proof"
      aria-labelledby="proof-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="chain-label text-primary">{HOME_SECTIONS.results}</p>
            <h2
              id="proof-title"
              className="headline mt-3 text-[clamp(1.75rem,4vw,2.75rem)] text-foreground"
            >
              {t(HOME_SECTIONS.resultsHeading)}
            </h2>
          </div>
          <p className="chain-label flex min-h-8 items-center gap-2 text-foreground/80">
            <Check className="size-3.5 text-primary" strokeWidth={3} aria-hidden="true" />
            {t("Evidence linked")}
          </p>
        </div>

        <Reveal className="mt-6">
          <dl
            className={cn(
              "grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border",
              skim ? "lg:grid-cols-4" : "md:grid-cols-3 lg:grid-cols-4",
            )}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={cn(
                  "group flex flex-col-reverse justify-end gap-2 bg-background p-5 transition-colors duration-300 hover:bg-card sm:p-6",
                  // The full list can leave gaps in the last row: its last figure fills them.
                  !skim && i === stats.length - 1 && lastCellSpan(stats.length),
                )}
              >
                <dd className="chain-label flex items-start gap-1.5 text-foreground/85">
                  {s.proof && (
                    <Check
                      className="mt-px size-3.5 shrink-0 text-primary"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {s.label}
                    <span className="mt-1 block text-foreground/70">{s.where}</span>
                    {s.proof ? (
                      <EvidenceLink proof={s.proof} subject={s.label} className="mt-1" />
                    ) : (
                      s.context && <ContextLink to={s.context} subject={s.label} className="mt-1" />
                    )}
                  </span>
                </dd>
                <dt className="headline text-[clamp(1.9rem,4.4vw,2.75rem)] text-foreground transition-colors duration-300 group-hover:text-primary">
                  <StatNumber stat={s} />
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="mt-10" delay={100}>
          <ul
            aria-label={t("Companies I've worked with")}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:gap-x-3 tracking-[0.2em] text-muted-foreground [font-variant-caps:all-small-caps]"
          >
            {COMPANIES.map((c, i) => (
              <li key={c} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                )}
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

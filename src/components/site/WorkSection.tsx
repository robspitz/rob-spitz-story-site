import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { PROCESS } from "@/lib/site";
import type { SiteView } from "@/lib/view";
import type { CaseStudy } from "@/lib/work";
import { cn } from "@/lib/utils";

import { MediaPlaceholder } from "./MediaPlaceholder";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { TiltCard } from "./TiltCard";

function WorkCard({ study, featured }: { study: CaseStudy; featured: boolean }) {
  const { t } = useManc();
  const { paths } = useLang();
  return (
    <Link
      to={paths.study}
      params={{ slug: study.slug }}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card/70 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-(--shadow-glow)",
        featured && "md:grid md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]",
      )}
    >
      <div
        className={cn(
          "relative aspect-16/10 overflow-hidden border-b border-border",
          featured && "md:aspect-auto md:min-h-[26rem] md:border-b-0 md:border-r",
        )}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          {study.cover ? (
            <Picture
              image={study.cover.set}
              alt={study.cover.alt}
              sizes={
                featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"
              }
              className="size-full object-cover"
              {...(study.cover.position ? { style: { objectPosition: study.cover.position } } : {})}
            />
          ) : (
            <MediaPlaceholder title={study.project} note={t("Cover image pending")} />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="chain-label text-muted-foreground">{study.tagline}</p>
        <h3
          className={cn(
            "headline mt-4 text-foreground",
            featured ? "text-[clamp(1.75rem,3.4vw,2.75rem)]" : "text-[clamp(1.5rem,2.6vw,2rem)]",
          )}
        >
          {study.title}
        </h3>
        <p className="mt-5 flex items-start gap-2 text-lg font-medium text-foreground">
          <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rotate-45 bg-primary" />
          {study.cardWork}
        </p>
        <span className="mt-auto pt-8">
          <span className="inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/60 px-4 text-sm font-medium text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            {t("Read the case study")}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </span>
        </span>
      </div>
    </Link>
  );
}

/** A smaller card for the short view: all four the same size, side by side on wide screens. */
function CompactWorkCard({ study }: { study: CaseStudy }) {
  const { t } = useManc();
  const { paths } = useLang();
  return (
    <Link
      to={paths.study}
      params={{ slug: study.slug }}
      className="group grid h-full grid-cols-[6.5rem_minmax(0,1fr)] overflow-hidden rounded-md border border-border bg-card/70 transition-[border-color,box-shadow] duration-300 hover:border-primary/60 hover:shadow-(--shadow-glow) sm:flex sm:flex-col"
    >
      <div className="relative overflow-hidden border-r border-border sm:aspect-16/9 sm:border-r-0 sm:border-b">
        <div className="absolute inset-0">
          {study.cover ? (
            <Picture
              image={study.cover.set}
              alt={study.cover.alt}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 7rem"
              className="size-full object-cover"
              {...(study.cover.position ? { style: { objectPosition: study.cover.position } } : {})}
            />
          ) : (
            <MediaPlaceholder title={study.project} note={t("Cover image pending")} />
          )}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="chain-label text-muted-foreground">{study.project}</p>
        <h3 className="headline mt-2 text-lg text-foreground sm:text-xl">{study.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/85">{study.cardWork}</p>
        <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-2 text-sm font-medium text-primary">
          {t("Read the case study")}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </span>
      </div>
    </Link>
  );
}

export function WorkSection({ view }: { view: SiteView }) {
  const { t } = useManc();
  const { c, paths } = useLang();
  const { ARCHIVE_PROOF, CASE_STUDIES, EXPERIENCE, HOME_SECTIONS } = c;
  const article = c.ARTICLES.find((a) => a.slug === PROCESS.article);
  if (view === "recruiter") {
    return (
      <section
        id="work"
        aria-labelledby="work-title"
        className="scroll-mt-16 border-b border-border"
      >
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <p className="chain-label text-primary">{HOME_SECTIONS.work.label}</p>
          <h2
            id="work-title"
            className="headline mt-3 text-[clamp(1.75rem,4vw,2.75rem)] text-foreground"
          >
            {t(HOME_SECTIONS.work.heading)}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CASE_STUDIES.map((study) => (
              <li key={study.slug}>
                <CompactWorkCard study={study} />
              </li>
            ))}
          </ul>
          {article && (
            <Link
              to={paths.article}
              params={{ slug: article.slug }}
              className="group mt-4 flex min-h-14 flex-col gap-x-6 gap-y-1 rounded-md border border-input bg-card px-5 py-4 transition-colors hover:border-primary sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="chain-label text-primary">{HOME_SECTIONS.work.article}</span>
              <span className="flex items-center gap-3 text-lg font-medium text-foreground group-hover:text-primary">
                {article.title}
                <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </section>
    );
  }
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeader
          id="work-title"
          label={HOME_SECTIONS.work.label}
          heading={HOME_SECTIONS.work.heading}
        />
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/85">
          {t(
            "{n} case studies. Each one opens to what I owned, what the team did and the evidence.",
          ).replace("{n}", String(CASE_STUDIES.length))}
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CASE_STUDIES.map((study, i) => (
            <li
              key={study.slug}
              className={cn(
                i === 0 && "md:col-span-2 lg:col-span-3",
                // An odd card left alone on the last tablet row spans it.
                i === CASE_STUDIES.length - 1 &&
                  CASE_STUDIES.length % 2 === 0 &&
                  "md:col-span-2 lg:col-span-1",
              )}
            >
              <Reveal className="h-full" delay={i === 0 ? 0 : 60 * i}>
                <TiltCard className="h-full" tilt={i === 0 ? 2 : 5}>
                  <WorkCard study={study} featured={i === 0} />
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* Earlier results without a case study: one small row, each opening its timeline block. */}
        <Reveal>
          <div className="mt-8 rounded-md border border-input bg-card/50 px-5 py-4">
            <h3 className="chain-label text-primary">{ARCHIVE_PROOF.label}</h3>
            <ul className="mt-2 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
              {ARCHIVE_PROOF.items.map((item) => {
                const block = EXPERIENCE.find((b) => b.id === item.block);
                if (!block) return null;
                return (
                  <li key={item.block}>
                    <a
                      href={`#block-${item.block}`}
                      className="group flex min-h-11 items-center gap-2.5 py-1.5 text-sm"
                    >
                      {block.logo && (
                        <img
                          src={block.logo}
                          alt=""
                          width={20}
                          height={20}
                          loading="lazy"
                          decoding="async"
                          className="size-5 shrink-0 rounded-sm"
                        />
                      )}
                      <span className="min-w-0">
                        <span className="font-semibold text-foreground underline decoration-primary/50 underline-offset-4 group-hover:text-primary group-hover:decoration-primary">
                          {block.company}
                        </span>
                        <span className="text-foreground/80"> · {item.line}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

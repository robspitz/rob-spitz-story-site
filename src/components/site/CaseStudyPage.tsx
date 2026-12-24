import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { recommendationsForCompany } from "@/lib/testimonials";
import { cn } from "@/lib/utils";
import { CASE_STUDIES, formatResult, type CaseStudy } from "@/lib/work";

import { BuildLog } from "./BuildLog";
import { CountUp } from "./CountUp";
import { DeviceShowcase } from "./DeviceShowcase";
import { EvidenceLink } from "./EvidenceLink";
import { MediaPlaceholder } from "./MediaPlaceholder";
import { Picture } from "./Picture";
import { PullQuotes } from "./PullQuotes";
import { Reveal } from "./Reveal";
import { SourceLinks } from "./SourceLinks";

function Section({
  index,
  title,
  id,
  children,
}: {
  index: string;
  title: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-border">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8 md:py-24">
        <Reveal>
          <p className="chain-label text-primary">{index}</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="headline text-[clamp(2rem,4.5vw,3.25rem)] text-foreground">{title}</h2>
          <div className="mt-8">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}

function MediaBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="chain-label mb-4 text-muted-foreground">{label}</h3>
      {children}
    </div>
  );
}

export function CaseStudyPage({ study, next }: { study: CaseStudy; next: CaseStudy }) {
  const { lang, paths, t } = useLang();
  const number = String(CASE_STUDIES.findIndex((c) => c.slug === study.slug) + 1).padStart(2, "0");
  const meta = [
    { label: t("Role"), value: study.meta.role },
    { label: t("Company"), value: study.meta.company },
    { label: t("Year"), value: study.meta.year },
    { label: t("Tags"), value: study.meta.tags.join(" · ") },
  ];

  const hasResults = study.results.length > 0;
  const quotes = recommendationsForCompany(study.meta.company);
  const ownership = [
    { title: t("I owned"), items: study.ownership.owned },
    { title: t("I led with the team"), items: study.ownership.led },
    {
      title: hasResults ? t("The product achieved") : t("Where it stands"),
      items: [...(study.ownership.productNotes ?? []), ...study.results.map((r) => formatResult(r, lang))],
    },
  ].filter((col) => col.items.length > 0);

  return (
    <article>
      <header className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 md:pb-20 md:pt-40">
          <p className="chain-label animate-rise text-primary">
            {t("CASE STUDY")} {number}
          </p>
          <h1
            className="headline animate-rise mt-6 max-w-5xl text-[clamp(2.25rem,6vw,5rem)] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            {study.title}
          </h1>
          <p
            className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85"
            style={{ animationDelay: "160ms" }}
          >
            {study.summary}
          </p>
          <dl
            className="animate-rise mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4"
            style={{ animationDelay: "240ms" }}
          >
            {meta.map((m) => (
              <div key={m.label} className="bg-background p-4 sm:p-5">
                <dt className="chain-label text-muted-foreground">{m.label}</dt>
                <dd className="chain-label mt-2 text-foreground">{m.value}</dd>
              </div>
            ))}
          </dl>
          {study.link && (
            <a
              href={study.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              {study.link.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </header>

      <section aria-labelledby="ownership-title" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
          <Reveal>
            <h2 id="ownership-title" className="chain-label text-primary">
              {t("Who did what")}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground">
              {study.ownership.context}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
              {ownership.map((col) => (
                <div key={col.title} className="bg-background p-5 sm:p-6">
                  <h3 className="headline text-xl text-foreground">{col.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/85"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-primary"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {quotes.length > 0 && (
        <section aria-labelledby="signed-by-title" className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
            <Reveal>
              <h2 id="signed-by-title" className="chain-label text-primary">
                {t("SIGNED BY")}
              </h2>
              <PullQuotes
                quotes={quotes}
                idPrefix={`study-${study.slug}`}
                className="mt-6 max-w-3xl text-lg"
              />
            </Reveal>
          </div>
        </section>
      )}

      <Section index="01" title={t("The challenge")}>
        <p className="max-w-3xl text-lg leading-relaxed text-foreground/85">{study.challenge}</p>
      </Section>

      <Section index="02" title={t("What I did")}>
        <ul className="max-w-3xl space-y-4">
          {study.actions.map((a) => (
            <li key={a} className="flex gap-4 text-lg leading-relaxed text-foreground/85">
              <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rotate-45 bg-primary" />
              {a}
            </li>
          ))}
        </ul>
      </Section>

      {hasResults && (
      <Section index="03" title={t("Results")}>
        <dl
          className={cn(
            "grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border",
            // As many columns as there are results, so no cell is left empty.
            study.results.length >= 4
              ? "lg:grid-cols-4"
              : study.results.length === 3 && "lg:grid-cols-3",
          )}
        >
          {study.results.map((r, i) => (
            <div
              key={r.label}
              className={cn(
                "flex min-w-0 flex-col-reverse justify-end gap-3 bg-background p-5 sm:p-8 lg:p-6",
                // An odd count leaves a gap in the two-column layout: the last result fills it.
                study.results.length % 2 === 1 &&
                  i === study.results.length - 1 &&
                  "col-span-2 lg:col-span-1",
              )}
            >
              <dd className="chain-label flex items-start gap-1.5 text-muted-foreground">
                {r.proof && (
                  <Check
                    className="mt-px size-3.5 shrink-0 text-primary"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {r.label}
                  {r.proof && <EvidenceLink proof={r.proof} subject={r.label} className="mt-1" />}
                </span>
              </dd>
              <dt
                className={cn(
                  "headline text-[clamp(2.25rem,6vw,4.5rem)] text-foreground",
                  // Three or four narrow columns: sized so the longest figure fits its cell.
                  study.results.length >= 3 && "lg:text-[clamp(2rem,3.4vw,3.25rem)]",
                )}
              >
                <CountUp
                  value={r.value}
                  {...(r.decimals !== undefined ? { decimals: r.decimals } : {})}
                  {...(r.prefix !== undefined ? { prefix: r.prefix } : {})}
                  {...(r.suffix !== undefined ? { suffix: r.suffix } : {})}
                />
              </dt>
            </div>
          ))}
        </dl>
        {study.sources && <SourceLinks sources={study.sources} className="mt-6" />}
      </Section>
      )}

      <Section index={hasResults ? "04" : "03"} title={t("Media")} id="media">
        <div className="space-y-14">
          {!hasResults && study.sources && <SourceLinks sources={study.sources} />}
          {study.gallery && study.gallery.length > 2 && (
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              {study.gallery.map((img) => (
                <figure key={img.alt} className="mb-8 break-inside-avoid">
                  <Picture
                    image={img.set}
                    alt={img.alt}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full rounded-md border border-border"
                  />
                  {img.caption && (
                    <figcaption className="chain-label mt-3 text-muted-foreground">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
          {study.gallery && study.gallery.length <= 2 && (
            <div className="flex flex-col gap-6 md:flex-row">
              {study.gallery.map((img) => (
                <figure
                  key={img.alt}
                  className="min-w-0"
                  style={{ flex: `${img.set.width / img.set.height} 1 0%` }}
                >
                  <Picture
                    image={img.set}
                    alt={img.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full rounded-md border border-border"
                  />
                  {img.caption && (
                    <figcaption className="chain-label mt-3 text-muted-foreground">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}
          {study.nfts && (
            <MediaBlock label={study.nfts.label}>
              <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-5">
                {study.nfts.items.map((nft) => (
                  <li key={nft.alt}>
                    <figure>
                      <div className="aspect-square overflow-hidden rounded-sm border border-border bg-foreground">
                        <Picture
                          image={nft.set}
                          alt={nft.alt}
                          sizes="(min-width: 640px) 16rem, 45vw"
                          className="size-full object-contain"
                        />
                      </div>
                      <figcaption className="chain-label mt-3 text-muted-foreground">
                        {nft.caption}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </MediaBlock>
          )}
          {study.devices && (
            <MediaBlock label={t("Screen recording")}>
              <DeviceShowcase {...study.devices} subject={study.project} />
            </MediaBlock>
          )}
          {study.buildLog && (
            <MediaBlock label={t("Build log")}>
              <BuildLog steps={study.buildLog} />
            </MediaBlock>
          )}
          {study.mediaPlaceholder && (
            <div className="aspect-16/9 overflow-hidden rounded-md border border-dashed border-input">
              <MediaPlaceholder title={study.mediaPlaceholder} note={t("Image pending")} />
            </div>
          )}
        </div>
      </Section>

      <nav
        aria-label={t("Case studies")}
        className="mx-auto grid max-w-7xl gap-px border-b border-border bg-border sm:grid-cols-2"
      >
        <Link
          to={paths.home}
          hash="work"
          className="group bg-background px-5 py-10 transition-colors hover:bg-card sm:px-8 md:py-14"
        >
          <span className="chain-label text-muted-foreground">{t("All case studies")}</span>
          <span className="headline mt-3 block text-2xl text-foreground transition-colors group-hover:text-primary md:text-3xl">
            {t("← Back to work")}
          </span>
        </Link>
        <Link
          to={paths.study}
          params={{ slug: next.slug }}
          className="group bg-background px-5 py-10 transition-colors hover:bg-card sm:px-8 sm:text-right md:py-14"
        >
          <span className="chain-label text-muted-foreground">{next.project}</span>
          <span className="headline mt-3 block text-2xl text-foreground transition-colors group-hover:text-primary md:text-3xl">
            {t("Next case study →")}
          </span>
        </Link>
      </nav>
    </article>
  );
}

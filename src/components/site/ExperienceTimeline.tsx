import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Plus } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { EXPERIENCE as BLOCK_IDS, type ExperienceBlock } from "@/lib/site";
import { prefersReducedMotion } from "@/hooks/use-motion";
import { recommendationsForBlock } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

import { Picture } from "./Picture";
import { PullQuotes } from "./PullQuotes";
import { SourceLinks } from "./SourceLinks";
import { Reveal } from "./Reveal";

function BlockCard({
  block,
  open,
  onToggle,
}: {
  block: ExperienceBlock;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `block-${block.id}-details`;
  const quotes = recommendationsForBlock(block.id);
  const { paths, t } = useLang();

  return (
    <article
      data-open={open}
      className={cn(
        "rounded-md border bg-card/70 backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300",
        open
          ? "border-primary/60 shadow-(--shadow-glow)"
          : "border-border hover:-translate-y-0.5 hover:border-foreground/30",
        block.genesis && "border-dashed bg-card/30",
        block.genesis && !open && "opacity-75 hover:opacity-100",
      )}
    >
      {/* The whole header opens the block through the stretched Details button; the company
          name sits above it so it can be a link of its own. */}
      <div className="group relative rounded-md p-5 text-left sm:p-6">
        <span className="flex items-start justify-between gap-4">
          <span className="chain-label flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className={block.genesis ? "text-muted-foreground" : "text-primary"}>
              {block.genesis ? t("GENESIS BLOCK · ") : ""}
              {t("BLOCK")} #{block.id}
            </span>
            <span className="hidden text-muted-foreground/80 normal-case sm:inline">{block.hash}</span>
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className={cn(
              "chain-label flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 transition-colors duration-300 after:absolute after:inset-0 after:rounded-md",
              open
                ? "border-primary text-primary"
                : "border-input text-foreground/80 group-hover:border-primary group-hover:text-primary",
            )}
          >
            <span className="sr-only">
              {block.company}, {block.title}:
            </span>
            {open ? t("Close") : t("Details")}
            <Plus
              aria-hidden="true"
              className={cn(
                "size-3.5 transition-transform duration-300 motion-reduce:transition-none",
                open && "rotate-45",
              )}
            />
          </button>
        </span>

        <span className="chain-label mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-muted-foreground">
          {block.dates}
          {block.concurrent && (
            <span className="rounded-full border border-input px-2.5 py-0.5 text-foreground/80">
              {block.concurrent}
            </span>
          )}
        </span>
        <span
          className={cn(
            "headline mt-2 flex items-center gap-3 text-[clamp(1.75rem,4vw,2.5rem)]",
            block.genesis ? "text-foreground/80" : "text-foreground",
          )}
        >
          {block.logo && (
            <img
              src={block.logo}
              alt=""
              width={28}
              height={28}
              loading="lazy"
              decoding="async"
              className="size-7 shrink-0 rounded-sm"
            />
          )}
          {block.study ? (
            <Link
              to={paths.study}
              params={{ slug: block.study }}
              className="relative z-10 inline-flex min-h-11 items-center gap-2 underline decoration-primary/50 decoration-2 underline-offset-[0.2em] transition-colors hover:text-primary hover:decoration-primary"
            >
              {block.company}
              <ArrowUpRight className="size-[0.6em] shrink-0 text-primary" aria-hidden="true" />
              <span className="sr-only">({t("case study")})</span>
            </Link>
          ) : (
            block.company
          )}
        </span>
        <span className="mt-2 block text-base text-foreground/80">{block.title}</span>
        {block.headline && (
          <span className="mt-4 flex items-start gap-2 text-base font-medium text-foreground">
            {block.headlineProof ? (
              <Check
                className="mt-1 size-4 shrink-0 text-primary"
                strokeWidth={3}
                aria-hidden="true"
              />
            ) : (
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-primary" />
            )}
            <span>{block.headline}</span>
          </span>
        )}
      </div>

      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border px-5 pb-6 pt-5 sm:px-6">
            <ul className="space-y-3">
              {block.bullets.map((b) => (
                <li
                  key={b}
                  className="flex gap-3 text-[0.9375rem] leading-relaxed text-foreground/85"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-2.5 size-1.5 shrink-0 rotate-45",
                      block.genesis ? "bg-muted-foreground" : "bg-primary",
                    )}
                  />
                  {b}
                </li>
              ))}
            </ul>

            {block.images && (
              <div className={cn("mt-6 grid gap-4", block.images.length > 1 && "sm:grid-cols-2")}>
                {block.images.map((img) => (
                  <figure key={img.caption}>
                    <Picture
                      image={img.set}
                      alt={img.alt}
                      sizes="(min-width: 768px) 36rem, 90vw"
                      className="aspect-3/2 w-full rounded-sm border border-border object-cover"
                      {...(img.position ? { style: { objectPosition: img.position } } : {})}
                    />
                    <figcaption className="chain-label mt-2 text-muted-foreground">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            {quotes.length > 0 && (
              <div className="mt-8">
                <p className="chain-label text-primary">{t("SIGNED BY")}</p>
                <PullQuotes quotes={quotes} idPrefix={`block-${block.id}`} className="mt-4" />
              </div>
            )}

            {block.sources && <SourceLinks sources={block.sources} className="mt-6" />}

            {block.tags.length > 0 && (
              <ul aria-label={t("Tags")} className="mt-6 flex flex-wrap gap-2">
                {block.tags.map((t) => (
                  <li
                    key={t}
                    className="chain-label rounded-full border border-input px-3 py-1 text-foreground/80"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ExperienceTimeline() {
  const { t } = useManc();
  const { c, t: tl } = useLang();
  const { EXPERIENCE, EXPERIENCE_HEADING, FREELANCE, HOME_SECTIONS } = c;
  const [openId, setOpenId] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  // The chain line draws itself as the timeline scrolls past the middle of the screen.
  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - rect.top) / rect.height;
      fill.style.transform = `scaleY(${Math.min(1, Math.max(0, progress))})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(list);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  // A link to "#block-002" opens that block, then brings it back into view once
  // the previously open block has finished collapsing above it.
  useEffect(() => {
    let timer = 0;
    const apply = () => {
      const id = /^#block-(\d{3})$/.exec(window.location.hash)?.[1];
      if (!id || !BLOCK_IDS.some((b) => b.id === id)) return;
      setOpenId(id);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        document
          .getElementById(`block-${id}`)
          ?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }, 550);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <p className="chain-label text-primary">{HOME_SECTIONS.history}</p>
          <h2
            id="experience-title"
            className="headline mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] text-foreground"
          >
            {t(EXPERIENCE_HEADING)}
          </h2>
        </Reveal>

        <ol ref={listRef} className="relative mt-12 md:mt-20">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-2 top-0 w-px bg-border md:left-1/2"
          />
          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute bottom-0 left-2 top-0 w-px origin-top bg-primary shadow-[0_0_10px_var(--color-primary)] will-change-transform md:left-1/2"
          />

          {EXPERIENCE.map((block, i) => {
            const open = openId === block.id;
            const right = i % 2 === 1;
            return (
              <li
                key={block.id}
                id={`block-${block.id}`}
                className={cn(
                  "relative scroll-mt-24 pb-6 pl-9 md:grid md:grid-cols-2 md:gap-x-20 md:pb-10 md:pl-0",
                  i > 0 && "md:-mt-16",
                )}
              >
                {/* Node on the chain, with a short link to the card. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-2 top-7 z-10 size-3 -translate-x-1/2 rotate-45 border transition-[background-color,border-color,box-shadow] duration-300 md:left-1/2",
                    open
                      ? "border-primary bg-primary shadow-[0_0_16px_2px_var(--color-primary)]"
                      : "border-muted-foreground bg-background",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-2 top-[2.125rem] h-px w-7 transition-colors duration-300 md:w-10",
                    right ? "md:left-1/2" : "md:left-auto md:right-1/2",
                    open ? "bg-primary" : "bg-border",
                  )}
                />
                <Reveal className={right ? "md:col-start-2" : "md:col-start-1"}>
                  <BlockCard
                    block={block}
                    open={open}
                    onToggle={() => setOpenId(open ? null : block.id)}
                  />
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal>
          <div className="mt-10 ml-9 rounded-md border border-dashed border-input bg-card/30 p-5 sm:p-6 md:mx-auto md:mt-14 md:max-w-3xl">
            <p className="chain-label text-primary">{FREELANCE.label}</p>
            <h3 className="mt-2 text-lg font-semibold text-foreground">{FREELANCE.heading}</h3>
            <ul className="mt-4 divide-y divide-border border-t border-border">
              {FREELANCE.clients.map((c) => (
                <li
                  key={c.name}
                  className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[6rem_minmax(0,1fr)]"
                >
                  <span className="chain-label pt-1 text-muted-foreground">{c.years}</span>
                  <span className="min-w-0 text-foreground">
                    <span className="font-semibold">{c.name}</span>
                    <span className="text-muted-foreground"> · {c.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <p className="mt-8 pl-9 md:pl-0 md:text-center">
          <a
            href="#contact"
            className="chain-label inline-flex min-h-11 items-center normal-case text-muted-foreground transition-colors hover:text-primary"
          >
            {tl("Chain continues… → robspitz.com/contact")}
          </a>
        </p>
      </div>
    </section>
  );
}

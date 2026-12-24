import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { prefersReducedMotion } from "@/hooks/use-motion";
import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { TESTIMONIAL_INTERVAL_MS, TESTIMONIALS } from "@/lib/site";
import { shuffleTestimonials } from "@/lib/testimonials";
import { rememberView } from "@/lib/view";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const CONTROL =
  "inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary hover:text-primary";

const SKIM_PICKS = TESTIMONIALS.filter((t) => t.skim);

/** On Spanish pages: the quotes are left as their authors wrote them. */
function OriginalLanguageNote({ className }: { className?: string }) {
  const { lang, t } = useLang();
  if (lang === "en") return null;
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      {t("Recommendations are shown in their original English.")}
    </p>
  );
}

/** The short view: the few strongest recommendations side by side, nothing moving. */
export function TestimonialsSkim() {
  const { t: manc } = useManc();
  const { c, paths, t: tl } = useLang();
  // Server order first, then a fresh order for this visit once the page is live.
  const [picks, setPicks] = useState(SKIM_PICKS);
  useEffect(() => setPicks(shuffleTestimonials(SKIM_PICKS)), []);
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <p className="chain-label text-primary">{tl("SIGNED BY")}</p>
        <h2
          id="testimonials-title"
          className="headline mt-3 text-[clamp(1.75rem,4vw,2.75rem)] text-foreground"
        >
          {manc("What people say")}
        </h2>
        <OriginalLanguageNote className="mt-2" />
        {/* Every card the same height; while one is opened to read, the rest keep their own. */}
        <ul
          className={cn(
            "mt-6 grid gap-4 md:grid-cols-2",
            expanded ? "items-start" : "auto-rows-fr",
          )}
        >
          {picks.map((t, i) => {
            const isLong = t.quote.length > 280;
            const isExpanded = expanded === t.name;
            const quoteId = `skim-recommendation-${i}`;
            return (
              <li
                key={t.name}
                className="flex flex-col rounded-md border border-border bg-card/70 p-5 sm:p-6"
              >
                <blockquote
                  id={quoteId}
                  className={cn(
                    "leading-relaxed whitespace-pre-line text-foreground",
                    isLong && !isExpanded && "line-clamp-4",
                  )}
                >
                  “{t.quote}”
                </blockquote>
                {isLong && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={quoteId}
                    onClick={() => setExpanded(isExpanded ? null : t.name)}
                    className="chain-label inline-flex min-h-11 items-center self-start text-primary transition-colors hover:text-foreground"
                  >
                    {isExpanded ? tl("Show less ↑") : tl("Read full recommendation ↓")}
                  </button>
                )}
                <footer className="mt-auto border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{tl(t.title)}</p>
                  <p className="chain-label mt-2 text-primary">{tl(t.relation)}</p>
                </footer>
              </li>
            );
          })}
        </ul>
        <Link
          to={paths.home}
          search={{ view: "explore" }}
          hash="testimonials"
          onClick={() => rememberView("explore")}
          className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        >
          {manc(c.SITE_VIEWS.summary.allQuotes)} ({TESTIMONIALS.filter((t) => !t.personal).length})
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  // Server order first; each visit then gets its own order, with the family quote kept last.
  const [items, setItems] = useState(TESTIMONIALS);
  const { t: tl } = useLang();

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setItems(shuffleTestimonials(TESTIMONIALS));
    setPlaying(!prefersReducedMotion());
  }, []);

  const cardStep = () => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 0;
    return first.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
  };

  // Where the track is heading, so quick repeat presses add up instead of restarting mid-scroll.
  const goal = useRef<number | null>(null);
  const goalTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const move = useCallback((dir: 1 | -1) => {
    const el = track.current;
    const step = cardStep();
    if (!el || !step) return;
    const max = el.scrollWidth - el.clientWidth;
    const from = goal.current ?? el.scrollLeft;
    let left = Math.min(max, Math.max(0, from + dir * step));
    if (dir === 1 && from >= max - 4) left = 0;
    if (dir === -1 && from <= 4) left = max;
    goal.current = left;
    clearTimeout(goalTimer.current);
    goalTimer.current = setTimeout(() => {
      goal.current = null;
    }, 900);
    el.scrollTo({ left, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);

  // Only advance while the cards are on screen.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      {
        threshold: 0.4,
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || held || !inView) return;
    const id = setInterval(() => move(1), TESTIMONIAL_INTERVAL_MS);
    return () => clearInterval(id);
  }, [playing, held, inView, move]);

  // How many positions the track can rest at: fewer than the cards where several fit side by side.
  const [stops, setStops] = useState(TESTIMONIALS.length);
  useEffect(() => {
    const measure = () => {
      const el = track.current;
      const step = cardStep();
      if (el && step) setStops(Math.round((el.scrollWidth - el.clientWidth) / step) + 1);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const onScroll = () => {
    const el = track.current;
    const step = cardStep();
    if (el && step) setIndex(Math.min(stops - 1, Math.round(el.scrollLeft / step)));
  };

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    setPlaying(false);
    el.scrollTo({ left: i * cardStep(), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionHeader id="testimonials-title" label="SIGNED BY" heading="What people say" />
            <OriginalLanguageNote className="mt-3" />
          </div>
          <div className="flex items-center gap-2">
            <p className="chain-label mr-2 text-muted-foreground" aria-hidden="true">
              {String(index + 1).padStart(2, "0")} / {String(stops).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? tl("Pause testimonials") : tl("Play testimonials")}
              className={CONTROL}
            >
              {playing ? (
                <Pause className="size-4" aria-hidden="true" />
              ) : (
                <Play className="size-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={tl("Previous testimonial")}
              className={CONTROL}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={tl("Next testimonial")}
              className={CONTROL}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Reveal className="mt-12">
          <ul
            ref={track}
            data-testid="testimonial-track"
            tabIndex={0}
            aria-label={tl("Testimonials, scroll sideways for more")}
            onScroll={onScroll}
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            onTouchStart={() => setPlaying(false)}
            className="scrollbar-none -mx-5 flex items-start snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8"
          >
            {items.map((t, i) => {
              const isLong = t.quote.length > 280;
              const isExpanded = expanded === t.name;
              const quoteId = `recommendation-${i}`;
              return (
                <li
                  key={t.name}
                  className={cn(
                    "flex h-[30rem] shrink-0 basis-[86%] snap-start flex-col rounded-md border border-border bg-card/70 p-7 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-(--shadow-glow) sm:basis-[calc(50%-0.75rem)] md:p-8 lg:basis-[calc(33.333%-1rem)]",
                    isExpanded && "h-auto min-h-[30rem]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-7xl leading-[0.7] text-primary"
                  >
                    “
                  </span>
                  <blockquote
                    id={quoteId}
                    className={cn(
                      "mt-2 text-lg leading-relaxed whitespace-pre-line text-foreground",
                      isLong && !isExpanded && "line-clamp-6",
                    )}
                  >
                    {t.quote}
                  </blockquote>
                  {isLong && (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={quoteId}
                      onClick={() => {
                        setPlaying(false);
                        setExpanded(isExpanded ? null : t.name);
                      }}
                      className="chain-label mt-3 inline-flex min-h-11 self-start items-center text-primary transition-colors hover:text-foreground"
                    >
                      {isExpanded ? tl("Show less ↑") : tl("Read full recommendation ↓")}
                    </button>
                  )}
                  <footer className="mt-auto border-t border-border pt-5">
                    <p className="headline text-xl text-foreground">{t.name}</p>
                    <p className="mt-1.5 text-sm text-muted-foreground">{tl(t.title)}</p>
                    <p className="chain-label mt-3 text-primary">{tl(t.relation)}</p>
                  </footer>
                </li>
              );
            })}
          </ul>
          <div className="-mx-5 mt-4 flex justify-center sm:mx-0" role="group" aria-label={tl("Choose a testimonial")}>
            {Array.from({ length: stops }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={tl("Show testimonial {i} of {n}")
                  .replace("{i}", String(i + 1))
                  .replace("{n}", String(stops))}
                aria-current={i === index ? "true" : undefined}
                className="group inline-flex h-11 w-11 min-w-0 items-center justify-center"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none",
                    i === index ? "w-6 bg-primary" : "w-1.5 bg-foreground/40 group-hover:bg-primary",
                  )}
                />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

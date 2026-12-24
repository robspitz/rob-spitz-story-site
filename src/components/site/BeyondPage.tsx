import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Instagram, Music, Plus, Trophy } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { BEYOND, type Story } from "@/lib/beyond";
import type { ImageSet } from "@/lib/images";
import { cn } from "@/lib/utils";

import { ManchesterTest } from "./ManchesterTest";
import { GoldenballsClip, NftCollection, PolaroidStack } from "./OffChainSection";
import { OperatingManual } from "./OperatingManual";
import { PhotoGallery } from "./PhotoGallery";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";
import { MancToggle, WeatherToggle } from "./SiteModes";
import { WorkerBee } from "./WorkerBee";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const h2 = "headline mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] text-foreground";

/**
 * One chapter of the page: a heading row with a one-line teaser that opens to the full story.
 * The story stays in the page while closed, so it is in the served HTML and findable by links.
 */
function Chapter({
  id,
  index,
  label,
  heading,
  teaser,
  thumb,
  quiet = false,
  open,
  onToggle,
  children,
}: {
  id: string;
  index: number;
  label: string;
  heading: string;
  teaser: string;
  thumb?: ImageSet;
  /** The family chapter: no accent colour on its label. */
  quiet?: boolean;
  open: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  const BEYOND = useLang().c.BEYOND;
  const C = BEYOND.chapters;
  return (
    <section
      id={id}
      data-chapter={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-16 border-b border-border", open && "bg-card/30")}
    >
      <div className={wrap}>
        <div className="relative flex items-center gap-4 py-7 sm:gap-6 md:py-9">
          <span className="chain-label hidden w-8 shrink-0 text-muted-foreground sm:block">
            0{index}
          </span>
          <div className="min-w-0 flex-1">
            <p className={cn("chain-label", quiet ? "text-muted-foreground" : "text-primary")}>
              {label}
            </p>
            <h2
              id={`${id}-title`}
              className="headline mt-2 text-[clamp(1.5rem,3.4vw,2.5rem)] text-foreground"
            >
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`${id}-panel`}
                onClick={() => onToggle(id)}
                className="text-left after:absolute after:inset-0 hover:text-primary"
              >
                {heading}
              </button>
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">{teaser}</p>
          </div>
          {thumb && (
            <div className="w-14 shrink-0 -rotate-2 bg-foreground p-0.5 shadow-xl sm:w-20 sm:p-1 md:w-24">
              <Picture image={thumb} alt="" sizes="6rem" className="aspect-square w-full object-cover" />
            </div>
          )}
          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-input text-primary"
          >
            <Plus
              className={cn(
                "size-5 transition-transform duration-300 motion-reduce:transition-none",
                open && "rotate-45",
              )}
            />
          </span>
        </div>
        <div id={`${id}-panel`} hidden={!open} className="pt-4 pb-14 md:pb-20">
          {children}
          <button
            type="button"
            onClick={() => {
              onToggle(id);
              document.getElementById(id)?.scrollIntoView({ block: "start" });
            }}
            className="chain-label mt-14 inline-flex min-h-11 items-center gap-2 rounded-md border border-input px-4 normal-case text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {C.close} ↑
          </button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const H = BEYOND.hero;
  return (
    <section aria-labelledby="beyond-title" className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="weather-sun absolute -top-40 -right-40 size-[38rem] rounded-full bg-primary/25 blur-3xl"
      />
      <div
        className={cn(
          wrap,
          "relative grid items-center gap-12 pt-28 pb-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16",
        )}
      >
        <div>
          <p className="chain-label flex flex-wrap items-center gap-x-4 gap-y-1 text-primary">
            <span>{H.label}</span>
            <span className="text-muted-foreground">{H.issue}</span>
          </p>
          <h1
            id="beyond-title"
            className="headline mt-6 text-[clamp(2.6rem,7.4vw,6.75rem)] text-foreground"
          >
            {H.lines.map((line, i) => (
              <span key={line} className={cn("block sm:whitespace-nowrap", i === H.lines.length - 1 && "text-primary")}>
                {t(line)}
              </span>
            ))}
          </h1>
          <p className="mt-6 flex max-w-xl gap-3 font-mono text-sm leading-relaxed text-muted-foreground sm:text-base">
            <span aria-hidden="true" className="text-primary">
              *
            </span>
            {t(H.aside)}
          </p>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-foreground/90 sm:text-2xl">
            {t(H.copy)}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <WeatherToggle />
            <MancToggle />
          </div>
          <a
            href="#chapters"
            className="chain-label mt-10 inline-flex min-h-11 items-center gap-2 normal-case text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowDown className="size-4" aria-hidden="true" />
            {t(H.scroll)}
          </a>
        </div>
        <figure className="relative mx-auto w-full max-w-xs rotate-2 bg-foreground p-3 text-background shadow-2xl lg:max-w-sm">
          <Picture
            image={H.portrait.image}
            alt={H.portrait.alt}
            sizes="(min-width: 1024px) 24rem, 20rem"
            priority
            className="aspect-4/5 w-full object-cover"
          />
          <figcaption className="px-1 pt-3 pb-1 font-mono text-xs">{t(H.portrait.caption)}</figcaption>
          <WorkerBee className="absolute -top-6 -left-6 size-12 -rotate-12 text-primary" />
        </figure>
      </div>
    </section>
  );
}

function Manchester() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const M = BEYOND.manchester;
  return (
    <>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <Reveal>
            <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
              {M.paragraphs.map((p, i) => (
                <p key={p} className={cn(i === 0 && "text-xl text-foreground sm:text-2xl")}>
                  {t(p)}
                </p>
              ))}
            </div>
            <aside aria-labelledby="manchester-rules" className="mt-10 rounded-md border border-input bg-card p-6">
              <p id="manchester-rules" className="chain-label text-primary">
                {M.rules.label}
              </p>
              <ol className="mt-4">
                {M.rules.items.map((item, i) => (
                  <li
                    key={item}
                    className="flex gap-4 border-b border-border py-3 last:border-b-0 last:pb-0"
                  >
                    <span className="chain-label w-5 shrink-0 pt-1 text-muted-foreground">
                      {i + 1}
                    </span>
                    <span className="text-lg text-foreground">{item}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </Reveal>
          <Reveal delay={100}>
            <PhotoGallery
              photos={M.photos}
              className="grid grid-cols-2 gap-4 sm:gap-6 [&>li:nth-child(even)]:translate-y-8 [&>li:nth-child(odd)]:-rotate-1 [&>li:nth-child(even)]:rotate-1"
            />
          </Reveal>
        </div>
        {/* One Love: said plainly, never reworded by Manc mode. */}
        <Reveal className="mt-20 grid items-center gap-8 border-t border-border pt-12 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-12">
          <PhotoGallery plain photos={[M.oneLove.photo]} className="max-w-56" sizes="14rem" />
          <div>
            <p className="chain-label text-muted-foreground">{M.oneLove.label}</p>
            <div className="mt-4 max-w-2xl space-y-4 text-xl leading-relaxed text-foreground/90">
              {M.oneLove.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </Reveal>
    </>
  );
}

function HowIOperate() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const M = BEYOND.manual;
  return (
      <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted-foreground">{t(M.intro)}</p>
          <figure className="mt-10 hidden max-w-60 -rotate-2 bg-foreground p-2 text-background shadow-xl lg:block">
            <Picture
              image={M.portrait.image}
              alt={M.portrait.alt}
              sizes="15rem"
              className="aspect-4/5 w-full object-cover"
            />
            <figcaption className="px-1 pt-2.5 pb-1 font-mono text-[0.7rem]">
              {t(M.portrait.caption)}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal delay={100}>
          <OperatingManual />
        </Reveal>
      </div>
  );
}

/** The family story. No jokes, no Manc mode: the words stay exactly as written. */
function Family() {
  const BEYOND = useLang().c.BEYOND;
  const F = BEYOND.family;
  return (
    <>
        {F.chapters.map((chapter, i) => (
          <div
            key={chapter.id}
            className={cn(
              "grid gap-10 lg:grid-cols-2 lg:gap-16",
              i > 0 && "mt-16 border-t border-border pt-10",
            )}
          >
            <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
              <p className="chain-label text-muted-foreground">{chapter.place}</p>
              <div className="mt-5 max-w-xl space-y-6 text-lg leading-[1.75] text-foreground/90">
                {chapter.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {chapter.id === "vienna" && (
                <a
                  href={F.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 border-b border-input text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {F.source.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
            </Reveal>
            <Reveal delay={100}>
              <PhotoGallery
                plain
                photos={chapter.photos}
                className="grid grid-cols-2 items-start gap-4 sm:gap-6"
              />
            </Reveal>
          </div>
        ))}
        <Reveal className="mt-20 border-t border-border pt-10">
          <p className="chain-label text-muted-foreground">{F.archive.label}</p>
          <PhotoGallery
            plain
            photos={F.archive.photos}
            className="mt-8 columns-2 gap-4 sm:gap-6 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid sm:[&>li]:mb-6"
          />
        </Reveal>
        <Reveal className="mt-16 max-w-2xl border-l border-input pl-6">
          <p className="chain-label text-muted-foreground">{F.kept.label}</p>
          <ul className="mt-4 space-y-3 text-lg text-foreground/90">
            {F.kept.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
    </>
  );
}

function Obsessions() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const O = BEYOND.obsessions;
  return (
    <>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal>
            <dl className="border-t border-input">
              {O.notes.map((note) => (
                <div key={note.title} className={cn("border-b border-input py-5", "href" in note && "rounded-md border border-primary/40 bg-card px-5 my-5")}>
                  <dt className="chain-label text-primary">{note.title}</dt>
                  <dd className="mt-2 text-lg leading-relaxed text-foreground/90">
                    {"href" in note && typeof note.href === "string" ? (
                      <>
                        <p>{t(note.text)}</p>
                        <a
                          href={note.href}
                          aria-label={note.buttonLabel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline mt-4 w-full gap-3 border-primary/60 sm:w-auto motion-reduce:transform-none"
                        >
                          {/* PlayStation mark from Simple Icons (CC0). */}
                          <svg viewBox="0 0 24 24" fill="currentColor" className="size-7 shrink-0" aria-hidden="true">
                            <path d="M8.984 2.596v17.547l3.915 1.261V6.688c0-.69.304-1.151.794-.991.636.18.76.814.76 1.505v5.875c2.441 1.193 4.362-.002 4.362-3.152 0-3.237-1.126-4.675-4.438-5.827-1.307-.448-3.728-1.186-5.39-1.502zm4.656 16.241l6.296-2.275c.715-.258.826-.625.246-.818-.586-.192-1.637-.139-2.357.123l-4.205 1.5V14.98l.24-.085s1.201-.42 2.913-.615c1.696-.18 3.785.03 5.437.661 1.848.601 2.04 1.472 1.576 2.072-.465.6-1.622 1.036-1.622 1.036l-8.544 3.107V18.86zM1.807 18.6c-1.9-.545-2.214-1.668-1.352-2.32.801-.586 2.16-1.052 2.16-1.052l5.615-2.013v2.313L4.205 17c-.705.271-.825.632-.239.826.586.195 1.637.15 2.343-.12L8.247 17v2.074c-.12.03-.256.044-.39.073-1.939.331-3.996.196-6.038-.479z" />
                          </svg>
                          <span>{note.username}</span>
                          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                          <span className="sr-only">{t("(opens in a new tab)")}</span>
                        </a>
                      </>
                    ) : t(note.text)}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={O.music.href}
                aria-label={O.music.label}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full gap-3 border-primary/60 sm:w-auto motion-reduce:transform-none"
              >
                <Music className="size-7 shrink-0" aria-hidden="true" />
                Apple Music
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">{t("(opens in a new tab)")}</span>
              </a>
              <a
                href={O.instagram.href}
                aria-label={O.instagram.label}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full gap-3 border-primary/60 sm:w-auto motion-reduce:transform-none"
              >
                <Instagram className="size-7 shrink-0" aria-hidden="true" />
                rspitzy
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">{t("(opens in a new tab)")}</span>
              </a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <PhotoGallery
              photos={O.photos}
              className="columns-2 gap-4 sm:gap-6 xl:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid sm:[&>li]:mb-6"
            />
          </Reveal>
        </div>

        <div id="off-chain" className="mt-20 scroll-mt-20 border-t border-border pt-12">
          <Reveal>
            <p className="chain-label text-primary">{O.looseLabel}</p>
            <h3 className="mt-3 text-2xl font-semibold">{t(O.looseHeading)}</h3>
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <PolaroidStack />
          </Reveal>
        </div>
        <Reveal className="mt-20 border-t border-border pt-12">
          <NftCollection />
        </Reveal>
    </>
  );
}

function Achievement() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const A = BEYOND.unexpected.achievement;
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-md border border-primary bg-card shadow-(--shadow-glow)">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="piers-story"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-5 p-5 text-left sm:p-6"
      >
        <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-primary text-primary">
          <Trophy className="size-6" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="chain-label block text-primary">{A.badge}</span>
          <span className="mt-1.5 block font-display text-2xl font-semibold tracking-tight">
            {A.title}
          </span>
          <span className="mt-1.5 block text-muted-foreground">{t(A.line)}</span>
          <span className="chain-label mt-3 block normal-case text-primary">
            {t(open ? A.hide : A.reveal)} {open ? "−" : "+"}
          </span>
        </span>
      </button>
      {/* Kept in the page when closed, so the story is in the served HTML. */}
      <div id="piers-story" hidden={!open} className="border-t border-border p-5 sm:p-6">
        <div className="space-y-4 text-lg leading-relaxed text-foreground/90">
          {A.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <figure className="mt-6 max-w-md">
          <Picture
            image={A.photo.image}
            alt={A.photo.alt}
            sizes="(min-width: 640px) 28rem, 90vw"
            className="h-auto w-full rounded-sm border border-input"
          />
          <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
            {A.photo.caption}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

function StoryCard({ story }: { story: Story }) {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  return (
    <details className="group rounded-md border border-input bg-card open:border-foreground/40">
      <summary className="flex cursor-pointer list-none flex-col gap-2 p-5 transition-colors hover:text-primary sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="chain-label flex items-center justify-between text-primary">
          {story.kicker}
          <span aria-hidden="true" className="text-base group-open:hidden">
            +
          </span>
          <span aria-hidden="true" className="hidden text-base group-open:inline">
            −
          </span>
        </span>
        <span className="font-display text-2xl font-semibold tracking-tight">{story.title}</span>
        <span className="text-muted-foreground">{t(story.teaser)}</span>
      </summary>
      <div className="border-t border-border p-5 sm:p-6">
        <div className="space-y-4 text-lg leading-relaxed text-foreground/90">
          {story.body.map((p) => (
            <p key={p}>{t(p)}</p>
          ))}
        </div>
        {story.photo && (
          <PhotoGallery photos={[story.photo]} className="mt-6 max-w-72" sizes="18rem" />
        )}
        {story.photo?.credit && (
          <p className="mt-3 max-w-72 text-xs leading-relaxed text-muted-foreground">
            Photo:{" "}
            <a
              href={story.photo.credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary"
            >
              {story.photo.credit.text}
              <span className="sr-only"> {t("(opens in a new tab)")}</span>
            </a>
          </p>
        )}
        {story.link && (
          <a
            href={story.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="chain-label mt-6 inline-flex min-h-11 items-center gap-2 normal-case text-primary hover:underline"
          >
            {story.link.label}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </details>
  );
}

/** A mock "as featured in" bar: outlets that picked up one of my posts, each linking to the article. */
function SeenIn() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useLang();
  const S = BEYOND.unexpected.seenIn;
  return (
    <section aria-labelledby="seen-in-title">
      <p className="chain-label text-primary">{S.label}</p>
      <h3 id="seen-in-title" className="headline mt-3 text-2xl text-foreground sm:text-3xl">
        {S.heading}
      </h3>
      <ul className="mt-8 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {S.items.map((item) => (
          <li key={item.href} className="bg-background">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col p-5 transition-colors hover:bg-card"
            >
              <span className="flex h-12 items-center">
                <img
                  src={item.logo.url}
                  alt={item.outlet}
                  width={item.logo.width}
                  height={item.logo.height}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "h-auto max-h-10 w-auto max-w-36 opacity-75 transition-opacity group-hover:opacity-100",
                    "gray" in item.logo && "grayscale",
                  )}
                />
              </span>
              <span className="chain-label mt-2 text-muted-foreground">{item.date}</span>
              <span className="mt-3 text-sm leading-relaxed text-foreground/85">{item.caption}</span>
              <span className="chain-label mt-auto flex items-center gap-1 pt-4 text-primary">
                {t("Read the article")}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
                <span className="sr-only">{t("(opens in a new tab)")}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">{S.note}</p>
    </section>
  );
}

function Unexpected() {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const U = BEYOND.unexpected;
  return (
    <>
        <Reveal className="grid items-start gap-5 lg:grid-cols-2">
          <Achievement />
          {U.stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </Reveal>
        <Reveal className="mt-16 border-t border-border pt-12">
          <SeenIn />
        </Reveal>
        <Reveal className="mt-16 border-t border-border pt-12">
          <GoldenballsClip label={U.clipLabel} />
        </Reveal>
    </>
  );
}

function Closing() {
  const BEYOND = useLang().c.BEYOND;
  const { paths } = useLang();
  const { t } = useManc();
  const C = BEYOND.closing;
  return (
    <section aria-labelledby="closing-title" className="relative overflow-hidden">
      <div className={cn(wrap, "grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16")}>
        <Reveal>
          <p className="chain-label text-primary">{C.label}</p>
          <h2 id="closing-title" className={h2}>
            {t(C.heading)}
          </h2>
          <div className="mt-8 max-w-2xl space-y-6 text-xl leading-relaxed text-foreground/90">
            {C.paragraphs.map((p) => (
              <p key={p}>{t(p)}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to={paths.home} hash="contact" className="btn-primary">
              {t(C.primary)}
            </Link>
            <Link to={paths.home} className="btn-outline">
              {t(C.secondary)}
            </Link>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <PhotoGallery
            photos={[C.photo]}
            className="mx-auto max-w-xs -rotate-2 lg:max-w-sm"
            sizes="(min-width: 1024px) 24rem, 20rem"
          />
        </Reveal>
      </div>
    </section>
  );
}

const CHAPTER_IDS = ["manchester", "the-test", "operating-manual", "family", "obsessions", "unexpected"];

/**
 * Beyond the CV: a short magazine contents page. Each chapter opens in place, and a link to
 * anything inside a closed chapter opens that chapter first.
 */
export function BeyondPage({ openTest = false }: { openTest?: boolean }) {
  const BEYOND = useLang().c.BEYOND;
  const { t } = useManc();
  const C = BEYOND.chapters;
  const [open, setOpen] = useState<string[]>(openTest ? ["the-test"] : []);
  const target = useRef<string | null>(null);

  const toggle = (id: string) =>
    setOpen((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  useEffect(() => {
    const reveal = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      const el = document.getElementById(hash);
      const chapter = el?.closest<HTMLElement>("[data-chapter]")?.dataset["chapter"];
      if (!el || !chapter) return;
      // The chapter itself is the target only when the link names it; otherwise scroll inside.
      target.current = hash;
      setOpen((ids) => (ids.includes(chapter) ? [...ids] : [...ids, chapter]));
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  // Once the chapter has opened, bring what the link named into view.
  useEffect(() => {
    const el = target.current ? document.getElementById(target.current) : null;
    // Still inside a closed chapter: wait for the render that opens it.
    if (!el || el.getClientRects().length === 0) return;
    el.scrollIntoView({ block: "start" });
    target.current = null;
  }, [open]);

  const allOpen = open.length === CHAPTER_IDS.length;
  const chapter = (id: string) => ({ id, open: open.includes(id), onToggle: toggle });

  return (
    <>
      <Hero />
      <div id="chapters" className="scroll-mt-16 border-b border-border">
        <div className={cn(wrap, "flex items-center justify-between gap-4 py-4")}>
          <p className="chain-label text-muted-foreground">
            {t("{n} chapters · open what you fancy").replace("{n}", String(CHAPTER_IDS.length))}
          </p>
          <button
            type="button"
            onClick={() => setOpen(allOpen ? [] : CHAPTER_IDS)}
            className="chain-label inline-flex min-h-11 items-center normal-case text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            {allOpen ? C.closeAll : C.openAll}
          </button>
        </div>
      </div>
      <Chapter
        {...chapter("manchester")}
        index={1}
        label={BEYOND.manchester.label}
        heading={t(BEYOND.manchester.heading)}
        teaser={C.teasers.manchester}
        thumb={C.thumbs.manchester}
      >
        <Manchester />
      </Chapter>
      <Chapter
        {...chapter("the-test")}
        index={2}
        label={BEYOND.test.label}
        heading={t(BEYOND.test.sub)}
        teaser={C.teasers.test}
        thumb={C.thumbs.test}
      >
        <ManchesterTest />
      </Chapter>
      <Chapter
        {...chapter("operating-manual")}
        index={3}
        label={BEYOND.manual.label}
        heading={t(BEYOND.manual.heading)}
        teaser={C.teasers.manual}
        thumb={BEYOND.manual.portrait.image}
      >
        <HowIOperate />
      </Chapter>
      <Chapter
        {...chapter("family")}
        index={4}
        label={BEYOND.family.label}
        heading={BEYOND.family.heading}
        teaser={C.teasers.family}
        thumb={C.thumbs.family}
        quiet
      >
        <Family />
      </Chapter>
      <Chapter
        {...chapter("obsessions")}
        index={5}
        label={BEYOND.obsessions.label}
        heading={t(BEYOND.obsessions.heading)}
        teaser={C.teasers.obsessions}
        thumb={C.thumbs.obsessions}
      >
        <Obsessions />
      </Chapter>
      <Chapter
        {...chapter("unexpected")}
        index={6}
        label={BEYOND.unexpected.label}
        heading={t(BEYOND.unexpected.heading)}
        teaser={C.teasers.unexpected}
        thumb={BEYOND.unexpected.achievement.photo.image}
      >
        <Unexpected />
      </Chapter>
      <Closing />
    </>
  );
}

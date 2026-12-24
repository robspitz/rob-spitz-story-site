import { useEffect, useRef, useState } from "react";
import { ArrowDown, Check, Download, FileText, MessageSquare, Pause, Play } from "lucide-react";

import { prefersReducedMotion, useCanPlayVideo } from "@/hooks/use-motion";
import { useLang } from "@/hooks/use-lang";
import { formatFigure } from "@/lib/i18n/figures";
import { useManc } from "@/hooks/use-site-modes";
import { IMAGES } from "@/lib/images";
import { ASK_YOUR_AI, HERO_REEL } from "@/lib/site";
import type { SiteView } from "@/lib/view";
import { cn } from "@/lib/utils";

import { EvidenceLink } from "./EvidenceLink";
import { HeroChainPanel } from "./HeroChainPanel";
import { LangSwitch } from "./LangSwitch";
import { Picture } from "./Picture";
import { WeatherSwitch } from "./SiteModes";
import { TypeLine } from "./TypeLine";

const QUIET_LINK =
  "inline-flex min-h-11 items-center gap-2 text-sm text-foreground/85 underline decoration-primary underline-offset-4 transition-colors hover:text-primary";

export function Hero({ view }: { view: SiteView }) {
  const media = useRef<HTMLDivElement>(null);
  const { t } = useManc();
  const { c, cv, lang, portfolio, t: tl } = useLang();
  const { HOME_SECTIONS, SITE_VIEWS } = c;
  // The one evidenced figure shown beside the headline in the short view.
  const HERO_PROOF = c.STATS.find((s) => s.hero && s.proof);

  // Gentle parallax: the photo drifts slower than the page.
  useEffect(() => {
    const el = media.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      el.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(1.06)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Event reel over the photo: only on fast connections without reduced motion.
  const canPlay = useCanPlayVideo();
  const video = useRef<HTMLVideoElement>(null);
  const [reel, setReel] = useState<string | null>(null);
  const [showing, setShowing] = useState(false);
  const [paused, setPaused] = useState(false);

  // The reel is asked for only once the photo has painted, so the first screen never waits on it.
  useEffect(() => {
    const sources = HERO_REEL;
    if (!canPlay || !sources) return;
    const img = media.current?.querySelector("img");
    let raf = 0;
    const start = () => {
      // Two frames on: the photo is on screen before the video request goes out.
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          const portrait = window.matchMedia("(orientation: portrait)").matches;
          // Phones get the lighter upright cut; it sits behind a dark overlay at phone size.
          const phone = portrait && window.innerWidth < 640;
          setReel(phone ? sources.portraitPhone : portrait ? sources.portrait : sources.landscape);
        });
      });
    };
    if (!img || img.complete) start();
    else img.addEventListener("load", start, { once: true });
    return () => {
      img?.removeEventListener("load", start);
      cancelAnimationFrame(raf);
    };
  }, [canPlay]);

  // The reel stops while the hero is off screen and stays stopped once paused by hand.
  useEffect(() => {
    const el = video.current;
    if (!el || !reel) return;
    const io = new IntersectionObserver((entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      if (visible && !paused) void el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reel, paused]);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden"
    >
      <div ref={media} className="absolute inset-0 -z-20 will-change-transform">
        <Picture
          image={IMAGES.hero}
          alt={tl("Rob Spitz speaking on the Building the Future of DeFi panel at ETHDenver")}
          sizes="100vw"
          priority
          className="size-full object-cover object-[72%_50%] md:object-[50%_60%]"
        />
        {reel && (
          <video
            ref={video}
            src={reel}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setShowing(true)}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-1000",
              showing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </div>
      {/* Dark overlays keep the text readable over the photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/80 to-background/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-linear-to-r from-background/95 via-background/80 to-transparent md:block"
      />
      <div
        aria-hidden="true"
        className="animate-orb absolute -left-40 bottom-0 -z-10 size-[34rem] rounded-full bg-primary/15 blur-3xl"
      />

      <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-10 px-5 pb-28 pt-28 sm:px-8 md:pb-32 md:[@media(max-height:840px)]:pb-20 md:[@media(max-height:840px)]:pt-24">
        <div className="min-w-0">
          <p className="chain-label animate-rise flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-primary" />
            <TypeLine text="HEAD OF MARKETING · BARCELONA" />
          </p>
          <h1
            className="headline animate-rise mt-6 max-w-4xl text-[clamp(2.5rem,6.2vw,5.25rem)] text-foreground"
            style={{ animationDelay: "80ms" }}
          >
            {tl("I take products from zero to launch –")}{" "}
            <span className="block text-primary">{tl("and grow them.")}</span>
          </h1>
          {view === "recruiter" && HERO_PROOF?.proof && (
            <p
              className="animate-rise mt-5 flex flex-wrap items-center gap-x-3 gap-y-0"
              style={{ animationDelay: "120ms" }}
            >
              <span className="headline text-3xl text-primary sm:text-4xl">
                {formatFigure(
                  lang,
                  HERO_PROOF.value,
                  HERO_PROOF.decimals,
                  HERO_PROOF.prefix,
                  HERO_PROOF.suffix,
                )}
              </span>
              <span className="chain-label flex items-center gap-1.5 text-foreground">
                <Check className="size-3.5 shrink-0 text-primary" strokeWidth={3} aria-hidden="true" />
                {HERO_PROOF.label} · {HERO_PROOF.where}
              </span>
              <EvidenceLink proof={HERO_PROOF.proof} subject={HERO_PROOF.label} />
            </p>
          )}
          <p
            className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-foreground/85 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {t(HOME_SECTIONS.heroSub)}
          </p>
          <div
            className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "240ms" }}
          >
            <a href="#proof" className="btn-primary">
              {t("See the results")}
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href="#work" className="btn-outline">
              {t("Read the case studies")}
            </a>
          </div>
          <div
            className="animate-rise mt-3 flex flex-wrap items-center gap-x-6"
            style={{ animationDelay: "300ms" }}
          >
            {cv.url && (
              <a href={cv.url} download={cv.filename} className={QUIET_LINK}>
                <Download className="size-4 text-primary" aria-hidden="true" />
                {t("Download CV")}
              </a>
            )}
            <a href={portfolio.url} download={portfolio.filename} className={QUIET_LINK}>
              <Download className="size-4 text-primary" aria-hidden="true" />
              {t("Download portfolio")}
            </a>
            {view === "recruiter" ? (
              <a href={ASK_YOUR_AI.path} className={QUIET_LINK}>
                <FileText className="size-4 text-primary" aria-hidden="true" />
                {SITE_VIEWS.summary.markdown}
                <span className="sr-only">
                  {tl(", my career as a file for your own AI assistant")}
                </span>
              </a>
            ) : (
              <a href="#ask" className={QUIET_LINK}>
                <MessageSquare className="size-4 text-primary" aria-hidden="true" />
                {t(SITE_VIEWS.summary.askWallet)}
              </a>
            )}
          </div>
        </div>
        <HeroChainPanel />
      </div>

      <div className="absolute inset-x-0 bottom-4 mx-auto flex max-w-7xl items-end justify-between px-5 sm:px-8">
        <div className="flex items-center gap-3">
          <p className="chain-label flex min-h-11 items-center gap-2 text-foreground/80">
            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
            {showing && c.HERO_REEL ? c.HERO_REEL.caption : tl("Speaking at ETHDenver")}
          </p>
          {showing && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? tl("Play background video") : tl("Pause background video")}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-foreground/30 text-foreground/80 transition-colors hover:border-primary hover:text-primary"
            >
              {paused ? (
                <Play className="size-4" aria-hidden="true" />
              ) : (
                <Pause className="size-4" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 sm:hidden">
          <LangSwitch className="border-foreground/30" />
          <WeatherSwitch className="border-foreground/30" />
        </div>
        <a
          href="#proof"
          aria-label={tl("Scroll to results")}
          className="chain-label hidden sm:flex min-h-11 min-w-11 items-center justify-center gap-3 text-foreground/70 transition-colors hover:text-primary md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          <span className="hidden sm:inline">{tl("Scroll")}</span>
          <span
            aria-hidden="true"
            className="relative block h-10 w-px overflow-hidden bg-foreground/25"
          >
            <span className="animate-scroll-dot absolute inset-x-0 top-0 block h-4 bg-primary" />
          </span>
        </a>
      </div>
    </section>
  );
}

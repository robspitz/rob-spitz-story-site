import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useLang } from "@/hooks/use-lang";
import { formatPot, pick, robPicks, settle, type Choice, type Round } from "@/lib/goldenballs";
import type { SiteContent } from "@/lib/i18n/content";
import { cn } from "@/lib/utils";

import { CaptionTracks } from "./CaptionTracks";
import { Picture } from "./Picture";

export const GOLDENBALLS_EVENT = "rob:goldenballs";

type Deal = { pot: number; bluff: string };
type Result = Round & { yours: Choice; robs: Choice; reaction: string };

type Copy = SiteContent["GOLDENBALLS"];

const deal = (copy: Copy): Deal => ({ pot: pick(copy.pots), bluff: pick(copy.bluffs) });

function Ball({ label, choice }: { label: string; choice: Choice | null }) {
  const { t } = useLang();
  return (
    <div className="flex flex-col items-center gap-2">
      <span
        className={cn(
          "chain-label flex size-24 items-center justify-center rounded-full border-2 text-center sm:size-28",
          choice === "split" && "border-primary bg-primary text-primary-foreground",
          choice === "steal" && "border-foreground bg-foreground text-background",
          !choice && "border-input text-muted-foreground",
        )}
      >
        {choice ? t(choice === "split" ? "Split" : "Steal") : "?"}
      </span>
      <span className="chain-label text-muted-foreground">{label}</span>
    </div>
  );
}

function Game() {
  const { c, lang, t } = useLang();
  const { GOLDENBALLS, OFF_CHAIN } = c;
  const [round, setRound] = useState<Deal>(() => deal(GOLDENBALLS));
  const [result, setResult] = useState<Result | null>(null);
  const [tally, setTally] = useState({ rounds: 0, you: 0, rob: 0 });
  const [clip, setClip] = useState(false);

  const choose = (yours: Choice) => {
    const robs = robPicks();
    const settled = settle(round.pot, yours, robs);
    setResult({ ...settled, yours, robs, reaction: pick(GOLDENBALLS.reactions[settled.outcome]) });
    setTally((t) => ({ rounds: t.rounds + 1, you: t.you + settled.you, rob: t.rob + settled.rob }));
  };

  const again = () => {
    setResult(null);
    setRound(deal(GOLDENBALLS));
  };

  return (
    <>
      <p className="mt-4 leading-relaxed text-muted-foreground">{GOLDENBALLS.intro}</p>

      <div className="mt-6 rounded-sm border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="chain-label text-muted-foreground">{t("Jackpot")}</p>
          <p className="headline text-3xl text-primary sm:text-4xl">{formatPot(round.pot, lang)}</p>
        </div>
        <blockquote className="mt-5 border-l-2 border-primary pl-4">
          <p className="text-lg leading-snug text-foreground">“{round.bluff}”</p>
          <footer className="chain-label mt-2 text-muted-foreground">{t("Rob, looking you in the eye")}</footer>
        </blockquote>

        <div className="mt-6 flex items-start justify-center gap-8 sm:gap-14">
          <Ball label={t("You")} choice={result?.yours ?? null} />
          <Ball label="Rob" choice={result?.robs ?? null} />
        </div>

        <div role="status" className="mt-6">
          {result && (
            <div className="animate-rise text-center">
              <p className="headline text-2xl text-foreground">
                {GOLDENBALLS.verdicts[result.outcome]}
              </p>
              <p className="chain-label mt-2 text-primary">
                {t("You")} {formatPot(result.you, lang)} · Rob {formatPot(result.rob, lang)}
              </p>
              <p className="mx-auto mt-4 max-w-md leading-relaxed text-foreground/85">
                “{result.reaction}”
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {result ? (
            <button type="button" onClick={again} className="btn-primary">
              {t("Play again")}
            </button>
          ) : (
            <>
              <button type="button" onClick={() => choose("split")} className="btn-primary">
                {t("Split")}
              </button>
              <button type="button" onClick={() => choose("steal")} className="btn-outline">
                {t("Steal")}
              </button>
            </>
          )}
        </div>
      </div>

      {tally.rounds > 0 && (
        <p className="chain-label mt-4 text-muted-foreground">
          {t(tally.rounds === 1 ? "{n} round" : "{n} rounds").replace("{n}", String(tally.rounds))} ·{" "}
          {t("You")} {formatPot(tally.you, lang)} · Rob {formatPot(tally.rob, lang)}
        </p>
      )}

      {result && (
        <div className="mt-6 border-t border-border pt-5">
          <p className="chain-label text-primary">{GOLDENBALLS.clipLabel}</p>
          <p className="mt-2 text-sm text-muted-foreground">{GOLDENBALLS.clipLine}</p>
          <div className="relative mt-3 aspect-video overflow-hidden rounded-sm border border-border bg-card">
            {clip ? (
              <video
                src={OFF_CHAIN.video.url}
                poster={OFF_CHAIN.video.poster}
                controls
                autoPlay
                playsInline
                className="size-full object-contain"
              >
                <CaptionTracks src={OFF_CHAIN.video.captions} />
              </video>
            ) : (
              <button
                type="button"
                onClick={() => setClip(true)}
                aria-label={t("Play Rob's Goldenballs clip, with sound")}
                className="group absolute inset-0"
              >
                <img
                  src={OFF_CHAIN.video.poster}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover opacity-80"
                />
                <span className="absolute inset-0 m-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:scale-105 motion-reduce:transition-none">
                  <Play className="size-6" aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** Hidden Split or Steal game against Rob, opened with /goldenballs. */
export function Goldenballs() {
  const { c, t } = useLang();
  const GOLDENBALLS = c.GOLDENBALLS;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => {
      if (dialog.current?.open) return;
      setOpen(true);
      dialog.current?.showModal();
    };
    window.addEventListener(GOLDENBALLS_EVENT, show);
    return () => window.removeEventListener(GOLDENBALLS_EVENT, show);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="goldenballs-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="m-auto max-h-[92dvh] w-[min(40rem,calc(100vw-1.5rem))] overflow-y-auto rounded-md border border-primary/50 bg-background p-0 text-foreground shadow-(--shadow-glow) backdrop:bg-background/85 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <p className="chain-label pt-3 text-primary">{GOLDENBALLS.label}</p>
            <button
              type="button"
              aria-label={t("Close Split or Steal")}
              title={t("Close")}
              onClick={() => dialog.current?.close()}
              className="btn-outline size-11 min-h-11 shrink-0 px-0"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <h2 id="goldenballs-title" className="headline mt-4 text-3xl sm:text-4xl">
            {GOLDENBALLS.title}
          </h2>
          <Picture
            image={GOLDENBALLS.still.set}
            alt={GOLDENBALLS.still.alt}
            priority
            sizes="(min-width: 640px) 36rem, 92vw"
            className="mt-5 aspect-2/1 w-full rounded-sm border border-border object-cover"
          />
          <Game />
        </div>
      )}
    </dialog>
  );
}

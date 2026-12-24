import { useLang } from "@/hooks/use-lang";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  BUDGET,
  DAYS,
  MOVES,
  MOVE_ORDER,
  canAfford,
  isOver,
  launchScore,
  newGame,
  playDay,
  takesFor,
  tierFor,
  type DayLog,
  type Meters,
} from "@/lib/launch-day";
import type { SiteContent } from "@/lib/i18n/content";
import { cn } from "@/lib/utils";

export const LAUNCH_DAY_EVENT = "rob:launch-day";

const METER_KEYS = ["crowd", "trust", "reach"] as const;

function gainText(gain: Meters, meters: SiteContent["LAUNCH_DAY"]["meters"]) {
  const parts = METER_KEYS.filter((k) => gain[k] > 0).map(
    (k) => `+${gain[k]} ${meters[k].toLowerCase()}`,
  );
  return parts.join(", ");
}

function DayReport({ entry }: { entry: DayLog }) {
  const { c, t } = useLang();
  const LAUNCH_DAY = c.LAUNCH_DAY;
  const gained = gainText(entry.gain, LAUNCH_DAY.meters);
  return (
    <div className="animate-rise">
      <p className="chain-label text-primary">
        {t("Day {i}").replace("{i}", String(entry.day))} · {LAUNCH_DAY.moves[entry.move].name}
        {gained && ` · ${gained}`}
      </p>
      <p className="mt-2 leading-relaxed text-foreground/85">
        {entry.event ? LAUNCH_DAY.events[entry.event] : LAUNCH_DAY.quietDay}
        {entry.cushioned && ` ${LAUNCH_DAY.cushioned}`}
      </p>
    </div>
  );
}

function Take({ lead, quote }: { lead: string; quote: string }) {
  return (
    <li>
      <p className="chain-label text-muted-foreground">{lead}</p>
      <blockquote className="mt-2 border-l-2 border-primary pl-4 leading-relaxed text-foreground">
        “{quote}”
      </blockquote>
    </li>
  );
}

function Game({ onClose }: { onClose: () => void }) {
  const { c, paths, t } = useLang();
  const LAUNCH_DAY = c.LAUNCH_DAY;
  const [game, setGame] = useState(newGame);
  const last = game.log.at(-1);
  const over = isOver(game);
  const score = launchScore(game.meters);
  const takes = over ? takesFor(game) : [];

  return (
    <>
      <p className="mt-4 leading-relaxed text-muted-foreground">{LAUNCH_DAY.intro}</p>

      <div className="mt-6 rounded-sm border border-border bg-card p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="chain-label text-muted-foreground">
            {over
              ? t("Launch day")
              : t("Day {i} of {n}")
                  .replace("{i}", String(game.day + 1))
                  .replace("{n}", String(DAYS))}
          </p>
          <p className="chain-label text-foreground">
            {t("Budget")} <span className="text-primary">{game.budget}</span> / {BUDGET}
            {game.shield && ` · ${t("contingency held")}`}
          </p>
        </div>

        <dl className="mt-5 grid gap-3">
          {METER_KEYS.map((key) => (
            <div key={key} className="grid grid-cols-[4.5rem_minmax(0,1fr)_2.5rem] items-center gap-3">
              <dt className="chain-label text-muted-foreground">{LAUNCH_DAY.meters[key]}</dt>
              <dd className="contents">
                <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-secondary">
                  <span
                    className="block h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
                    style={{ width: `${game.meters[key]}%` }}
                  />
                </span>
                <span className="text-right font-mono text-sm text-foreground">
                  {game.meters[key]}
                </span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">{LAUNCH_DAY.metersNote}</p>

        {!over && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {MOVE_ORDER.map((id) => {
              const affordable = canAfford(game, id);
              const copy = LAUNCH_DAY.moves[id];
              return (
                <li key={id}>
                  <button
                    type="button"
                    disabled={!affordable}
                    onClick={() => setGame((g) => playDay(g, id))}
                    className={cn(
                      "flex min-h-16 w-full flex-col justify-center gap-1 rounded-sm border border-input px-4 py-3 text-left transition-colors motion-reduce:transition-none",
                      affordable
                        ? "hover:border-primary focus-visible:border-primary"
                        : "cursor-not-allowed opacity-45",
                    )}
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-medium text-foreground">{copy.name}</span>
                      <span className="chain-label shrink-0 text-primary">
                        {MOVES[id].cost === 0
                          ? t("Free")
                          : t("Cost {n}").replace("{n}", String(MOVES[id].cost))}
                      </span>
                    </span>
                    <span className="text-sm text-muted-foreground">{copy.line}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <div role="status" className={cn(
            "mt-5 min-h-20 border-t border-border bg-card py-4",
            // Stays in view under the long list of moves on a phone.
            !over && "sticky bottom-0",
          )}>
          {!over &&
            (last ? (
              <DayReport key={last.day} entry={last} />
            ) : (
              <p className="chain-label text-muted-foreground">{LAUNCH_DAY.firstDay}</p>
            ))}
          {over && (
            <div className="animate-rise text-center">
              <p className="chain-label text-muted-foreground">{t("Launch score")}</p>
              <p className="headline mt-1 text-5xl text-primary">{score}</p>
              <p className="headline mt-2 text-2xl text-foreground">
                {LAUNCH_DAY.tiers[tierFor(score)]}
              </p>
              {last && (
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {t("Day {i}").replace("{i}", String(last.day))}: {last.event ? LAUNCH_DAY.events[last.event] : LAUNCH_DAY.quietDay}
                </p>
              )}
            </div>
          )}
        </div>

      </div>

      {over && (
        <div className="mt-6">
          <h3 className="chain-label text-primary">{LAUNCH_DAY.takeHeading}</h3>
          {takes.length === 0 && (
            <p className="mt-3 leading-relaxed text-foreground/85">{LAUNCH_DAY.clean}</p>
          )}
          <ul className="mt-4 grid gap-5">
            {takes.map((id) => (
              <Take key={id} {...LAUNCH_DAY.takes[id]} />
            ))}
            <Take {...LAUNCH_DAY.closing} />
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setGame(newGame())} className="btn-primary">
              {LAUNCH_DAY.again}
            </button>
            <a href={`${paths.home}?view=explore#process`} onClick={onClose} className="btn-outline">
              {LAUNCH_DAY.methodLink}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

/** Hidden turn-based launch game, opened with /launch-day. */
export function LaunchDay() {
  const { c, t } = useLang();
  const LAUNCH_DAY = c.LAUNCH_DAY;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => {
      if (dialog.current?.open) return;
      setOpen(true);
      dialog.current?.showModal();
    };
    window.addEventListener(LAUNCH_DAY_EVENT, show);
    return () => window.removeEventListener(LAUNCH_DAY_EVENT, show);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="launch-day-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      className="m-auto max-h-[92dvh] w-[min(40rem,calc(100vw-1.5rem))] overflow-y-auto rounded-md border border-primary/50 bg-background p-0 text-foreground shadow-(--shadow-glow) backdrop:bg-background/85 backdrop:backdrop-blur-sm"
    >
      {open && (
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <p className="chain-label pt-3 text-primary">{LAUNCH_DAY.label}</p>
            <button
              type="button"
              aria-label={t("Close Launch Day")}
              title={t("Close")}
              onClick={() => dialog.current?.close()}
              className="btn-outline size-11 min-h-11 shrink-0 px-0"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <h2 id="launch-day-title" className="headline mt-4 text-3xl sm:text-4xl">
            {LAUNCH_DAY.title}
          </h2>
          <Game onClose={() => dialog.current?.close()} />
        </div>
      )}
    </dialog>
  );
}

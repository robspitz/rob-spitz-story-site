import { stripLang } from "@/lib/i18n/lang";
import { useLang } from "@/hooks/use-lang";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, CloudRain, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { prefersReducedMotion } from "@/hooks/use-motion";
import { useManc, useWeather } from "@/hooks/use-site-modes";
import { BEYOND } from "@/lib/beyond";
import { cn } from "@/lib/utils";
import { WEATHER_EVENT, type Weather } from "@/lib/weather";

const pill =
  "chain-label inline-flex min-h-11 items-center gap-2 px-3.5 normal-case transition-colors";

/** Barcelona / Manchester switch. Manchester makes it rain on the page and dims the sun. */
export function WeatherToggle({ className }: { className?: string }) {
  const [weather, setWeather] = useWeather();
  const { t } = useManc();
  const W = BEYOND.weather;
  return (
    <div
      role="group"
      aria-label={t("Weather")}
      className={cn("inline-flex overflow-hidden rounded-md border border-input", className)}
    >
      <button
        type="button"
        aria-pressed={weather === "barcelona"}
        onClick={() => setWeather("barcelona")}
        className={cn(
          pill,
          weather === "barcelona"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-primary",
        )}
      >
        <Sun className="size-4 shrink-0" aria-hidden="true" />
        {t(W.barcelona)}
      </button>
      <button
        type="button"
        aria-pressed={weather === "manchester"}
        title={t(W.note)}
        onClick={() => setWeather("manchester")}
        className={cn(
          pill,
          "border-l border-input",
          weather === "manchester"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-primary",
        )}
      >
        <CloudRain className="size-4 shrink-0" aria-hidden="true" />
        {t(W.manchester)}
      </button>
    </div>
  );
}

/** One-button version of the weather switch for the top bar: tap to swap cities. */
export function WeatherSwitch({ className }: { className?: string }) {
  const [weather, setWeather] = useWeather();
  const { t } = useManc();
  const W = BEYOND.weather;
  const raining = weather === "manchester";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={raining}
      aria-label={t("Manchester weather")}
      title={
        raining
          ? `${t(W.manchester)}. ${t("Tap for")} ${t(W.barcelona)}`
          : `${t(W.barcelona)}. ${t("Tap for")} ${t(W.manchester)}`
      }
      onClick={() => setWeather(raining ? "barcelona" : "manchester")}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-md border transition-colors hover:border-primary hover:text-primary",
        raining ? "border-primary text-primary" : "border-border text-foreground",
        className,
      )}
    >
      {raining ? (
        <CloudRain className="size-4.5" aria-hidden="true" />
      ) : (
        <Sun className="size-4.5" aria-hidden="true" />
      )}
    </button>
  );
}

/** Swaps the page's wording into Manc slang and back. Typing "manc" does the same. */
export function MancToggle({ className }: { className?: string }) {
  const { on, set, available } = useManc();
  // Manc mode rewords English only, so the switch is left off Spanish pages.
  if (!available) return null;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => set(!on)}
      className={cn(
        pill,
        "rounded-md border",
        on
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input text-muted-foreground hover:border-primary hover:text-primary",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative h-4 w-7 shrink-0 rounded-full border border-current after:absolute after:top-0.5 after:left-0.5 after:size-2.5 after:rounded-full after:bg-current after:transition-transform motion-reduce:after:transition-none",
          on && "after:translate-x-3",
        )}
      />
      Manc mode
    </button>
  );
}

/** How long the "Manchester mode" / "Barcelona mode" note stays, matching its CSS animation. */
const MODE_NOTE_MS = 2200;
/** How long the way on to Beyond the CV is offered after a switch to Manchester. */
const NUDGE_MS = 8000;

const DROPS = Array.from({ length: 44 }, (_, i) => ({
  left: (i * 37 + 11) % 104,
  height: 12 + ((i * 7) % 14),
  duration: 0.7 + ((i * 13) % 6) * 0.09,
  delay: -((i * 29) % 100) / 100,
}));

/** The rain itself, drawn over the page while Manchester is selected. Never blocks a tap. */
export function WeatherLayer() {
  const [weather] = useWeather();
  const { t } = useManc();
  const { paths } = useLang();
  const [still, setStill] = useState(true);
  const raining = weather === "manchester";
  // The city just switched to, named for a moment. Only a tap on a switch sets it.
  const [note, setNote] = useState<{ city: Weather; key: number } | null>(null);
  // After a switch to Manchester: a quiet way on to Beyond the CV, unless that is this page.
  const [nudge, setNudge] = useState(false);
  const onBeyond = useRouterState({ select: (s) => stripLang(s.location.pathname) === "/beyond-the-cv" });

  useEffect(() => {
    document.documentElement.dataset["weather"] = weather;
    setStill(prefersReducedMotion());
  }, [weather]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let nudgeTimer: ReturnType<typeof setTimeout> | undefined;
    const show = (e: Event) => {
      const city = (e as CustomEvent<Weather>).detail;
      setNote({ city, key: Date.now() });
      clearTimeout(timer);
      timer = setTimeout(() => setNote(null), MODE_NOTE_MS);
      clearTimeout(nudgeTimer);
      setNudge(city === "manchester");
      if (city === "manchester") nudgeTimer = setTimeout(() => setNudge(false), NUDGE_MS);
    };
    window.addEventListener(WEATHER_EVENT, show);
    return () => {
      window.removeEventListener(WEATHER_EVENT, show);
      clearTimeout(timer);
      clearTimeout(nudgeTimer);
    };
  }, []);

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-20 z-[46] flex justify-center px-5"
      >
        {note && (
          <p
            key={note.key}
            data-testid="weather-mode-note"
            className="animate-mode-note chain-label inline-flex items-center gap-2 rounded-full border border-primary/60 bg-background/95 px-4 py-2 text-foreground shadow-(--shadow-glow)"
          >
            {note.city === "manchester" ? (
              <CloudRain className="size-4 shrink-0 text-primary" aria-hidden="true" />
            ) : (
              <Sun className="size-4 shrink-0 text-primary" aria-hidden="true" />
            )}
            {t(BEYOND.weather.modeNote[note.city])}
          </p>
        )}
        {/* Follows the note in the same spot, and can be tapped. */}
        {!note && nudge && !onBeyond && (
          <Link
            to={paths.beyond}
            hash="manchester"
            onClick={() => setNudge(false)}
            data-testid="weather-nudge"
            className="animate-nudge chain-label pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-input bg-background/95 px-4 normal-case text-foreground/85 transition-colors hover:border-primary hover:text-primary"
          >
            {t(BEYOND.weather.nudge)}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>
      {raining && <RainLayer still={still} />}
    </>
  );
}

function RainLayer({ still }: { still: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-weather-layer
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden bg-linear-to-b from-background/35 via-background/15 to-transparent"
    >
      {!still &&
        DROPS.map((d, i) => (
          <span
            key={i}
            className="animate-rain absolute top-0 w-px rotate-6 bg-foreground/35"
            style={{
              left: `${d.left}%`,
              height: d.height,
              animationDuration: `${d.duration}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
    </div>
  );
}

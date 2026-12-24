import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import type { Talk } from "@/lib/site";

const controlClass =
  "chain-label inline-flex min-h-11 items-center gap-2 rounded-sm border border-input px-3 text-foreground/85 transition-colors hover:border-primary hover:text-primary";

/**
 * Portrait talking video with its original sound and captions. It shows its poster and
 * downloads nothing until the visitor taps play.
 */
export function TalkVideo({ talk }: { talk: Talk }) {
  const video = useRef<HTMLVideoElement>(null);
  const { t } = useLang();
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [caption, setCaption] = useState("");

  // Nothing downloads until the visitor taps; scrolling away pauses it.
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) el.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const withSound = () => {
    const el = video.current;
    if (!el) return;
    el.muted = false;
    el.currentTime = 0;
    setMuted(false);
    void el.play().catch(() => {});
  };

  const togglePlay = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  };

  const toggleMute = () => {
    const el = video.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const silent = muted || !started;

  return (
    <article className="grid gap-5 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-6">
      <div className="relative mx-auto aspect-9/16 w-full max-w-[18rem] overflow-hidden rounded-xl border border-border bg-card sm:max-w-none">
        <video
          ref={video}
          src={talk.src}
          poster={talk.poster}
          muted={muted}
          loop={muted}
          playsInline
          preload="none"
          aria-label={talk.posterAlt}
          onPlay={() => {
            setStarted(true);
            setPlaying(true);
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCaption(talk.cues.find(([from, to]) => t >= from && t <= to)?.[2] ?? "");
          }}
          className="size-full object-cover"
        />
        {started && caption && (
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-3 rounded-sm bg-background/85 px-3 py-2 text-center text-sm font-medium leading-snug text-foreground"
          >
            {caption}
          </p>
        )}
        {silent && (
          <button
            type="button"
            onClick={withSound}
            className="group absolute inset-0 flex items-start justify-center p-3"
          >
            <span className="chain-label inline-flex min-h-11 items-center gap-2 rounded-full border border-primary bg-background/85 px-4 text-primary transition-shadow group-hover:shadow-(--shadow-glow)">
              <Play className="size-4" aria-hidden="true" />
              {started ? t("Tap for sound") : t("Play with sound")}
              <span className="sr-only">: {talk.title}</span>
            </span>
          </button>
        )}
      </div>

      <div className="min-w-0">
        <p className="chain-label text-primary">{talk.label}</p>
        <h4 className="headline mt-3 text-2xl text-foreground">{talk.title}</h4>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-foreground/80">{talk.note}</p>
        {started && (
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={togglePlay} className={controlClass}>
              {playing ? (
                <Pause className="size-3.5" aria-hidden="true" />
              ) : (
                <Play className="size-3.5" aria-hidden="true" />
              )}
              {playing ? t("Pause") : t("Play")}
              <span className="sr-only"> {talk.title}</span>
            </button>
            {!muted && (
              <button type="button" onClick={toggleMute} className={controlClass}>
                <VolumeX className="size-3.5" aria-hidden="true" />
                {t("Mute")}
                <span className="sr-only"> {talk.title}</span>
              </button>
            )}
          </div>
        )}
        <details className="mt-4">
          <summary className="chain-label inline-flex min-h-11 cursor-pointer items-center text-muted-foreground transition-colors hover:text-primary">
            {t("Transcript")}
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-foreground/75">
            {talk.cues.map(([, , text]) => text).join(" ")}
          </p>
        </details>
      </div>
    </article>
  );
}

import { Play } from "lucide-react";
import { useState } from "react";

import { useLang } from "@/hooks/use-lang";
import { cn } from "@/lib/utils";

import { CaptionTracks } from "./CaptionTracks";

type Props = {
  url: string;
  poster: string;
  /** What the clip shows, for the play button and the player. */
  label: string;
  posterAlt: string;
  width: number;
  height: number;
  /** Address of a captions file for whatever can be heard. */
  captions?: string;
  className?: string;
};

/** A clip that shows only its poster until the visitor taps play, then plays with sound and controls. */
export function TapVideo({
  url,
  poster,
  label,
  posterAlt,
  width,
  height,
  captions,
  className,
}: Props) {
  const [started, setStarted] = useState(false);
  const { t } = useLang();
  const play = t("Play: {label}").replace("{label}", label);
  return (
    <div
      className={cn("relative overflow-hidden rounded-sm border border-border bg-background", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {started ? (
        <video
          src={url}
          poster={poster}
          aria-label={label}
          className="size-full object-contain"
          controls
          autoPlay
          playsInline
          preload="none"
        >
          {captions && <CaptionTracks src={captions} />}
        </video>
      ) : (
        <>
          <img
            src={poster}
            alt={posterAlt}
            loading="lazy"
            width={width}
            height={height}
            className="size-full object-cover"
          />
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={play}
            title={play}
            className="btn-primary absolute inset-0 m-auto size-14 rounded-full px-0"
          >
            <Play aria-hidden="true" className="size-6 shrink-0" />
          </button>
        </>
      )}
    </div>
  );
}

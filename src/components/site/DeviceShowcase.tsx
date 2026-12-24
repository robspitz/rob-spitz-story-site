import { useCanPlayVideo } from "@/hooks/use-motion";

import { MediaPlaceholder } from "./MediaPlaceholder";

type Props = {
  desktop: string | null;
  desktopPoster: string | null;
  desktopFile: string;
  subject: string;
};

function Screen({
  src,
  poster,
  file,
  label,
  canPlay,
}: {
  src: string | null;
  poster: string | null;
  file: string;
  label: string;
  canPlay: boolean;
}) {
  if (src && canPlay) {
    return (
      <video
        src={src}
        {...(poster ? { poster } : {})}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        className="size-full object-cover object-top"
      />
    );
  }
  // Slow connection, reduced motion or no recording yet: show the still frame.
  if (poster) {
    return (
      <img src={poster} alt={label} loading="lazy" className="size-full object-cover object-top" />
    );
  }
  return <MediaPlaceholder title="REC" note={`${file} · pending`} />;
}

/** Laptop frame playing a silent looping screen recording. */
export function DeviceShowcase({ desktop, desktopPoster, desktopFile, subject }: Props) {
  const canPlay = useCanPlayVideo();
  return (
    <div className="mx-auto max-w-3xl px-[3%]">
      <div>
        <div className="rounded-t-xl border border-input bg-card p-1.5 sm:p-2.5">
          <div className="aspect-16/10 overflow-hidden rounded-sm border border-border">
            <Screen
              src={desktop}
              poster={desktopPoster}
              file={desktopFile}
              label={`Screen recording of ${subject} on desktop`}
              canPlay={canPlay}
            />
          </div>
        </div>
        <div className="relative -mx-[3%] h-2.5 rounded-b-xl border border-t-0 border-input bg-secondary sm:h-3.5">
          <span className="absolute left-1/2 top-0 h-1 w-[14%] -translate-x-1/2 rounded-b-md bg-background" />
        </div>
      </div>
    </div>
  );
}

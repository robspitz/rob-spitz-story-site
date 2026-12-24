import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useManc } from "@/hooks/use-site-modes";
import type { Photo } from "@/lib/beyond";
import { cn } from "@/lib/utils";

import { Picture } from "./Picture";

type Props = {
  photos: readonly Photo[];
  /** Layout of the list, e.g. grid or column classes. */
  className?: string;
  sizes?: string;
  /** Manc mode never rewords these captions (the family story). */
  plain?: boolean;
};

/** Prints in paper frames. Each opens large in a viewer with previous / next. */
export function PhotoGallery({
  photos,
  className,
  sizes = "(min-width: 1024px) 22rem, 45vw",
  plain = false,
}: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { t } = useManc();
  const say = (text: string) => (plain ? text : t(text));
  const current = index === null ? undefined : photos[index];

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) el.showModal();
    if (index === null && el.open) el.close();
  }, [index]);

  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  return (
    <>
      <ul className={className}>
        {photos.map((photo, i) => (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View larger: ${say(photo.caption)}`}
              className="group block w-full bg-foreground p-2 text-left text-background shadow-xl transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Picture
                image={photo.image}
                alt={photo.alt}
                sizes={sizes}
                className="h-auto w-full bg-background"
              />
              <span className="block px-1 pt-2.5 pb-1 font-mono text-[0.7rem] leading-snug">
                {say(photo.caption)}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto size-full max-h-none max-w-none bg-transparent p-4 text-foreground backdrop:bg-background/95 open:flex open:flex-col open:items-center open:justify-center"
      >
        {current && (
          <figure className="flex max-h-full max-w-5xl flex-col items-center">
            <Picture
              key={current.id}
              image={current.image}
              alt={current.alt}
              sizes="100vw"
              priority
              className={cn("h-auto max-h-[74dvh] w-auto max-w-full border-8 border-foreground")}
            />
            <figcaption className="mt-4 max-w-xl text-center text-base text-foreground">
              {say(current.caption)}
            </figcaption>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="inline-flex size-11 items-center justify-center rounded-md border border-input hover:border-primary hover:text-primary"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <span className="chain-label text-muted-foreground">
                {(index ?? 0) + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="inline-flex size-11 items-center justify-center rounded-md border border-input hover:border-primary hover:text-primary"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIndex(null)}
                aria-label="Close photo viewer"
                className="ml-3 inline-flex size-11 items-center justify-center rounded-md border border-input hover:border-primary hover:text-primary"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}

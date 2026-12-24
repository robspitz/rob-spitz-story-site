import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { BEYOND } from "@/lib/beyond";

import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

/** Closing band of the full site: the hand-over from the career to the person. */
export function BeyondTeaser() {
  const { homeTeaser: T } = BEYOND;
  const { t } = useManc();
  const { paths, t: tl } = useLang();
  return (
    <section aria-labelledby="beyond-teaser-title" className="border-b border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:py-24">
        <Reveal>
          <p className="chain-label text-primary">{T.label}</p>
          <h2
            id="beyond-teaser-title"
            className="headline mt-4 text-[clamp(2rem,5vw,3.5rem)] text-foreground"
          >
            {t(T.heading)}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/85">{tl(T.text)}</p>
          <Link to={paths.beyond} className="btn-primary mt-9">
            {t(T.cta)}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal delay={80}>
          <div className="relative mx-auto h-72 w-full max-w-sm" aria-hidden="true">
            {T.photos.map((image, i) => (
              <div
                key={i}
                className={
                  [
                    "absolute left-0 top-6 w-[46%] -rotate-6",
                    "absolute left-[27%] top-0 z-10 w-[46%] rotate-2",
                    "absolute right-0 top-8 w-[46%] rotate-6",
                  ][i]
                }
              >
                <div className="rounded-sm bg-foreground p-2 pb-6 shadow-(--shadow-glow)">
                  <Picture
                    image={image}
                    alt=""
                    sizes="12rem"
                    className="aspect-4/5 w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

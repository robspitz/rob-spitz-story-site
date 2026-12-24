import { Play } from "lucide-react";
import { useState, type CSSProperties } from "react";

import { useLang } from "@/hooks/use-lang";
import type { Polaroid } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Picture } from "./Picture";
import { CaptionTracks } from "./CaptionTracks";

function PolaroidCard({ card, index }: { card: Polaroid; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const { t } = useLang();
  const face = "flex size-full flex-col bg-foreground p-2.5 pb-0 text-background backface-hidden";

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`${card.caption}: ${card.line}`}
      onClick={() => setFlipped((f) => !f)}
      style={{ "--tilt": `${card.tilt}deg` } as CSSProperties}
      className={cn(
        "relative aspect-4/5 w-40 shrink-0 rotate-(--tilt) rounded-xs shadow-2xl transition-[rotate,translate] duration-300 perspective-distant hover:z-10 hover:-translate-y-2 hover:rotate-0 focus-visible:z-10 focus-visible:rotate-0 motion-reduce:transition-none sm:w-52 lg:-mx-3",
        index % 2 === 1 && "sm:mt-10",
      )}
    >
      <span
        className={cn(
          "block size-full transition-transform duration-500 transform-3d motion-reduce:transition-none",
          flipped && "rotate-y-180",
        )}
      >
        <span className={face}>
          <span className="relative block aspect-square w-full overflow-hidden bg-background">
            {card.image ? (
              <Picture
                image={card.image.set}
                alt={card.image.alt}
                sizes="(min-width: 640px) 13rem, 10rem"
                className={cn(
                  "size-full",
                  card.image.fit === "contain" ? "object-contain" : "object-cover",
                )}
                {...(card.image.position ? { style: { objectPosition: card.image.position } } : {})}
              />
            ) : (
              <>
                <span aria-hidden="true" className="site-grid absolute inset-0 opacity-70" />
                <span className="chain-label absolute inset-0 flex items-center justify-center text-muted-foreground">
                  {t("Photo to come")}
                </span>
              </>
            )}
          </span>
          <span className="flex flex-1 items-center justify-center font-mono text-xs tracking-wide uppercase sm:text-sm">
            {card.caption}
          </span>
        </span>
        <span
          className={cn(face, "absolute inset-0 rotate-y-180 items-center justify-center pb-2.5")}
        >
          <span className="px-1 text-center text-xs leading-snug font-medium sm:text-sm">
            {card.line}
          </span>
        </span>
      </span>
    </button>
  );
}

/** The loose stack of personal photos. Each flips over to show a short line. */
export function PolaroidStack() {
  const OFF_CHAIN = useLang().c.OFF_CHAIN;
  return (
    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 lg:gap-x-0">
      {OFF_CHAIN.cards.map((card, i) => (
        <li key={card.id} className="flex">
          <PolaroidCard card={card} index={i} />
        </li>
      ))}
    </ul>
  );
}

/** Every NFT Rob launched, owned or was given, each with its credit. */
export function NftCollection() {
  const OFF_CHAIN = useLang().c.OFF_CHAIN;
  return (
    <div>
      <p className="chain-label text-primary">{OFF_CHAIN.nfts.label}</p>
      <h3 className="mt-3 text-2xl font-semibold">{OFF_CHAIN.nfts.heading}</h3>
      <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{OFF_CHAIN.nfts.line}</p>
      <ul className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {OFF_CHAIN.nfts.items.map((nft) => (
          <li key={nft.id}>
            <figure>
              <div className="aspect-square overflow-hidden rounded-sm border border-border bg-foreground">
                <Picture
                  image={nft.image}
                  alt={nft.alt}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 30vw, 45vw"
                  className="size-full object-contain"
                />
              </div>
              <figcaption className="mt-3">
                <p className="text-sm font-medium">{nft.caption}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{nft.credit}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The Goldenballs clip. Nothing loads or plays until the visitor taps play. */
export function GoldenballsClip({ label }: { label: string }) {
  const [videoStarted, setVideoStarted] = useState(false);
  const { c, t } = useLang();
  const OFF_CHAIN = c.OFF_CHAIN;
  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div>
        <p className="chain-label text-primary">{label}</p>
        <h3 className="mt-3 text-2xl font-semibold">{OFF_CHAIN.video.title}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{OFF_CHAIN.video.line}</p>
      </div>
      <div className="relative aspect-13/7 overflow-hidden rounded-sm border border-border bg-background">
        {videoStarted ? (
          <video
            src={OFF_CHAIN.video.url}
            poster={OFF_CHAIN.video.poster}
            aria-label={t("Rob's Goldenballs appearance")}
            className="size-full object-contain"
            controls
            autoPlay
            playsInline
            preload="none"
          >
            <CaptionTracks src={OFF_CHAIN.video.captions} />
          </video>
        ) : (
          <>
            <img
              src={OFF_CHAIN.video.poster}
              alt={t("Rob as a contestant on Goldenballs")}
              loading="lazy"
              width={624}
              height={336}
              className="size-full object-cover"
            />
            <button
              type="button"
              onClick={() => setVideoStarted(true)}
              aria-label={t("Play Goldenballs clip")}
              className="btn-primary absolute inset-0 m-auto size-14 rounded-full px-0"
              title={t("Play Goldenballs clip")}
            >
              <Play aria-hidden="true" className="size-6 shrink-0" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

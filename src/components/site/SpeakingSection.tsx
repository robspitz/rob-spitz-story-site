import { useLang } from "@/hooks/use-lang";

import { Picture } from "./Picture";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { TalkVideo } from "./TalkVideo";

export function SpeakingSection() {
  const { c, t: tl } = useLang();
  const SPEAKING = c.SPEAKING;
  return (
    <section
      id="speaking"
      aria-labelledby="speaking-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <SectionHeader id="speaking-title" label={SPEAKING.label} heading={SPEAKING.heading} />

        <Reveal className="mt-12">
          <figure>
            <div className="group overflow-hidden rounded-xl border border-border transition-[border-color,box-shadow] duration-300 hover:border-primary/60 hover:shadow-(--shadow-glow)">
              <Picture
                image={SPEAKING.feature.set}
                alt={SPEAKING.feature.alt}
                sizes="(min-width: 1280px) 76rem, 100vw"
                className="aspect-4/3 w-full object-cover object-[50%_55%] transition-transform duration-700 ease-out group-hover:scale-[1.03] md:aspect-16/9"
              />
            </div>
            <figcaption className="chain-label mt-4 leading-relaxed text-muted-foreground">
              {SPEAKING.feature.caption}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="mt-14">
          <h3 className="chain-label text-muted-foreground">{SPEAKING.talksLabel}</h3>
          <ul className="mt-5 grid gap-10 lg:grid-cols-2 lg:gap-12">
            {SPEAKING.talks.map((t) => (
              <li key={t.id}>
                <TalkVideo talk={t} />
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-12">
          <Reveal>
            <figure>
              <div className="group overflow-hidden rounded-xl border border-border transition-[border-color,box-shadow] duration-300 hover:border-primary/60 hover:shadow-(--shadow-glow)">
                <Picture
                  image={SPEAKING.floor.set}
                  alt={SPEAKING.floor.alt}
                  sizes="(min-width: 768px) 38rem, 100vw"
                  className="aspect-4/5 w-full object-cover object-[50%_45%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="chain-label mt-4 text-muted-foreground">
                {SPEAKING.floor.caption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={100}>
            <h3 className="chain-label flex items-center justify-between text-muted-foreground">
              <span>{tl("Event log")}</span>
              <span>
                {SPEAKING.events.length} {tl("entries")}
              </span>
            </h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {SPEAKING.events.map((e) => (
                <li
                  key={e.name}
                  className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5 transition-colors hover:bg-card/70 sm:px-3"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-primary transition-shadow group-hover:shadow-[0_0_10px_var(--color-primary)]"
                  />
                  <span className="headline min-w-0 text-xl text-foreground sm:text-2xl">
                    {e.name}
                  </span>
                  <span className="chain-label text-primary">{e.role}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base leading-relaxed text-foreground/85">
              {SPEAKING.note}{" "}
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center whitespace-nowrap text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
              >
                {tl("Get in touch →")}
              </a>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

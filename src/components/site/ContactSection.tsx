import { useRef, useState } from "react";
import { Check, Copy, Download, Wallet } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { CONTACT_EMAIL } from "@/lib/site";

import { Reveal } from "./Reveal";
import { SOCIALS, SocialIcon } from "./SocialLinks";
import { TypeLine } from "./TypeLine";

export function ContactSection() {
  const { t } = useManc();
  const { c, cv, portfolio, t: tl } = useLang();
  const { ABOUT, CONTACT } = c;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate scroll-mt-16 overflow-hidden border-b border-border"
    >
      <div aria-hidden="true" className="site-grid-strong absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="animate-orb absolute left-1/2 top-1/2 -z-10 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 py-32 sm:px-8 md:py-48">
        <Reveal>
          <p className="chain-label text-primary">
            <TypeLine text={CONTACT.label} />
          </p>
          <h2
            id="contact-title"
            className="headline mt-5 text-[clamp(3rem,11vw,9rem)] text-foreground"
          >
            {t(CONTACT.heading)}
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/85 sm:text-xl">
            {t(CONTACT.sub)}
          </p>
          <p className="chain-label mt-5 text-muted-foreground">
            {ABOUT.location} · {ABOUT.citizenship}
          </p>
        </Reveal>

        <Reveal className="mt-12" delay={100}>
          <div className="inline-flex max-w-full items-stretch rounded-md bg-primary text-primary-foreground transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-(--shadow-glow)">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex min-h-14 min-w-0 items-center gap-3 rounded-l-md px-5 text-base font-medium sm:px-7 sm:text-lg"
            >
              <Wallet className="size-5 shrink-0" aria-hidden="true" />
              <span className="truncate">{CONTACT_EMAIL}</span>
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label={tl("Copy email address")}
              className="chain-label flex min-h-14 min-w-14 shrink-0 items-center justify-center gap-1.5 rounded-r-md border-l border-primary-foreground/25 px-4 transition-colors hover:bg-primary-foreground/10"
            >
              {copied ? (
                <>
                  {tl("Copied")} <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                </>
              ) : (
                <Copy className="size-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
          <p role="status" className="sr-only">
            {copied ? tl("Email address copied") : ""}
          </p>

          <ul className="mt-5 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tl("Rob Spitz on")} ${s.name}`}
                  className="btn-outline bg-background/60 px-5"
                >
                  <SocialIcon path={s.path} />
                  {s.name}
                </a>
              </li>
            ))}
            {cv.url && (
              <li>
                <a
                  href={cv.url}
                  download={cv.filename}
                  className="btn-outline border-primary bg-background/60 px-5 text-primary"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {t("Download CV")}
                </a>
              </li>
            )}
            <li>
              <a
                href={portfolio.url}
                download={portfolio.filename}
                className="btn-outline bg-background/60 px-5"
              >
                <Download className="size-4" aria-hidden="true" />
                {t("Download portfolio")}
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

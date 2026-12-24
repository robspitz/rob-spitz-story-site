import { useEffect, useState } from "react";
import { CalendarCheck, Download, X } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { CV_PAGE } from "@/lib/site";
import type { SiteView } from "@/lib/view";
import { cn } from "@/lib/utils";

const DISMISSED_KEY = "rob:actions-dismissed";

/**
 * Book a call and Download CV, kept in reach once the hero has scrolled away. It steps aside
 * while the page's own contact buttons or the footer are on screen, and can be closed. In the
 * short view it also steps aside for the whole closing section, which ends in the same buttons.
 */
export function StickyActions({ view }: { view: SiteView }) {
  const [pastHero, setPastHero] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISSED_KEY)) setDismissed(true);
    } catch {
      // Storage can be blocked; the bar then simply shows again on the next page load.
    }
    const hero = document.getElementById("top");
    // Looked up again on every view change: each view has its own contact block.
    const ends = [
      document.getElementById("contact"),
      document.getElementById("site-footer"),
      view === "recruiter" ? document.getElementById("experience") : null,
    ].filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    if (!hero) return;
    const heroIo = new IntersectionObserver(([e]) => setPastHero(!e?.isIntersecting));
    heroIo.observe(hero);
    const seen = new Set<Element>();
    const endIo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      setNearEnd(seen.size > 0);
    });
    ends.forEach((el) => endIo.observe(el));
    return () => {
      heroIo.disconnect();
      endIo.disconnect();
    };
  }, [view]);

  const dismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Closed for this page view only.
    }
  };

  const { t } = useManc();
  const { cv, lang } = useLang();
  // Spanish labels are longer: on phones the icons give way so each label stays on one line.
  const icon = cn("size-4 shrink-0", lang === "es" && "hidden sm:block");
  const shown = pastHero && !nearEnd && !dismissed;

  return (
    <aside
      aria-label={t("Quick actions")}
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-border bg-background/90 px-3 py-2 backdrop-blur-md transition-[transform,opacity] duration-300 motion-reduce:transition-none sm:inset-x-auto sm:right-5 sm:bottom-5 sm:rounded-md sm:border sm:p-2 sm:shadow-(--shadow-glow)",
        shown ? "translate-y-0 opacity-100" : "invisible translate-y-full opacity-0",
      )}
    >
      <a
        href={CV_PAGE.calendlyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 flex-auto items-center justify-center gap-2 whitespace-nowrap rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground sm:flex-none"
      >
        <CalendarCheck className={icon} aria-hidden="true" />
        {t("Book a call")}
        <span className="sr-only">{t("on Calendly (opens in a new tab)")}</span>
      </a>
      {cv.url && (
        <a
          href={cv.url}
          download={cv.filename}
          className="inline-flex min-h-11 flex-auto items-center justify-center gap-2 whitespace-nowrap rounded-md border border-foreground/35 px-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:flex-none"
        >
          <Download className={icon} aria-hidden="true" />
          {t("Download CV")}
        </a>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label={t("Hide quick actions")}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-primary"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </aside>
  );
}

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState, useSearch } from "@tanstack/react-router";
import { Download, Menu, X } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { BEYOND } from "@/lib/beyond";
import { isHomePath } from "@/lib/i18n/lang";
import { cn } from "@/lib/utils";
import { needsExplore, resolveView } from "@/lib/view";

import { COMMAND_BAR_EVENT } from "./CommandBar";
import { LangSwitch } from "./LangSwitch";
import { MancToggle, WeatherSwitch, WeatherToggle } from "./SiteModes";
import { ViewToggle } from "./ViewToggle";

function CvButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { cv, t } = useLang();
  return (
    <a
      href={cv.url ?? "#contact"}
      {...(cv.url ? { download: cv.filename } : {})}
      {...(onClick ? { onClick } : {})}
      className={cn(
        "chain-label inline-flex items-center justify-center gap-2 min-h-11 rounded-md border border-primary px-4 py-2.5 text-primary transition-colors hover:bg-primary hover:text-primary-foreground",
        className,
      )}
    >
      <Download className="size-3.5" aria-hidden="true" />
      {t("Download CV")}
    </a>
  );
}

type SectionLinkProps = {
  id: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  "aria-current"?: "true" | undefined;
};

/**
 * Link to a homepage section. On the homepage it is a plain in-page anchor; elsewhere it
 * navigates home first. (A router link to "/" would mark every nav item as the current page.)
 */
function SectionLink({ id, children, ...rest }: SectionLinkProps) {
  const onHome = useRouterState({ select: (s) => isHomePath(s.location.pathname) });
  const search = useSearch({ strict: false });
  const { paths } = useLang();
  // A section the quick skim leaves out opens in the full site instead.
  if (needsExplore(id, resolveView(search.view))) {
    return (
      <Link to={paths.home} search={{ view: "explore" }} hash={id} {...rest}>
        {children}
      </Link>
    );
  }
  if (onHome) {
    return (
      <a href={`#${id}`} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={paths.home} hash={id} {...rest}>
      {children}
    </Link>
  );
}

/** `fixedActive` pins the highlighted link on pages that are not the homepage. */
export function SiteNav({ fixedActive }: { fixedActive?: string }) {
  const [open, setOpen] = useState(false);
  const { t } = useManc();
  const { c, paths, t: tl } = useLang();
  const NAV_SECTIONS = c.NAV_SECTIONS;
  const [spied, setSpied] = useState<string | null>(null);
  const active = fixedActive ?? spied;
  // The two homepage views hold different sections, so the scroll spy restarts on a switch.
  const view = resolveView(useSearch({ strict: false }).view);
  const onHome = useRouterState({ select: (s) => isHomePath(s.location.pathname) });

  // Highlight the section currently crossing the middle of the screen.
  useEffect(() => {
    if (fixedActive) return;
    const ids = ["top", ...NAV_SECTIONS.map((s) => s.id)];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSpied(entry.target.id === "top" ? null : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [fixedActive, view, NAV_SECTIONS]);

  // Thin accent line under the bar showing how far down the page you are.
  const progress = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/75 backdrop-blur-md">
      <span
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-primary shadow-[0_0_8px_var(--color-primary)]"
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
        <SectionLink
          id="top"
          onClick={() => setOpen(false)}
          className="inline-flex min-h-11 items-center font-display text-base font-bold tracking-[0.18em] text-foreground"
        >
          ROB SPITZ
        </SectionLink>

        <nav aria-label={tl("Main")} className="hidden items-center gap-5 lg:flex xl:gap-8">
          {NAV_SECTIONS.map((s) => (
            <SectionLink
              key={s.id}
              id={s.id}
              aria-current={active === s.id ? "true" : undefined}
              className={cn(
                "relative inline-flex min-h-11 items-center text-sm transition-colors hover:text-primary",
                active === s.id ? "text-primary" : "text-muted-foreground",
              )}
            >
              {t(s.label)}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-x-0 bottom-2 h-px origin-left bg-primary transition-transform duration-300",
                  active === s.id ? "scale-x-100" : "scale-x-0",
                )}
              />
            </SectionLink>
          ))}
          <Link
            to={paths.beyond}
            aria-current={active === "beyond" ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center text-sm whitespace-nowrap transition-colors hover:text-primary",
              active === "beyond" ? "text-primary" : "text-muted-foreground",
            )}
          >
            {t(BEYOND.navLabel)}
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {onHome && <ViewToggle view={view} />}
          {/* The homepage bar is full on phones, so there the switch sits at the foot of the first screen. */}
          <WeatherSwitch className={cn(onHome && "hidden sm:inline-flex")} />
          <LangSwitch className={cn(onHome && "hidden sm:inline-flex")} />
          <button
            type="button"
            aria-label={tl("Open the command bar")}
            title={tl("Commands and easter eggs")}
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event(COMMAND_BAR_EVENT));
            }}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border font-mono text-base text-primary transition-colors hover:border-primary"
          >
            /
          </button>
          <CvButton className="hidden lg:inline-flex" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? tl("Close menu") : tl("Open menu")}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={tl("Mobile")}
          className="animate-rise border-t border-border bg-background max-h-[calc(100dvh-4rem)] overflow-y-auto px-5 pb-8 pt-2 lg:hidden"
        >
          <ul>
            {NAV_SECTIONS.map((s, i) => (
              <li key={s.id} className="border-b border-border">
                <SectionLink
                  id={s.id}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-baseline gap-4 py-4 font-display text-2xl font-semibold tracking-tight",
                    active === s.id ? "text-primary" : "text-foreground",
                  )}
                >
                  <span className="chain-label text-muted-foreground">0{i + 1}</span>
                  {t(s.label)}
                </SectionLink>
              </li>
            ))}
            <li className="border-b border-border">
              <Link
                to={paths.beyond}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-baseline gap-4 py-4 font-display text-2xl font-semibold tracking-tight",
                  active === "beyond" ? "text-primary" : "text-foreground",
                )}
              >
                <span className="chain-label text-muted-foreground">0{NAV_SECTIONS.length + 1}</span>
                {t(BEYOND.navLabel)}
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <WeatherToggle />
            <LangSwitch variant="pair" />
            <MancToggle />
          </div>
          <CvButton className="mt-6 w-full py-3.5" onClick={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}

import { useEffect, type MouseEvent } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";

import {
  hasBothLanguages,
  langOfPath,
  pathInLang,
  readStoredLang,
  rememberLang,
  storedLangTarget,
  type Lang,
} from "@/lib/i18n/lang";
import { cn } from "@/lib/utils";

const NAMES: Record<Lang, { code: string; label: string }> = {
  en: { code: "EN", label: "View this site in English" },
  es: { code: "ES", label: "Ver este sitio en español" },
};

/** The address of the page being viewed, in the language asked for. */
function useLangHref(target: Lang) {
  return useRouterState({
    select: (s) => {
      const path = pathInLang(s.location.pathname, target);
      // The homepage view carries over; a page with no Spanish version leads to the homepage.
      return hasBothLanguages(s.location.pathname) ? `${path}${s.location.searchStr}` : path;
    },
  });
}

function LangLink({ target, className }: { target: Lang; className: string }) {
  const href = useLangHref(target);
  const current = useRouterState({ select: (s) => langOfPath(s.location.pathname) === target });
  const keepPlace = (e: MouseEvent<HTMLAnchorElement>) => {
    rememberLang(target);
    // Stay on the same section when the page exists in both languages.
    if (hasBothLanguages(window.location.pathname)) e.currentTarget.hash = window.location.hash;
  };
  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={NAMES[target].label}
      aria-current={current ? "true" : undefined}
      onClick={keepPlace}
      className={className}
    >
      {NAMES[target].code}
    </a>
  );
}

/**
 * English / Spanish switch. `compact` is one button showing the other language, for the top
 * bar; `pair` shows both, like the weather switch. The choice is remembered for later visits.
 */
export function LangSwitch({
  variant = "compact",
  className,
}: {
  variant?: "compact" | "pair";
  className?: string;
}) {
  const lang = useRouterState({ select: (s) => langOfPath(s.location.pathname) });
  if (variant === "compact") {
    return (
      <LangLink
        target={lang === "es" ? "en" : "es"}
        className={cn(
          "chain-label inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:border-primary hover:text-primary",
          className,
        )}
      />
    );
  }
  return (
    <div
      role="group"
      aria-label={lang === "es" ? "Idioma" : "Language"}
      className={cn("inline-flex overflow-hidden rounded-md border border-input", className)}
    >
      {(["en", "es"] as const).map((l, i) => (
        <LangLink
          key={l}
          target={l}
          className={cn(
            "chain-label inline-flex min-h-11 items-center px-3.5 transition-colors",
            i > 0 && "border-l border-input",
            l === lang
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-primary",
          )}
        />
      ))}
    </div>
  );
}

/**
 * A visitor who picked Spanish with the switch is taken to the Spanish version of an English
 * page that has one. Picking English again, or never picking, leaves every address as it is.
 */
export function LangMemory() {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const target = storedLangTarget(pathname, readStoredLang());
    if (target) router.history.replace(`${target}${window.location.search}${window.location.hash}`);
  }, [pathname, router]);
  return null;
}

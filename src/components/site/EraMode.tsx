import { useLang } from "@/hooks/use-lang";
import { useEffect } from "react";

import { useEra } from "@/hooks/use-site-modes";
import { ERA_FONTS_URL, ERA_TOGGLE_EVENT, KONAMI, konamiStep, toggleEra } from "@/lib/era";
import { cn } from "@/lib/utils";

const FONTS_ID = "era-fonts";

/** Small switch for 80s mode, in the same style as the Manc mode switch. */
export function EraToggle({ className }: { className?: string }) {
  const [on, set] = useEra();
  const { t } = useLang();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => set(!on)}
      className={cn(
        "chain-label inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 normal-case transition-colors",
        on
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input text-muted-foreground hover:border-primary hover:text-primary",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative h-4 w-7 shrink-0 rounded-full border border-current after:absolute after:top-0.5 after:left-0.5 after:size-2.5 after:rounded-full after:bg-current after:transition-transform motion-reduce:after:transition-none",
          on && "after:translate-x-3",
        )}
      />
      {t("80s mode")}
    </button>
  );
}

/**
 * 80s mode itself: marks the page so the theme in styles.css applies, loads its two fonts only
 * once it is switched on, and draws the sunset, scanlines and REC light. Listens for the
 * Konami code and the /80s command. Purely decorative: nothing here can be focused or tapped.
 */
export function EraLayer() {
  const [on] = useEra();

  useEffect(() => {
    const root = document.documentElement;
    if (!on) {
      delete root.dataset["era"];
      return;
    }
    root.dataset["era"] = "80s";
    if (!document.getElementById(FONTS_ID)) {
      const link = document.createElement("link");
      link.id = FONTS_ID;
      link.rel = "stylesheet";
      link.href = ERA_FONTS_URL;
      document.head.append(link);
    }
  }, [on]);

  useEffect(() => {
    let progress = 0;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      progress = konamiStep(progress, e.key);
      if (progress === KONAMI.length) {
        progress = 0;
        toggleEra();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(ERA_TOGGLE_EVENT, toggleEra);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(ERA_TOGGLE_EVENT, toggleEra);
    };
  }, []);

  if (!on) return null;
  return (
    <>
      <div aria-hidden="true" data-era-layer className="era-sunset">
        <div className="era-sun" />
        <div className="era-floor" />
      </div>
      <div aria-hidden="true" className="era-scanlines" />
      <p aria-hidden="true" className="era-rec chain-label">
        <span className="era-rec-dot" />
        REC
      </p>
    </>
  );
}

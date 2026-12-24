import { useEffect, useState } from "react";

import { prefersReducedMotion } from "@/hooks/use-motion";
import { MANC_EVENT, toggleManc } from "@/hooks/use-site-modes";
import { ERA_EVENT } from "@/lib/era";
import { MANC_TRIGGER } from "@/lib/manc";
import { CONTACT_EMAIL } from "@/lib/site";

export const GM_EVENT = "rob:gm";

const SECRETS: Record<string, string> = {
  gm: "gm ☀ Block mined. You found the easter egg.",
  wagmi: "WAGMI. Especially with the right marketing lead.",
  hodl: "HODL on — scroll down, the best blocks are below.",
};

const HEX = "0123456789abcdef";
const hash = (n: number) =>
  Array.from({ length: n }, () => HEX[Math.floor(Math.random() * 16)]).join("");

/** Hidden extras: type gm, wagmi, hodl or manc anywhere on the page (or press "say gm" in the footer). */
export function EasterEggs() {
  const [message, setMessage] = useState<string | null>(null);
  const [rain, setRain] = useState<string[] | null>(null);

  useEffect(() => {
    console.info(
      `%cgm, ser. Looking under the hood? Let's talk → ${CONTACT_EMAIL}`,
      "color:#f873e6;font-family:monospace;font-size:13px",
    );

    let buffer = "";
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let rainTimer: ReturnType<typeof setTimeout> | undefined;
    let typeTimer: ReturnType<typeof setTimeout> | undefined;

    const fire = (key: string) => {
      setMessage(SECRETS[key] ?? null);
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setMessage(null), 4500);
      if (!prefersReducedMotion()) {
        setRain(Array.from({ length: 22 }, () => `0x${hash(4)} ${hash(8)} ${hash(6)} ${hash(10)}`));
        clearTimeout(rainTimer);
        rainTimer = setTimeout(() => setRain(null), 2600);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey || e.altKey) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-8);
      // Wait for a pause in typing so "wagmi" is not read as "gm" halfway through.
      clearTimeout(typeTimer);
      typeTimer = setTimeout(() => {
        const hit = [...Object.keys(SECRETS), MANC_TRIGGER]
          .sort((a, b) => b.length - a.length)
          .find((k) => buffer.endsWith(k));
        buffer = "";
        if (hit === MANC_TRIGGER) toggleManc();
        else if (hit) fire(hit);
      }, 450);
    };
    const onGm = () => fire("gm");
    // Announce Manc mode wherever it was switched: a toggle or typing "manc".
    const onManc = (e: Event) => {
      const on = (e as CustomEvent<boolean>).detail;
      setMessage(on ? "Manc mode: on. Sound, our kid." : "Manc mode: off. Ta-ra.");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setMessage(null), 4000);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener(GM_EVENT, onGm);
    const onEra = (e: Event) => {
      const on = (e as CustomEvent<boolean>).detail;
      setMessage(on ? "80s mode: on. Press play." : "80s mode: off. Be kind, rewind.");
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setMessage(null), 4000);
    };
    window.addEventListener(MANC_EVENT, onManc);
    window.addEventListener(ERA_EVENT, onEra);
    return () => {
      window.removeEventListener(ERA_EVENT, onEra);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(GM_EVENT, onGm);
      window.removeEventListener(MANC_EVENT, onManc);
      clearTimeout(hideTimer);
      clearTimeout(rainTimer);
      clearTimeout(typeTimer);
    };
  }, []);

  return (
    <>
      {rain && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] flex justify-between overflow-hidden"
        >
          {rain.map((col, i) => (
            <span
              key={i}
              className="animate-hash-fall chain-label text-primary/70 [writing-mode:vertical-rl]"
              style={{
                animationDelay: `${(i % 7) * 90}ms`,
                animationDuration: `${1.5 + (i % 5) * 0.2}s`,
              }}
            >
              {col}
            </span>
          ))}
        </div>
      )}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-6 z-[70] flex justify-center"
      >
        {message && (
          <p className="animate-rise chain-label rounded-md border border-primary bg-background px-5 py-3.5 text-primary normal-case shadow-(--shadow-glow)">
            {message}
          </p>
        )}
      </div>
    </>
  );
}

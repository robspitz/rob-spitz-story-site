// 80s mode: a hidden, theme-only skin for the whole site. Off unless a visitor switches it on.
export const ERA_EVENT = "rob:era";
/** Fired by the /80s command; the page flips the mode when it hears it. */
export const ERA_TOGGLE_EVENT = "rob:era-toggle";
export const ERA_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Silkscreen&display=swap";

export const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
] as const;

/**
 * How far through the Konami code the visitor is after pressing `key`.
 * `KONAMI.length` means the code is complete; the caller starts again from 0.
 */
export function konamiStep(progress: number, key: string): number {
  const k = key.toLowerCase();
  if (k === KONAMI[progress]) return progress + 1;
  // A third "up" still leaves two ups entered.
  if (k === "arrowup") return progress === 2 ? 2 : 1;
  return 0;
}

const KEY = "rob:era";
const listeners = new Set<() => void>();
let on = false;
let loaded = false;

export function parseEra(value: unknown): boolean {
  return value === "80s";
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    on = parseEra(window.localStorage.getItem(KEY));
  } catch {
    // Storage blocked: the mode still works for this page.
  }
}

export function getEra(): boolean {
  load();
  return on;
}

/** Always off on the server and on first paint: nobody arrives in the 80s by accident. */
export function getServerEra(): boolean {
  return false;
}

export function setEra(next: boolean) {
  load();
  if (next === on) return;
  on = next;
  try {
    window.localStorage.setItem(KEY, next ? "80s" : "off");
  } catch {
    // Ignore: nothing to remember it in.
  }
  for (const l of listeners) l();
  window.dispatchEvent(new CustomEvent(ERA_EVENT, { detail: next }));
}

export function toggleEra() {
  setEra(!getEra());
}

export function subscribeEra(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

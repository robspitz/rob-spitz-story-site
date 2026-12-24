// The Barcelona / Manchester weather switch. One shared choice for every toggle on the page.
export type Weather = "barcelona" | "manchester";

const KEY = "rob:weather";
/** Fired on the window when the visitor switches the weather, never on page load. */
export const WEATHER_EVENT = "rob:weather";
const listeners = new Set<() => void>();
let current: Weather = "barcelona";
let loaded = false;

export function parseWeather(value: unknown): Weather {
  return value === "manchester" ? "manchester" : "barcelona";
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    current = parseWeather(window.sessionStorage.getItem(KEY));
  } catch {
    // Storage blocked: the switch still works for this page.
  }
}

export function getWeather(): Weather {
  load();
  return current;
}

/** Sunny on the server and on first paint, so the page never arrives raining. */
export function getServerWeather(): Weather {
  return "barcelona";
}

export function setWeather(next: Weather) {
  load();
  if (next === current) return;
  current = next;
  try {
    window.sessionStorage.setItem(KEY, next);
  } catch {
    // Ignore: nothing to remember it in.
  }
  for (const l of listeners) l();
  window.dispatchEvent(new CustomEvent(WEATHER_EVENT, { detail: next }));
}

export function subscribeWeather(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

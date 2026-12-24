import { useCallback, useSyncExternalStore } from "react";
import { useRouterState } from "@tanstack/react-router";

import { getEra, getServerEra, setEra, subscribeEra } from "@/lib/era";
import { langOfPath, translate } from "@/lib/i18n/lang";
import { toManc } from "@/lib/manc";
import {
  getServerWeather,
  getWeather,
  setWeather,
  subscribeWeather,
  type Weather,
} from "@/lib/weather";

/** The Barcelona / Manchester weather choice, shared by every switch on the page. */
export function useWeather(): [Weather, (next: Weather) => void] {
  const weather = useSyncExternalStore(subscribeWeather, getWeather, getServerWeather);
  return [weather, setWeather];
}

const MANC_KEY = "rob:manc";
export const MANC_EVENT = "rob:manc";
const mancListeners = new Set<() => void>();
let manc = false;
let mancLoaded = false;

function readManc(): boolean {
  if (!mancLoaded && typeof window !== "undefined") {
    mancLoaded = true;
    try {
      manc = window.sessionStorage.getItem(MANC_KEY) === "on";
    } catch {
      // Storage blocked: the mode still works for this page.
    }
  }
  return manc;
}

export function setManc(next: boolean) {
  readManc();
  if (next === manc) return;
  manc = next;
  try {
    window.sessionStorage.setItem(MANC_KEY, next ? "on" : "off");
  } catch {
    // Ignore.
  }
  for (const l of mancListeners) l();
  window.dispatchEvent(new CustomEvent(MANC_EVENT, { detail: next }));
}

export function toggleManc() {
  setManc(!readManc());
}

function subscribeManc(listener: () => void) {
  mancListeners.add(listener);
  return () => mancListeners.delete(listener);
}

/**
 * Manc mode: `t` returns the Manc wording of a line when the mode is on. Off on the server.
 * Manc mode is English only: on a Spanish page `t` gives the Spanish wording instead and the
 * mode reads as off.
 */
export function useManc() {
  const stored = useSyncExternalStore(subscribeManc, readManc, () => false);
  const lang = useRouterState({ select: (s) => langOfPath(s.location.pathname) });
  const on = stored && lang === "en";
  const t = useCallback(
    (text: string) => (lang === "es" ? translate(text, "es") : toManc(text, on)),
    [on, lang],
  );
  return { on, t, set: setManc, available: lang === "en" };
}

/** 80s mode, shared by every switch on the page. Off on the server. */
export function useEra(): [boolean, (next: boolean) => void] {
  const on = useSyncExternalStore(subscribeEra, getEra, getServerEra);
  return [on, setEra];
}

// The hidden games can be opened by web address as well as from the "/" bar.

export type GameId = "bull-run" | "launch-day" | "goldenballs";

/** Each address (without the slash) and the game it opens. `play` is Bull Run's old name. */
export const GAME_ADDRESSES: Record<string, GameId> = {
  "bull-run": "bull-run",
  play: "bull-run",
  "launch-day": "launch-day",
  goldenballs: "goldenballs",
};

/** The game an address names, if it names one. A trailing slash or capitals still count. */
export function gameForAddress(path: string | undefined): GameId | undefined {
  const key = (path ?? "").replace(/^\/+|\/+$/g, "").toLowerCase();
  return Object.hasOwn(GAME_ADDRESSES, key) ? GAME_ADDRESSES[key] : undefined;
}

/** The game named by a raw `?game=` value, if it names one. */
export function parseGame(raw: unknown): GameId | undefined {
  return raw === "bull-run" || raw === "launch-day" || raw === "goldenballs" ? raw : undefined;
}

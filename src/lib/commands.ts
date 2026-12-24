import type { Command } from "./site";

/**
 * Commands matching what was typed ("/", "/cv", "book"): names that start with it first.
 * Hidden commands only show once the visitor starts typing their name. An alias has to be
 * typed in full, so an old name still works without being suggested.
 */
export function matchCommands(commands: Command[], typed: string): Command[] {
  const q = typed.trim().toLowerCase().replace(/^\/+/, "");
  if (!q) return commands.filter((c) => !c.hidden);
  const starts = commands.filter((c) => c.name.startsWith(q) || c.aliases?.includes(q));
  const contains = commands.filter(
    (c) => !c.hidden && !starts.includes(c) && c.name.includes(q),
  );
  return [...starts, ...contains];
}

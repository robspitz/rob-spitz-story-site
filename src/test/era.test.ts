import { describe, expect, it } from "vitest";

import { matchCommands } from "@/lib/commands";
import { KONAMI, konamiStep, parseEra } from "@/lib/era";
import { COMMAND_BAR } from "@/lib/site";

const press = (keys: string[]) => keys.reduce((p, k) => konamiStep(p, k), 0);

describe("80s mode", () => {
  it("is off unless it was switched on", () => {
    expect(parseEra(null)).toBe(false);
    expect(parseEra("off")).toBe(false);
    expect(parseEra("80s")).toBe(true);
  });

  it("switches with the Konami code: up up down down left right left right B A", () => {
    const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
    expect(press(code)).toBe(KONAMI.length);
    expect(press(code.map((k) => k.toUpperCase()))).toBe(KONAMI.length);
    // An extra "up" at the start still counts.
    expect(press(["ArrowUp", ...code])).toBe(KONAMI.length);
  });

  it("ignores a wrong or unfinished code", () => {
    expect(press(["ArrowUp", "ArrowUp", "ArrowDown", "ArrowLeft"])).toBe(0);
    expect(press(["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "a", "b"])).toBe(0);
    expect(press(["b", "a"])).toBe(0);
  });

  it("has a hidden /80s command that is not suggested or listed with the games", () => {
    const { commands } = COMMAND_BAR;
    expect(matchCommands(commands, "/").map((c) => c.name)).not.toContain("80s");
    expect(matchCommands(commands, "/80s").map((c) => c.name)).toEqual(["80s"]);
    const row = commands.filter((c) => c.hidden && !c.unlisted).map((c) => c.name);
    expect(row).toEqual(["bull-run", "launch-day", "goldenballs"]);
  });
});

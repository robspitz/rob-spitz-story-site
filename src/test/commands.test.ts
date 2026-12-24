import { gameForAddress, parseGame } from "@/lib/games";
import { describe, expect, it } from "vitest";

import { matchCommands } from "@/lib/commands";
import { COMMAND_BAR, CV_PAGE, LAUNCH_RUNNER } from "@/lib/site";

const { commands } = COMMAND_BAR;
const find = (typed: string) => matchCommands(commands, typed)[0];

describe("command bar", () => {
  it("keeps the Easter eggs hidden when only / is typed", () => {
    const shown = matchCommands(commands, "/").map((c) => c.name);
    expect(shown).toEqual(["cv", "book-call", "proof", "work", "beyond", "contact", "email"]);
  });

  it("starts Bull Run with /bull-run", () => {
    expect(find("/bull-run")?.name).toBe("bull-run");
    expect(find("/bull-run")?.to).toEqual({ action: "play" });
  });

  it("keeps the old /play command working as an alias for Bull Run", () => {
    expect(matchCommands(commands, "/play").map((c) => c.name)).toEqual(["bull-run"]);
  });

  it("calls the game Bull Run in its title, hint and share text", () => {
    expect(LAUNCH_RUNNER.title).toBe("Bull Run");
    expect(find("/bull-run")?.hint).toContain("Bull Run");
    const share = LAUNCH_RUNNER.share({ score: 1, users: 1, tvl: "1", stage: "Amulet", bosses: 1 });
    expect(share).toContain("Bull Run");
    expect(share).not.toContain("Launch Runner");
  });

  it("no longer offers the removed /blocked command", () => {
    expect(matchCommands(commands, "/blocked")).toEqual([]);
  });

  it("sends /cv to the CV page", () => {
    expect(find("/cv")?.to).toEqual({ path: "/cv" });
  });

  it("sends /book-call to Rob's Calendly", () => {
    expect(find("/book-call")?.to).toEqual({ href: CV_PAGE.calendlyUrl });
  });

  it("sends /proof to the results section", () => {
    expect(find("/proof")?.to).toEqual({ section: "proof" });
  });

  it("finds nothing for an unknown command", () => {
    expect(matchCommands(commands, "/salary")).toEqual([]);
  });
});

describe("game web addresses", () => {
  it("open the right game, with /play still meaning Bull Run", () => {
    expect(gameForAddress("bull-run")).toBe("bull-run");
    expect(gameForAddress("play")).toBe("bull-run");
    expect(gameForAddress("launch-day")).toBe("launch-day");
    expect(gameForAddress("goldenballs")).toBe("goldenballs");
    expect(gameForAddress("Goldenballs/")).toBe("goldenballs");
  });

  it("leave every other address as not found", () => {
    for (const p of ["80s", "nope", "play/extra", "constructor", "", undefined])
      expect(gameForAddress(p)).toBeUndefined();
    expect(parseGame("play")).toBeUndefined();
    expect(parseGame("bull-run")).toBe("bull-run");
  });
});

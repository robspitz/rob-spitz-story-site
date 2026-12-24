import { describe, expect, it } from "vitest";

import { matchCommands } from "@/lib/commands";
import {
  BUDGET,
  DAYS,
  MOVE_ORDER,
  eventsFor,
  isOver,
  launchScore,
  newGame,
  playDay,
  takesFor,
  type Game,
  type MoveId,
} from "@/lib/launch-day";
import { ASK, COMMAND_BAR, LAUNCH_DAY, PROCESS } from "@/lib/site";

const quiet = () => 0.99; // no event
const play = (moves: MoveId[], rand = quiet) =>
  moves.reduce<Game>((g, m) => playDay(g, m, rand), newGame());

describe("Launch Day rules", () => {
  it("gives a budget of 100 and 10 days", () => {
    expect(BUDGET).toBe(100);
    expect(DAYS).toBe(10);
    const done = play(Array<MoveId>(10).fill("measure"));
    expect(isOver(done)).toBe(true);
    expect(playDay(done, "measure", quiet)).toBe(done);
  });

  it("refuses a move the budget cannot cover", () => {
    const broke = play(["kols", "kols", "kols", "kols"]);
    expect(broke.budget).toBe(0);
    expect(playDay(broke, "pr", quiet)).toBe(broke);
  });

  it("makes later moves worth more once the story is nailed", () => {
    expect(play(["story", "testnet"]).meters.crowd).toBeGreaterThan(play(["testnet"]).meters.crowd);
  });

  it("can end a side event with the 500 sign-ups, 15 turn up no-show", () => {
    expect(eventsFor("sideEvent", [])).toContain("noShow");
    const flopped = play(["sideEvent"], () => 0);
    expect(flopped.log[0]?.event).toBe("noShow");
    expect(takesFor(flopped)[0]).toBe("flop");
  });

  it("halves a bad event when a contingency is held, once", () => {
    const bare = play(["sideEvent"], () => 0);
    const covered = play(["contingency", "sideEvent"], () => 0);
    expect(covered.log[1]?.cushioned).toBe(true);
    expect(covered.shield).toBe(false);
    expect(launchScore(covered.meters)).toBeGreaterThan(launchScore(bare.meters));
  });

  it("scores crowd above trust above reach", () => {
    expect(launchScore({ crowd: 50, trust: 0, reach: 0 })).toBeGreaterThan(
      launchScore({ crowd: 0, trust: 50, reach: 0 }),
    );
    expect(launchScore({ crowd: 0, trust: 50, reach: 0 })).toBeGreaterThan(
      launchScore({ crowd: 0, trust: 0, reach: 50 }),
    );
  });

  it("has wording for every move", () => {
    for (const id of MOVE_ORDER) expect(LAUNCH_DAY.moves[id].name).toBeTruthy();
  });
});

describe("Launch Day: Rob's take", () => {
  it("only quotes sentences Rob has already put on the site", () => {
    const onSite = [...PROCESS.steps.map((s) => s.copy), ...ASK.onRecord.map((a) => a.answer)].join(
      "\n",
    );
    const quotes = [...Object.values(LAUNCH_DAY.takes), LAUNCH_DAY.closing].map((t) => t.quote);
    for (const quote of quotes) expect(onSite).toContain(quote);
  });
});

describe("Launch Day command", () => {
  it("opens with the hidden /launch-day command", () => {
    expect(matchCommands(COMMAND_BAR.commands, "/launch-day")[0]?.to).toEqual({
      action: "launch-day",
    });
    expect(matchCommands(COMMAND_BAR.commands, "/").map((c) => c.name)).not.toContain("launch-day");
  });

  it("keeps Goldenballs as the last game", () => {
    const eggs = COMMAND_BAR.commands.filter((c) => c.hidden && !c.unlisted).map((c) => c.name);
    expect(eggs).toEqual(["bull-run", "launch-day", "goldenballs"]);
  });
});

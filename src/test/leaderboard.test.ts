import { describe, expect, it } from "vitest";

import { bossesFor, cleanName, isValidScore } from "@/lib/leaderboard";

describe("Bull Run leaderboard rules", () => {
  it("turns what a player types into a short tag", () => {
    expect(cleanName("  @over crypto-cal!  ")).toBe("overcryptoca");
    expect(cleanName("Rob_99")).toBe("Rob_99");
  });

  it("counts one boss per stage cleared", () => {
    expect(bossesFor({ stage: 2, lap: 0 })).toBe(2);
    expect(bossesFor({ stage: 1, lap: 1 })).toBe(5);
  });

  it("accepts a score the run could have reached", () => {
    expect(isValidScore({ name: "rob", score: 1840, stage: 2, lap: 0 })).toBe(true);
  });

  it("rejects bad tags and impossible scores", () => {
    expect(isValidScore({ name: "ab", score: 100, stage: 0, lap: 0 })).toBe(false);
    expect(isValidScore({ name: "rob spitz", score: 100, stage: 0, lap: 0 })).toBe(false);
    expect(isValidScore({ name: "rob", score: 0, stage: 0, lap: 0 })).toBe(false);
    expect(isValidScore({ name: "rob", score: 9_999_999, stage: 0, lap: 0 })).toBe(false);
    // Three bosses are worth 1,500 on their own, so 200 cannot be a stage-four score.
    expect(isValidScore({ name: "rob", score: 200, stage: 3, lap: 0 })).toBe(false);
    expect(isValidScore({ name: "rob", score: 100.5, stage: 0, lap: 0 })).toBe(false);
  });
});

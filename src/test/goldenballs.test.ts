import { describe, expect, it } from "vitest";

import { robPicks, settle } from "@/lib/goldenballs";
import { matchCommands } from "@/lib/commands";
import { COMMAND_BAR } from "@/lib/site";

describe("Split or Steal rules", () => {
  it("halves the pot when both split", () => {
    expect(settle(25000, "split", "split")).toEqual({ outcome: "bothSplit", you: 12500, rob: 12500 });
  });

  it("gives a lone stealer the whole pot", () => {
    expect(settle(25000, "steal", "split")).toEqual({ outcome: "youStole", you: 25000, rob: 0 });
    expect(settle(25000, "split", "steal")).toEqual({ outcome: "robStole", you: 0, rob: 25000 });
  });

  it("leaves both with nothing when both steal", () => {
    expect(settle(25000, "steal", "steal")).toEqual({ outcome: "bothStole", you: 0, rob: 0 });
  });

  it("lets Rob go either way", () => {
    expect(robPicks(() => 0.1)).toBe("split");
    expect(robPicks(() => 0.9)).toBe("steal");
  });

  it("opens with the hidden /goldenballs command", () => {
    expect(matchCommands(COMMAND_BAR.commands, "/goldenballs")[0]?.to).toEqual({
      action: "goldenballs",
    });
    expect(matchCommands(COMMAND_BAR.commands, "/").map((c) => c.name)).not.toContain("goldenballs");
  });
});

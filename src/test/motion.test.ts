import { describe, expect, it } from "vitest";

import { isSlowConnection } from "@/hooks/use-motion";

describe("videos on slow connections", () => {
  it("holds videos back on 2g and 3g connections and when data saver is on", () => {
    expect(isSlowConnection({ effectiveType: "slow-2g" })).toBe(true);
    expect(isSlowConnection({ effectiveType: "2g" })).toBe(true);
    expect(isSlowConnection({ effectiveType: "3g" })).toBe(true);
    expect(isSlowConnection({ effectiveType: "4g", saveData: true })).toBe(true);
  });

  it("allows videos on fast or unknown connections", () => {
    expect(isSlowConnection({ effectiveType: "4g" })).toBe(false);
    expect(isSlowConnection(undefined)).toBe(false);
  });
});

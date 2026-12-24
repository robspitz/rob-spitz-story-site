import { describe, expect, it } from "vitest";

import { ABOUT } from "@/lib/site";

describe("MUJSC role facts", () => {
  it("records Rob's social-media role starting in October 2025", () => {
    expect(ABOUT.communityRole.since).toBe("October 2025");
  });

  it("records the club's 400-member milestone", () => {
    expect(ABOUT.communityRole.members).toBe(400);
  });
});

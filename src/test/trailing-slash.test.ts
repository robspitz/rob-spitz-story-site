import { describe, expect, it } from "vitest";

import { withoutTrailingSlash } from "@/lib/trailing-slash";

describe("trailing slash", () => {
  it("moves an address ending in a slash to the one without, keeping the query", () => {
    expect(withoutTrailingSlash("/cv/")).toBe("/cv");
    expect(withoutTrailingSlash("/es/work/amulet/", "?view=explore")).toBe(
      "/es/work/amulet?view=explore",
    );
  });

  it("leaves the homepage and slash-free addresses alone", () => {
    expect(withoutTrailingSlash("/")).toBeNull();
    expect(withoutTrailingSlash("/es")).toBeNull();
  });
});

import { describe, expect, it } from "vitest";

import { CASE_STUDIES, getCaseStudy, getNextCaseStudy } from "@/lib/work";

describe("case studies", () => {
  it("lists the four case studies with the RealFi website first", () => {
    expect(CASE_STUDIES.map((c) => c.slug)).toEqual([
      "realfi-website",
      "realfi-launch",
      "amulet",
      "pondo",
    ]);
  });

  it("links each case study to the next and wraps from the last to the first", () => {
    expect(getNextCaseStudy("realfi-website")?.slug).toBe("realfi-launch");
    expect(getNextCaseStudy("pondo")?.slug).toBe("realfi-website");
  });

  it("returns nothing for an unknown case study", () => {
    expect(getCaseStudy("nope")).toBeUndefined();
    expect(getNextCaseStudy("nope")).toBeUndefined();
  });
});

describe("search titles and descriptions", () => {
  it("name the project and Rob, stay a readable length and differ per case study", () => {
    for (const c of CASE_STUDIES) {
      expect(c.seo.title, c.slug).toContain(c.project.split(" ")[0]!);
      expect(`${c.seo.title} – Rob Spitz`.length, c.slug).toBeLessThanOrEqual(70);
      expect(c.seo.description, c.slug).toContain("Rob Spitz");
      expect(c.seo.description.length, c.slug).toBeLessThanOrEqual(200);
      expect(`${c.seo.title} ${c.seo.description}`, c.slug).not.toContain("TVL");
    }
    expect(new Set(CASE_STUDIES.map((c) => c.seo.title)).size).toBe(CASE_STUDIES.length);
    expect(new Set(CASE_STUDIES.map((c) => c.seo.description)).size).toBe(CASE_STUDIES.length);
  });
});

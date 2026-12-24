import { describe, expect, it } from "vitest";

import { SITE_DESCRIPTION, SITE_VIEWS, STATS, TESTIMONIALS } from "@/lib/site";
import { movedTo, needsExplore, parseView, resolveView } from "@/lib/view";

describe("recruiter / explore views", () => {
  it("accepts only the two views from the address bar", () => {
    expect(parseView("explore")).toBe("explore");
    expect(parseView("recruiter")).toBe("recruiter");
    expect(parseView("anything")).toBeUndefined();
    expect(parseView(undefined)).toBeUndefined();
  });

  it("lands every first-time visitor, LinkedIn or not, on the 60-second view", () => {
    expect(SITE_VIEWS.default).toBe("recruiter");
    expect(resolveView(undefined)).toBe("recruiter");
    expect(resolveView("explore")).toBe("explore");
  });

  it("keeps work, experience and contact in the quick skim", () => {
    for (const id of ["work", "experience", "contact", "proof", "top", "testimonials"]) {
      expect(needsExplore(id, "recruiter")).toBe(false);
    }
  });

  it("keeps the 60-second view to five sections: hero plus four", () => {
    expect(SITE_VIEWS.recruiterSections).toEqual([
      "proof",
      "work",
      "testimonials",
      "experience",
      "contact",
    ]);
  });

  it("shows the four results and four recommendations in the 60-second view", () => {
    expect(STATS.filter((s) => s.skim)).toHaveLength(4);
    expect(STATS.filter((s) => s.skim).map((s) => `${s.label} · ${s.where}`)).toEqual([
      "revenue in 3 months · Swyg",
      "community built from zero · 2024 peak · Amulet",
      "testnet-to-mainnet conversion · Amulet",
      "deposited in month one · RealFi",
    ]);
    expect(SITE_DESCRIPTION).toContain("$5.6M deposited in month one");
    expect(SITE_DESCRIPTION).not.toContain("TVL");
    expect(TESTIMONIALS.filter((t) => t.skim).map((t) => t.name)).toEqual([
      "Dan Thomson",
      "Arjun Padmajan",
      "Clare Rennie",
      "Rosalyn Charlton",
    ]);
  });

  it("puts only a figure with linked evidence beside the hero headline", () => {
    const hero = STATS.filter((s) => s.hero);
    expect(hero).toHaveLength(1);
    expect(hero[0]?.proof).toBeDefined();
    // The hero's figure is not repeated in the short view's Results.
    expect(hero[0]?.skim).toBeUndefined();
  });

  it("lands old links to removed sections somewhere sensible", () => {
    expect(movedTo("ask-your-ai", "recruiter")).toEqual({ section: "contact" });
    expect(movedTo("ask-your-ai", "explore")).toEqual({ section: "ask" });
    expect(movedTo("capabilities", "recruiter")).toEqual({ path: "/cv" });
    expect(movedTo("work", "recruiter")).toBeUndefined();
  });

  it("sends links to speaking and the method to the full site from the quick skim", () => {
    expect(needsExplore("speaking", "recruiter")).toBe(true);
    expect(needsExplore("process", "recruiter")).toBe(true);
    expect(needsExplore("speaking", "explore")).toBe(false);
  });

  it("opens the full site for a link to a section or timeline block only it has", () => {
    expect(needsExplore("block-002", "recruiter")).toBe(true);
    expect(needsExplore("ask", "recruiter")).toBe(true);
  });

});

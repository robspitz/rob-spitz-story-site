import { describe, expect, it } from "vitest";

import { ASK, EXPERIENCE, PROCESS, SOURCES } from "@/lib/site";
import { getArticle } from "@/lib/thinking";
import { CASE_STUDIES, getCaseStudy } from "@/lib/work";

describe("How I run marketing", () => {
  it("has five steps, numbered 01 to 05", () => {
    expect(PROCESS.steps.map((s) => s.step)).toEqual(["01", "02", "03", "04", "05"]);
  });

  it("points every proof link at a case study or timeline block that exists", () => {
    for (const proof of PROCESS.steps.flatMap((s) => s.proofs)) {
      if ("study" in proof) expect(getCaseStudy(proof.study), proof.label).toBeDefined();
      else
        expect(
          EXPERIENCE.some((b) => b.id === proof.block),
          proof.label,
        ).toBe(true);
    }
  });

  it("sends the KOLZ proof to the KOLZ block", () => {
    const block = PROCESS.steps[2]?.proofs[0];
    expect(block && "block" in block ? block.block : null).toBe(
      EXPERIENCE.find((b) => b.company === "KOLZ")?.id,
    );
  });

  it("links to the launch article", () => {
    expect(getArticle(PROCESS.article)?.title).toBe("Why most Web3 launches fade in 30 days");
  });

  it("backs the article's examples with figures already on the site, and ends on a takeaway", () => {
    const article = getArticle(PROCESS.article)!;
    const text = article.body.filter((b): b is string => typeof b === "string").join(" ");
    const onSite = JSON.stringify([CASE_STUDIES, SOURCES, EXPERIENCE, ASK.onRecord]);
    // Each figure quoted in the article, as it is written where the site already states it.
    for (const [inArticle, source] of [
      ["3,195", "3,195 activated wallets against a 2,000 target"],
      ["23,591", "23,591 farming wallets excluded"],
      ["43k", "43k X followers in 8 months"],
      ["150k", "150k+"],
      ["More than 500 people signed up. 15 turned up", "500+ people signed up and only 15 turned up"],
    ] as const) {
      expect(text).toContain(inArticle);
      expect(onSite).toContain(source);
    }
    expect(text).toContain("$5.6M deposited in its first month");
    expect(article.takeaway).toContain("Plan it around the month after.");
    expect(article.sources?.map((s) => s.href)).toContain(
      "https://x.com/overcryptocal/status/1613147976087785473",
    );
  });

  it("backs the other articles' examples with facts already on the site", () => {
    const onSite = JSON.stringify([CASE_STUDIES, SOURCES, EXPERIENCE, ASK.onRecord]);
    const cases: Record<string, (readonly [string, string])[]> = {
      "whole-marketing-department": [
        ["The rest of the team was in the USA and focused on other projects", "The rest of the team was in the USA and focused on other projects"],
        ["a marketing team of 12+", "Led a marketing team of 12+, hiring half of it myself"],
        ["hadn't shipped", "it had not shipped before I joined"],
        ["first zkNFT collection on Aleo", "the first zkNFT collection on Aleo, launched with Leo Wallet"],
        ["engagement tripled", "ambassador programmes and Slack activations that tripled engagement"],
        ["took three months and a full team", "a RealFi website change took three months and a full team"],
        ["passed 500", "Drove Ito's testnet past 500 active testers"],
        ["grew 5x between my start and the sale", "grew 5x from my start until the sale"],
        ["a team of two with PR and growth agencies", "two-person marketing team"],
      ],
      "wrong-proposition": [
        ["$0.45", "Achieved a $0.45 CPC through ICP-targeted ad campaigns"],
        ["changed the product direction", "Came in and changed the product direction"],
        ["10+ interviews a day", "hundreds of candidates signed up and I ran 10+ interviews a day"],
        ["Revenue grew 10x in three months", "Grew revenue 10x in 3 months"],
        ["from 1k to 20k", "Grew the community from 1k to 20k in 3 months with LinkedIn and SEO-led strategies"],
        ["budgets of up to $1M", "Managed budgets of up to $1M, with a focus on ROI and accountability for every penny"],
        ["I started out in sales", "Sales, business development and account management"],
        ["what it is, where the returns come from, how it works", "what it is, where returns come from, how it works"],
      ],
    };
    for (const [slug, pairs] of Object.entries(cases)) {
      const article = getArticle(slug)!;
      const text = article.body.filter((b): b is string => typeof b === "string").join(" ");
      for (const [inArticle, source] of pairs) {
        expect(text, slug).toContain(inArticle);
        expect(onSite, source).toContain(source);
      }
      // No figure in the article that the site does not already state.
      for (const figure of text.match(/\$?\d[\d.,]*(?:k|M|x|\+)?/g) ?? []) {
        expect(onSite, `${slug}: ${figure}`).toContain(figure.replace(/[.,]$/, ""));
      }
      expect(article.takeaway.length).toBeGreaterThan(40);
      for (const proof of article.proofs ?? []) {
        if ("study" in proof) expect(getCaseStudy(proof.study), proof.label).toBeDefined();
        else expect(EXPERIENCE.some((b) => b.id === proof.block), proof.label).toBe(true);
      }
    }
  });

  it("lists Rob's X post as a source for Amulet", () => {
    expect(SOURCES.amulet.map((s) => s.href)).toContain(
      "https://x.com/overcryptocal/status/1613147976087785473",
    );
  });
});

describe("talking videos", () => {
  it("captions every talk in order, without overlaps", async () => {
    const { SPEAKING } = await import("@/lib/site");
    expect(SPEAKING.talks).toHaveLength(2);
    for (const talk of SPEAKING.talks) {
      let last = -1;
      for (const [from, to, text] of talk.cues) {
        expect(from, text).toBeGreaterThan(last);
        expect(to, text).toBeGreaterThan(from);
        expect(text.length).toBeGreaterThan(0);
        last = to;
      }
    }
  });
});

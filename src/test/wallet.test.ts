import { describe, expect, it } from "vitest";

import { ASK, CV_PAGE, STATS } from "@/lib/site";
import { buildCareerMarkdown } from "@/lib/wallet-knowledge.server";
import { buildWalletInstructions, buildWalletKnowledge } from "@/lib/wallet-knowledge.server";

describe("Ask my wallet knowledge", () => {
  const knowledge = buildWalletKnowledge();

  it("states the Hero raise as $30M+ in 12 hours, never $20M", () => {
    expect(knowledge).toContain("$30M+ raised in 12 hours");
    expect(knowledge).not.toContain("$20M");
    expect(STATS.some((s) => s.value === 30 && s.suffix === "M+")).toBe(true);
  });

  it("covers every role, the case studies and how to book a call", () => {
    for (const company of ["RealFi", "KOLZ", "Pondo Protocol", "Amulet / Metarisk", "Swyg"]) {
      expect(knowledge).toContain(`## ${company}`);
    }
    expect(knowledge).toContain("/work/amulet");
    expect(knowledge).toContain("https://calendly.com/rspitzy-c2rz");
  });

  it("names Head of Marketing as the only fitting role, without advertising a job hunt", () => {
    expect(CV_PAGE.openTo).toEqual(["Head of Marketing"]);
    expect(knowledge).toContain(
      "Best fit: Head of Marketing (Making complex financial products simple: stablecoins and RWA, fintech, Web3 and AI)",
    );
    expect(knowledge).not.toContain("any product that needs launching");
    expect(knowledge).toContain("not actively job hunting");
    expect(knowledge).toContain("remote preferred");
  });

  it("lists the three freelance social clients", () => {
    expect(knowledge).toContain("Squirrel Wallet (2025)");
    expect(knowledge).toContain("Peanut.io (2024)");
    expect(knowledge).toContain("Blocklabs (2023–24): Social media for SMOG token and Best Wallet");
  });

  it("tells the assistant to answer only from the facts", () => {
    expect(buildWalletInstructions()).toContain("Answer only from the facts below");
  });

  it("includes Rob's solution-first management style", () => {
    expect(knowledge).toContain("## Management style");
    expect(knowledge).toContain("understand the bottlenecks and hindrances");
  });

  it("includes the RealFi website as his proudest recent win", () => {
    expect(knowledge).toContain("## The win Rob is proudest of, and why");
    expect(knowledge).toContain(
      "Previously, a RealFi website change took three months and a full team",
    );
  });

  it("includes his volatility-tested answer to hiring from outside crypto", () => {
    expect(knowledge).toContain("## Why hire Rob over a marketer from outside crypto");
    expect(knowledge).toContain("more resilient marketing");
  });

  it("keeps his next-project answer relaxed", () => {
    expect(knowledge).toContain("## What Rob is open to next");
    expect(knowledge).toContain("The right project, where I can make a real difference");
  });

  it("tells linked evidence, Rob's CV, recommendations and gaps apart", () => {
    expect(ASK.sourceKinds.map((k) => k.name)).toEqual([
      "Evidence linked",
      "Rob's CV",
      "Recommendation",
      "Not on record",
    ]);
    for (const text of [knowledge, buildCareerMarkdown()]) {
      expect(text).toContain("# How each fact here is sourced");
      for (const k of ASK.sourceKinds) expect(text).toContain(`- ${k.name}: `);
    }
    expect(buildWalletInstructions()).toContain('starts "Based on:"');
  });

  it("names the company beside every headline number, so none reads as another company's", () => {
    for (const text of [knowledge, buildCareerMarkdown(), buildWalletKnowledge("assistant", "es")]) {
      const line = text.split("\n").find((l) => l.startsWith("Headline numbers:")) ?? "";
      const items = line.replace("Headline numbers: ", "").split("; ");
      expect(items).toHaveLength(STATS.length);
      STATS.forEach((s, i) => expect(items[i]).toContain(`(${s.where})`));
    }
  });

  it("never describes a figure as self-reported", () => {
    const shown = [
      knowledge,
      buildCareerMarkdown(),
      ...ASK.sourceKinds.flatMap((k) => [k.short, k.rule]),
    ];
    for (const text of shown) expect(text.toLowerCase()).not.toContain("self-reported");
  });

  it("keeps the CoinDesk Research report in the career file only, with its provenance clear", () => {
    const url = "https://www.coindesk.com/research/usdrf-real-world-yield-enters-the-evm-arena";
    const markdown = buildCareerMarkdown();
    expect(markdown).toContain(`[CoinDesk Research report: USDrf: Real-World Yield Enters the EVM Arena](${url})`);
    expect(markdown).not.toContain("commissioned by RealFi");
    expect(markdown).toContain("not independent editorial coverage");
    expect(markdown).toContain("No claim is made that Rob arranged or secured it");
    expect(buildWalletKnowledge("public")).not.toContain(url);
    expect(buildWalletKnowledge("assistant")).not.toContain(url);
    expect(buildWalletInstructions()).not.toContain(url);
  });
});

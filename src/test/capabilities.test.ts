import { describe, expect, it } from "vitest";

import { ARCHIVE_PROOF, ASK, ASK_YOUR_AI, CAPABILITIES, EXPERIENCE, PROCESS, SITE_URL, STATS } from "@/lib/site";
import { movedTo } from "@/lib/view";
import { buildCareerMarkdown, buildWalletKnowledge } from "@/lib/wallet-knowledge.server";
import { CASE_STUDIES, getCaseStudy } from "@/lib/work";

describe("capability map", () => {
  it("covers GTM, growth, community, partnerships and PR", () => {
    const names = CAPABILITIES.items.map((c) => c.name.toLowerCase()).join(" | ");
    for (const word of ["go-to-market", "growth", "community", "partnerships", "pr"]) {
      expect(names).toContain(word);
    }
  });

  it("sits under Rob's five headings, every capability under one of them", () => {
    expect(CAPABILITIES.groups).toEqual([
      "Marketing leadership",
      "Go-to-market and launches",
      "Growth and commercial measurement",
      "Team and agency leadership",
      "Product, brand and AI execution",
    ]);
    for (const c of CAPABILITIES.items) expect(CAPABILITIES.groups, c.name).toContain(c.group);
    for (const g of CAPABILITIES.groups)
      expect(CAPABILITIES.items.some((c) => c.group === g), g).toBe(true);
    const md = buildCareerMarkdown();
    for (const g of CAPABILITIES.groups) expect(md).toContain(`## ${g}`);
  });

  it("links every capability to a case study or timeline block that exists", () => {
    for (const c of CAPABILITIES.items) {
      expect(c.proofs.length, c.name).toBeGreaterThan(0);
      for (const proof of c.proofs) {
        if ("study" in proof) expect(getCaseStudy(proof.study), proof.label).toBeDefined();
        else
          expect(
            EXPERIENCE.some((b) => b.id === proof.block),
            proof.label,
          ).toBe(true);
      }
    }
  });

  it("has no case study for Best Wallet or Leo Wallet", () => {
    expect(getCaseStudy("best-wallet")).toBeUndefined();
    expect(getCaseStudy("leo-wallet")).toBeUndefined();
  });

  it("lives on the CV page, and old homepage links to it land there", () => {
    expect(movedTo("capabilities", "recruiter")).toEqual({ path: "/cv" });
    expect(movedTo("capabilities", "explore")).toEqual({ path: "/cv" });
  });
});

describe("robspitz.md", () => {
  const file = buildCareerMarkdown();

  it("carries the career, the capabilities and the evidence links", () => {
    expect(file).toContain("## RealFi");
    expect(file).toContain("Go-to-market & launches");
    expect(file).toContain("(https://tokenterminal.com/explorer/projects/realfi)");
    expect(file).toContain("https://calendly.com/rspitzy-c2rz");
  });

  it("leaves out the answers Rob gave only to the site's assistant", () => {
    for (const q of ASK.onRecord) expect(file).not.toContain(q.answer);
    expect(buildWalletKnowledge()).toContain(ASK.onRecord[0]?.answer);
  });

  it("is what the Ask your AI prompt tells an assistant to read", () => {
    expect(ASK_YOUR_AI.prompt).toContain(`${SITE_URL}${ASK_YOUR_AI.path}`);
  });
});

describe("Ask my wallet question chips", () => {
  it("offers the questions Rob asked for", () => {
    expect(ASK.suggestions).toContain("What did Rob achieve at RealFi?");
    expect(ASK.suggestions).toContain("Has he managed teams?");
  });
});

describe("homepage sections each do one job", () => {
  const figures = ["$5.6M", "3,000+", "$30M+", "150k", "$100M", "12-person"];

  it("names the company behind every headline result", () => {
    for (const s of STATS) expect(s.where.length, s.label).toBeGreaterThan(0);
  });

  it("keeps the headline figures out of the work cards, capability links and method links", () => {
    const lines = [
      ...CASE_STUDIES.map((c) => c.cardWork),
      ...CAPABILITIES.items.flatMap((c) => [c.copy, ...c.proofs.map((p) => p.label)]),
      ...PROCESS.steps.flatMap((s) => s.proofs.map((p) => p.label)),
      ...EXPERIENCE.flatMap((b) => (b.scope ? [b.scope] : [])),
    ];
    for (const line of lines) for (const f of figures) expect(line, line).not.toContain(f);
  });

  it("says where each role was done in the short role list", () => {
    for (const b of EXPERIENCE.filter((x) => !x.genesis)) expect(b.scope, b.company).toBeTruthy();
  });
});

describe("more proof from the archive", () => {
  it("links Swyg, KOLZ, Hero and Globatalent to their timeline blocks", () => {
    const companies = ARCHIVE_PROOF.items.map(
      (i) => EXPERIENCE.find((b) => b.id === i.block)?.company,
    );
    expect(companies).toEqual(["Swyg", "KOLZ", "Hero / Raise", "Globatalent"]);
  });

  it("only points at roles that have no case study", () => {
    for (const i of ARCHIVE_PROOF.items)
      expect(EXPERIENCE.find((b) => b.id === i.block)?.study, i.block).toBeUndefined();
  });

  it("repeats figures the role's own block already states", () => {
    const text = (id: string) => {
      const b = EXPERIENCE.find((x) => x.id === id)!;
      return [b.headline, ...b.bullets].join(" ");
    };
    expect(text("005")).toContain("revenue 10x in 3 months");
    expect(text("002")).toContain("TGE in three weeks");
    expect(text("006")).toContain("$30M+ in 12 hours");
    expect(text("007")).toContain("$15M");
    expect(text("007")).toContain("$100M peak market cap");
  });
});

describe("career timeline blocks", () => {
  it("show one short result line when closed", () => {
    for (const b of EXPERIENCE) {
      if (b.genesis) continue;
      expect(b.headline, b.company).toBeTruthy();
      expect(b.headline!.length, b.company).toBeLessThanOrEqual(70);
      expect(b.headline, b.company).not.toMatch(/[.;]\s/);
    }
  });
});

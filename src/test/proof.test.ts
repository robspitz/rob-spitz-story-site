import { describe, expect, it } from "vitest";

import { ABOUT, ASK, CV_PAGE, EXPERIENCE, STATS, statStudy, TESTIMONIALS, type Evidence } from "@/lib/site";
import { recommendationsForBlock, recommendationsForCompany, shuffleTestimonials } from "@/lib/testimonials";
import { buildWalletInstructions, buildWalletKnowledge } from "@/lib/wallet-knowledge.server";
import { CASE_STUDIES, getCaseStudy } from "@/lib/work";

const proofs: Evidence[] = [
  ...STATS.flatMap((s) => (s.proof ? [s.proof] : [])),
  ...EXPERIENCE.flatMap((b) => (b.headlineProof ? [b.headlineProof] : [])),
  ...CASE_STUDIES.flatMap((c) => [...c.results.flatMap((r) => (r.proof ? [r.proof] : []))]),
];

describe("confirmed ticks", () => {
  it("go only on headline numbers that link to evidence", () => {
    expect(STATS.filter((s) => s.proof).map((s) => s.label)).toEqual([
      "raised in 12 hours",
      "deposited in month one",
      "testnet users",
    ]);
    // Every other number still leads somewhere: the page describing the work.
    for (const s of STATS) expect(s.proof ?? s.context, s.label).toBeDefined();
  });

  it("point at a real page: an https link or a case study that exists", () => {
    for (const p of proofs) {
      if ("href" in p) expect(p.href).toMatch(/^https:\/\//);
      else expect(getCaseStudy(p.study), p.label).toBeDefined();
    }
  });

  it("never use DefiLlama for a RealFi figure", () => {
    const realfi = CASE_STUDIES.filter((c) => c.meta.company === "RealFi").flatMap((c) =>
      c.results.flatMap((r) => (r.proof && "href" in r.proof ? [r.proof.href] : [])),
    );
    expect(realfi.length).toBeGreaterThan(0);
    for (const href of realfi) expect(href).toContain("tokenterminal.com");
  });
});

describe("who did what", () => {
  it("is filled in on every case study", () => {
    for (const c of CASE_STUDIES) {
      expect(c.ownership.owned.length, c.slug).toBeGreaterThan(0);
      expect(c.ownership.led.length, c.slug).toBeGreaterThan(0);
    }
  });

  it("states Rob's position at RealFi, Pondo and Amulet", () => {
    expect(getCaseStudy("realfi-launch")?.ownership.context).toContain(
      "an SPO lead I brought in and manage",
    );
    expect(getCaseStudy("pondo")?.ownership.context).toContain("whole marketing function");
    expect(getCaseStudy("amulet")?.ownership.context).toContain("InsurAce hired me first");
  });

  it("keeps RealFi's support team neutral and omits internal restructuring details", () => {
    const text = CASE_STUDIES.filter((c) => c.meta.company === "RealFi")
      .map(
        (c) => `${c.ownership.context} ${c.ownership.owned.join(" ")} ${c.ownership.led.join(" ")}`,
      )
      .join(" ");
    for (const internal of ["Ben", "Patrick", "Nebula", "Ecology", "IOG", "trial"]) {
      expect(text).not.toContain(internal);
    }
  });

  it("credits RealFi's website, token names, testnet campaign and grant to Rob", () => {
    const website = getCaseStudy("realfi-website")?.ownership.owned.join(" ");
    const launch = getCaseStudy("realfi-launch")?.ownership.owned.join(" ");
    expect(website).toContain("USDrf and sUSDrf");
    expect(launch).toContain("3,000+ testnet users");
    expect(launch).toContain("Cardano grant");
  });

  it("keeps the RealFi website case study about the website, not the launch figures", () => {
    const website = getCaseStudy("realfi-website")!;
    const launch = getCaseStudy("realfi-launch")!;
    const text = JSON.stringify(website);
    expect(website.results).toEqual([]);
    for (const figure of ["5.6", "3,000", "3000", "TVL", "testnet"]) expect(text).not.toContain(figure);
    expect(website.ownership.context).not.toBe(launch.ownership.context);
    for (const fact of ["Lovable", "Claude", "Gemini", "Sanity"]) {
      expect(website.ownership.context).toContain(fact);
    }
    expect(website.ownership.productNotes?.join(" ")).toContain("EVM launch");
  });

  it("labels Rosalyn Charlton's recommendation as HeroToken / Raise", () => {
    expect(TESTIMONIALS.find((t) => t.name === "Rosalyn Charlton")?.relation).toContain(
      "HEROTOKEN / RAISE",
    );
  });

  it("says Rob hired half of Amulet's team and led marketing with community contributors", () => {
    const ownership = getCaseStudy("amulet")?.ownership;
    expect(ownership?.owned.join(" ")).toContain("Hired half of the 12+ person team");
    expect(ownership?.led.join(" ")).toContain("open-source community contributors");
  });
});

describe("recommendations", () => {
  it("keeps the full recommendation text available for expansion", () => {
    expect(TESTIMONIALS.some((t) => t.quote.length > 280)).toBe(true);
    expect(TESTIMONIALS.find((t) => t.name === "Rosalyn Charlton")?.quote).toContain(
      "Anyone will be lucky to have you on their team.",
    );
  });
});

describe("Ask my wallet on hard questions", () => {
  const knowledge = buildWalletKnowledge();
  const instructions = buildWalletInstructions();

  it("has Rob's failure answer: 500+ signed up, 15 turned up", () => {
    expect(ASK.onRecord[0]?.answer).toContain("500+ people signed up and only 15 turned up");
    expect(knowledge).toContain("500+ people signed up and only 15 turned up");
  });

  it("gives evidence links beside the numbers that have them", () => {
    expect(knowledge).toContain(
      "$5.6M deposited in month one (RealFi) [evidence: RealFi on Token Terminal, https://tokenterminal.com/explorer/projects/realfi]",
    );
    expect(knowledge).toContain("https://robspitz.com/work/realfi-launch#media");
  });

  it("lists the roles held at the same time", () => {
    expect(knowledge).toContain("# Roles held at the same time");
    expect(knowledge).toContain("- KOLZ (Oct 2024 – Mar 2026): Part-time · alongside Pondo");
  });

  it("tells the assistant to admit gaps, offer a call and never say self-reported", () => {
    expect(instructions).toContain("isn't on record here and suggest booking a call");
    expect(instructions).toContain('Never call a figure "self-reported"');
    expect(knowledge.toLowerCase()).not.toContain("self-reported");
  });
});

describe("dates and facts Rob corrected for the CV", () => {
  const block = (company: string) => EXPERIENCE.find((b) => b.company === company);

  it("starts Hero / Raise in 2018 and marks Globatalent part-time from then", () => {
    expect(block("Hero / Raise")?.dates).toBe("2018 – Mar 2020");
    expect(block("Globatalent")?.dates).toBe("Nov 2017 – Mar 2021");
    expect(block("Globatalent")?.concurrent).toContain("Part-time from 2018");
  });

  it("ends Swyg in Dec 2021 with a one-month overlap with Amulet", () => {
    expect(block("Swyg")?.dates).toBe("Jan 2021 – Dec 2021");
    expect(block("Swyg")?.concurrent).toContain("One-month overlap");
    expect(block("Amulet / Metarisk")?.dates).toBe("Nov 2021 – Oct 2024");
  });

  it("carries no KOLZ testnet claim or presale amount, and no MetaBears number", () => {
    const kolz = block("KOLZ")?.bullets.join(" ") ?? "";
    expect(kolz).not.toMatch(/testnet/i);
    expect(kolz).not.toContain("$5M");
    expect(kolz).toContain("thousands of holders");
    expect(JSON.stringify(EXPERIENCE)).not.toContain("66,666");
  });

  it("ties Pondo's 5x to staked Aleo, not weekly participation", () => {
    const pondo = block("Pondo Protocol")?.bullets.join(" ") ?? "";
    expect(pondo).toContain("Aleo staked into Paleo grew 5x");
    expect(pondo).not.toContain("week-over-week");
  });
});

describe("final-round wording", () => {
  it("says deposited, not TVL, on the RealFi launch case study title", () => {
    expect(getCaseStudy("realfi-launch")?.title).toBe("From testnet to $5.6M deposited in month one");
  });

  it("writes $DGAF.ai in Dan Thomson's recommendation, on the site and in the wallet data", () => {
    const dan = TESTIMONIALS.find((t) => t.name === "Dan Thomson")?.quote ?? "";
    expect(dan).toContain("$DGAF.ai");
    expect(dan.replace("$DGAF.ai", "")).not.toContain("DGAF");
    expect(buildWalletKnowledge()).toContain("$DGAF.ai");
  });

  it("carries Arjun Padmajan's Pondo recommendation into the wallet data", () => {
    const arjun = TESTIMONIALS.find((t) => t.name === "Arjun Padmajan");
    expect(arjun?.relation).toBe("WORKED WITH ROB AT PONDO");
    expect(buildWalletKnowledge()).toContain("Arjun Padmajan, Demox Labs / Pondo");
  });

  it("shows Barbara Spitz's quote last, in the full view only and never in the career data", () => {
    const last = TESTIMONIALS.at(-1);
    expect(last?.name).toBe("Barbara Spitz");
    expect(last?.quote).toBe(
      "I don't understand what Rob does, I ask him but I don't really get it. I like the website though.",
    );
    expect(last?.skim).toBeUndefined();
    expect(TESTIMONIALS.filter((t) => t.personal)).toHaveLength(1);
    expect(buildWalletKnowledge()).not.toContain("Barbara Spitz");
    expect(buildWalletKnowledge("public")).not.toContain("Barbara Spitz");
  });
});

describe("the CV page", () => {
  it("shows the same few headline figures as the homepage, without the testnet users", () => {
    const shown = STATS.filter((s) => s.hero || s.skim).map((s) => s.label);
    expect(shown).toHaveLength(5);
    expect(shown).not.toContain("testnet users");
  });

  it("describes Rob across fintech, Web3 and AI, like the hero line", () => {
    expect(CV_PAGE.summary).toContain("across fintech, Web3 and AI");
    expect(CV_PAGE.summary).not.toContain("Web3 protocols");
    expect(buildWalletInstructions()).not.toContain("9 years in Web3");
  });

  it("gives Nathaniel Dolan the title Rob supplied", () => {
    expect(TESTIMONIALS.find((t) => t.name === "Nathaniel Dolan")?.title).toBe(
      "BDM and Finance Officer",
    );
  });
});

describe("Swyg revenue wording", () => {
  it("says 10x in 3 months and never the $1k to $10k figures", () => {
    const swyg = EXPERIENCE.find((b) => b.company === "Swyg")?.bullets.join(" ") ?? "";
    expect(swyg).toContain("Grew revenue 10x in 3 months");
    expect(swyg).toContain("from 1k to 20k in 3 months");
    for (const text of [swyg, buildWalletKnowledge(), buildWalletKnowledge("public")]) {
      expect(text).not.toContain("$1k");
      expect(text).not.toContain("$10k");
    }
  });
});

describe("wording kept the same everywhere", () => {
  it("says the $5.6M was deposited, and the Amulet team was 12+", () => {
    const realfi = EXPERIENCE.find((b) => b.company === "RealFi");
    expect(realfi?.headline).toBe("$5.6M deposited in the first month after mainnet");
    for (const text of [buildWalletKnowledge(), buildWalletKnowledge("public")]) {
      expect(text).not.toMatch(/\$5\.6M TVL/);
      expect(text).not.toMatch(/\b12 person team/);
      expect(text).toContain("12+ person team");
    }
  });
});

describe("what Rob keeps off the website", () => {
  it("leaves the degree to the downloadable CV", () => {
    for (const text of [ABOUT.facts.join(" "), buildWalletKnowledge(), buildWalletKnowledge("public")]) {
      expect(text).not.toMatch(/Leeds|BA Law/i);
    }
  });

  it("shows recommenders with a short job title, not a LinkedIn headline", () => {
    for (const t of TESTIMONIALS) expect(t.title).not.toContain("|");
  });
});

describe("recommendations in the design", () => {
  it("shuffles the career recommendations and always keeps the family quote last", () => {
    const seen = new Set<string>();
    for (let seed = 1; seed <= 25; seed++) {
      let n = seed;
      const random = () => {
        n = (n * 16807) % 2147483647;
        return n / 2147483647;
      };
      const order = shuffleTestimonials(TESTIMONIALS, random);
      expect(order).toHaveLength(TESTIMONIALS.length);
      expect(new Set(order)).toEqual(new Set(TESTIMONIALS));
      expect(order.at(-1)?.name).toBe("Barbara Spitz");
      seen.add(order.map((t) => t.name).join("|"));
    }
    expect(seen.size).toBeGreaterThan(1);
  });

  it("never shuffles the family quote into the short view's picks", () => {
    const picks = shuffleTestimonials(TESTIMONIALS.filter((t) => t.skim));
    expect(picks.some((t) => t.personal)).toBe(false);
  });

  it("quotes a recommendation only beside a role that exists, never the family quote", () => {
    for (const t of TESTIMONIALS.filter((t) => t.block)) {
      expect(EXPERIENCE.some((b) => b.id === t.block)).toBe(true);
      expect(t.personal).toBeUndefined();
    }
    expect(recommendationsForBlock("003").map((t) => t.name)).toEqual(["Arjun Padmajan"]);
    expect(recommendationsForCompany("Pondo Protocol").map((t) => t.name)).toEqual([
      "Arjun Padmajan",
    ]);
  });
});

describe("company names in the role list", () => {
  it("link to a case study that exists, and only where there is one", () => {
    const linked = EXPERIENCE.filter((b) => b.study);
    expect(linked.map((b) => b.company)).toEqual(["RealFi", "Pondo Protocol", "Amulet / Metarisk"]);
    for (const b of linked) {
      expect(getCaseStudy(b.study ?? "")?.meta.company).toBe(b.company);
    }
  });
});

describe("Results numbers", () => {
  it("open the case study of their work, and only one that exists", () => {
    const targets = Object.fromEntries(STATS.map((s) => [s.label, statStudy(s)]));
    expect(targets["testnet-to-mainnet conversion"]).toBe("amulet");
    expect(targets["community built from zero · 2024 peak"]).toBe("amulet");
    expect(targets["deposited in month one"]).toBe("realfi-launch");
    expect(targets["revenue in 3 months"]).toBeUndefined();
    for (const slug of Object.values(targets)) {
      if (slug) expect(getCaseStudy(slug)).toBeDefined();
    }
  });
});

describe("company logos in the role list", () => {
  it("every role has its logo; the genesis block has none", () => {
    for (const b of EXPERIENCE) {
      if (b.genesis) expect(b.logo).toBeUndefined();
      else expect(b.logo, b.company).toMatch(/company-[a-z-]+\.png$/);
    }
  });
});

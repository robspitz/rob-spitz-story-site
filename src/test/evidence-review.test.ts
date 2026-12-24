import { describe, expect, it } from "vitest";

import { contentFor } from "@/lib/i18n/content";
import { SOURCES } from "@/lib/site";
import { buildWalletKnowledge } from "@/lib/wallet-knowledge.server";
import { getCaseStudy } from "@/lib/work";

describe("curated case-study evidence", () => {
  it("keeps related listings separate from Pondo's growth verification", () => {
    expect(SOURCES.pondo.map((s) => s.href)).toContain("https://aleo.org/post/pndo-token-announcement/");
    expect(SOURCES.pondo.some((s) => s.href.includes("biconomy.zendesk.com"))).toBe(true);
    expect(getCaseStudy("pondo")?.results.every((r) => !r.proof)).toBe(true);
    expect(getCaseStudy("amulet")?.results.every((r) => !r.proof)).toBe(true);
    expect(SOURCES.amulet.map((s) => s.href)).toContain("https://blockonomi.com/amulet/");
  });

  it("carries the official EVM launch into the website and career knowledge in both languages", () => {
    for (const lang of ["en", "es"] as const) {
      const website = contentFor(lang).CASE_STUDIES.find((c) => c.slug === "realfi-website");
      expect(website?.sources?.map((s) => s.href)).toContain("https://realfi.co/blog/realfi-is-live-on-evm");
      expect(website?.results).toEqual([]);
      const text = JSON.stringify(website);
      expect(text).not.toMatch(/ahead of|coming\.|de cara al lanzamiento|Se acerca/);
      expect(buildWalletKnowledge("public", lang)).toContain("https://realfi.co/blog/realfi-is-live-on-evm");
    }
  });

  it("keeps the corrected Pondo and Amulet facts consistent in career knowledge", () => {
    for (const lang of ["en", "es"] as const) {
      const c = contentFor(lang);
      const pondo = c.EXPERIENCE.find((b) => b.id === "003");
      const amulet = c.CASE_STUDIES.find((b) => b.slug === "amulet");
      expect(pondo?.concurrent).toContain(lang === "en" ? "which was part-time" : "que era a tiempo parcial");
      expect(pondo?.bullets.join(" ")).not.toMatch(/TVL|total value locked|valor total bloqueado/);
      expect(amulet?.actions.join(" ")).toContain(lang === "en" ? "43k followers in January 2023" : "43k seguidores en enero de 2023");
      expect(amulet?.results.find((r) => r.value === 150)?.label).toContain("2024");
      expect(c.STATS.find((r) => r.value === 150)?.label).toContain("2024");
      expect(amulet?.summary).toContain("2024");
      for (const audience of ["public", "assistant"] as const) {
        const knowledge = buildWalletKnowledge(audience, lang);
        expect(knowledge).not.toMatch(/80k|80,000|80\.000|TVL 5x/);
        expect(knowledge).toContain(lang === "en" ? "43k followers in January 2023" : "43k seguidores en enero de 2023");
      }
    }
  });

  it("keeps the new RealFi launch detail out of headline results and the website-only study", () => {
    for (const lang of ["en", "es"] as const) {
      const c = contentFor(lang);
      const launch = c.CASE_STUDIES.find((s) => s.slug === "realfi-launch");
      const website = c.CASE_STUDIES.find((s) => s.slug === "realfi-website");
      const actions = launch?.actions.join(" ") ?? "";
      expect(actions).toContain(lang === "en" ? "3,195 activated wallets" : "3.195 wallets activadas");
      expect(actions).toContain("60%");
      expect(actions).toContain("20+");
      expect(actions).toContain(lang === "en" ? "week after the EVM launch" : "semana posterior al lanzamiento en EVM");
      expect(actions).toContain(lang === "en" ? "4.5k to 14k" : "4,5k a 14k");
      expect(actions).toContain(lang === "en" ? "$1M of retail TVL" : "1\u00a0M$ adicional de TVL minorista");
      expect(launch?.results.map((r) => r.value)).toEqual([5.6, 3000]);
      expect(JSON.stringify([website, c.STATS])).not.toContain("retail TVL");
      expect(JSON.stringify([website, c.STATS])).not.toContain("TVL minorista");
      expect(buildWalletKnowledge("public", lang)).toContain(launch?.actions.at(-1));
      expect(actions).not.toContain("Nebula");
    }
  });
});
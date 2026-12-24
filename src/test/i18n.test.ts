import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { CV_FILES, contentFor } from "@/lib/i18n/content";
import { ES } from "@/lib/i18n/es";
import { esFigures, formatFigure } from "@/lib/i18n/figures";
import {
  hasBothLanguages,
  isHomePath,
  langOfPath,
  localize,
  pathInLang,
  siteLinksIn,
  storedLangTarget,
  stripLang,
  translate,
} from "@/lib/i18n/lang";
import { SPANISH_SHARE_IMAGES, caseStudyHead, cvHead } from "@/lib/page-head";
import { formatPot } from "@/lib/goldenballs";
import { MANC_COPY } from "@/lib/manc";
import { ABOUT, TESTIMONIALS } from "@/lib/site";
import { buildCareerMarkdown, buildWalletInstructions } from "@/lib/wallet-knowledge.server";

describe("language of an address", () => {
  it("treats /es and everything under it as Spanish, the rest as English", () => {
    expect(langOfPath("/es")).toBe("es");
    expect(langOfPath("/es/cv")).toBe("es");
    expect(langOfPath("/es/work/amulet")).toBe("es");
    expect(langOfPath("/")).toBe("en");
    expect(langOfPath("/cv")).toBe("en");
    // A page whose name merely starts with "es" is not Spanish.
    expect(langOfPath("/essay")).toBe("en");
  });

  it("gives the homepage, the CV page and case studies a Spanish address", () => {
    expect(pathInLang("/", "es")).toBe("/es");
    expect(pathInLang("/cv", "es")).toBe("/es/cv");
    expect(pathInLang("/work/pondo", "es")).toBe("/es/work/pondo");
    expect(pathInLang("/es/work/pondo", "en")).toBe("/work/pondo");
    expect(pathInLang("/es", "en")).toBe("/");
    expect(stripLang("/es/cv")).toBe("/cv");
    expect(isHomePath("/es")).toBe(true);
    expect(isHomePath("/es/")).toBe(true);
    expect(isHomePath("/cv")).toBe(false);
  });

  it("gives Beyond the CV and the article a Spanish address too", () => {
    expect(pathInLang("/beyond-the-cv", "es")).toBe("/es/beyond-the-cv");
    expect(pathInLang("/thinking/why-launches-fade", "es")).toBe("/es/thinking/why-launches-fade");
    expect(pathInLang("/es/thinking/why-launches-fade", "en")).toBe("/thinking/why-launches-fade");
  });

  it("sends a page with no Spanish version to the Spanish homepage", () => {
    expect(hasBothLanguages("/somewhere-else")).toBe(false);
    expect(pathInLang("/somewhere-else", "es")).toBe("/es");
  });

  it("moves a visitor who picked Spanish to the Spanish page, and nobody else", () => {
    expect(storedLangTarget("/cv", "es")).toBe("/es/cv");
    expect(storedLangTarget("/", "es")).toBe("/es");
    expect(storedLangTarget("/cv", "en")).toBeUndefined();
    expect(storedLangTarget("/cv", undefined)).toBeUndefined();
    expect(storedLangTarget("/beyond-the-cv", "es")).toBe("/es/beyond-the-cv");
    // A Spanish address is shown as asked for, and English-only pages stay where they are.
    expect(storedLangTarget("/es/cv", "en")).toBeUndefined();
    expect(storedLangTarget("/somewhere-else", "es")).toBeUndefined();
  });
});

/** Every string anywhere inside a piece of content. */
function strings(value: unknown, out = new Set<string>()): Set<string> {
  if (typeof value === "string") out.add(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

describe("Spanish wording", () => {
  const en = contentFor("en");
  const es = contentFor("es");

  it("has no entry left over from wording that has since changed", () => {
    // Each key must still be a line of the English content, or appear in a component or route.
    const content = strings([en, TESTIMONIALS]);
    const dirs = ["src/components/site", "src/routes", "src/routes/api", "src/lib"];
    const code = dirs
      .flatMap((dir) =>
        readdirSync(dir)
          .filter((f) => /\.tsx?$/.test(f) && f !== "es.ts")
          .map((f) => readFileSync(join(dir, f), "utf8")),
      )
      .join("\n");
    const stale = Object.keys(ES).filter((key) => !content.has(key) && !code.includes(key));
    expect(stale).toEqual([]);
  });

  it("translates every line a visitor reads in the results, roles, method and case studies", () => {
    const mustTranslate = [
      ...en.STATS.map((s) => s.label),
      ...en.EXPERIENCE.flatMap((b) => [...b.bullets, b.headline ?? "", b.scope ?? ""]),
      ...en.PROCESS.steps.flatMap((s) => [s.title, s.copy]),
      ...en.CAPABILITIES.groups,
      ...en.CAPABILITIES.items.flatMap((c) => [c.name, c.copy]),
      ...en.CASE_STUDIES.flatMap((c) => [
        c.title,
        c.cardWork,
        c.summary,
        c.challenge,
        c.seo.title,
        c.seo.description,
        c.ownership.context,
        ...c.ownership.owned,
        ...c.ownership.led,
        ...(c.ownership.productNotes ?? []),
        ...c.actions,
        ...c.results.map((r) => r.label),
      ]),
      en.HOME_SECTIONS.heroSub,
      en.CV_PAGE.summary,
      en.CONTACT.heading,
      en.ASK.heading,
      ABOUT.citizenship,
    ].filter(Boolean);
    expect(mustTranslate.filter((line) => !(line in ES))).toEqual([]);
  });

  it("keeps every figure, company name, link and block id exactly as in English", () => {
    expect(es.STATS.map((s) => [s.value, s.prefix, s.suffix, s.where])).toEqual(
      en.STATS.map((s) => [s.value, s.prefix, s.suffix, s.where]),
    );
    // Job titles stay as held; only the "Before Web3" block, a description, is reworded.
    const held = (blocks: typeof en.EXPERIENCE) =>
      blocks.filter((b) => !b.genesis).map((b) => [b.id, b.company, b.study, b.title]);
    expect(held(es.EXPERIENCE)).toEqual(held(en.EXPERIENCE));
    expect(es.EXPERIENCE.map((b) => b.id)).toEqual(en.EXPERIENCE.map((b) => b.id));
    expect(es.CASE_STUDIES.map((c) => [c.slug, c.meta.company, c.shareImage])).toEqual(
      en.CASE_STUDIES.map((c) => [c.slug, c.meta.company, c.shareImage]),
    );
    // Every number written in an English line appears in its Spanish line too.
    for (const [english, spanish] of Object.entries(ES)) {
      for (const figure of english.match(/\$?\d[\d,.]*(?:[kKMx%+]+)?/g) ?? []) {
        expect(spanish, english).toContain(figure.replace(/[.,]$/, ""));
      }
    }
  });

  it("leaves recommendation quotes and names in their original English", () => {
    for (const t of TESTIMONIALS) {
      expect(translate(t.quote, "es")).toBe(t.quote);
      expect(translate(t.name, "es")).toBe(t.name);
    }
  });

  it("never rewords Manc mode: no Manc line has a Spanish entry", () => {
    expect(Object.values(MANC_COPY).filter((manc) => manc in ES)).toEqual([]);
  });

  it("returns English untouched and changes only lines the dictionary knows", () => {
    expect(localize(en.STATS, "en")).toBe(en.STATS);
    expect(translate("Download CV", "en")).toBe("Download CV");
    expect(translate("Download CV", "es")).toBe("Descargar CV");
    expect(translate("RealFi", "es")).toBe("RealFi");
  });

  it("offers a CV in each language", () => {
    expect(CV_FILES.en.url).toMatch(/rob-spitz-cv-v\d+\.pdf$/);
    expect(CV_FILES.es.url).toMatch(/rob-spitz-cv-es-v\d+\.pdf$/);
    expect(CV_FILES.es.filename).not.toBe(CV_FILES.en.filename);
  });
});

describe("EU citizenship", () => {
  it("is stated as a plain fact in the career file and the assistant's facts", () => {
    expect(ABOUT.citizenship).toBe("Austrian citizen (EU)");
    for (const text of [buildCareerMarkdown(), buildWalletInstructions()]) {
      expect(text).toContain("Austrian citizen (EU)");
      expect(text).toContain("without a visa");
    }
  });

  it("is never worded as availability or job seeking", () => {
    expect(`${ABOUT.location} ${ABOUT.citizenship}`).not.toMatch(/available|open to|looking|seeking/i);
  });
});

describe("Ask my wallet in Spanish", () => {
  it("answers in Spain Spanish from a Spanish page, with the same four kinds of source", () => {
    const es = buildWalletInstructions("es");
    expect(es).toContain("answer in Spanish");
    expect(es).toContain("castellano");
    for (const kind of ["Prueba enlazada", "CV de Rob", "Recomendación", "Sin constancia"]) {
      expect(es).toContain(kind);
    }
    // Figures keep their value and take Spanish notation.
    expect(es).toContain('"$5.6M" becomes "5,6 M$"');
    expect(es).toContain('"$30M+" becomes "más de 30 M$"');
    // On a Spanish page the facts are the site's own Spanish wording, with links to the
    // Spanish pages; the evidence behind them is the same.
    const facts = (text: string) => text.slice(text.indexOf("\nFacts:"));
    const en = facts(buildWalletInstructions("en"));
    const spanish = facts(es);
    expect(spanish).toContain("https://robspitz.com/es/work/amulet");
    expect(spanish).toContain("https://robspitz.com/es/thinking/why-launches-fade");
    expect(spanish).not.toMatch(/robspitz\.com\/(work|thinking)\//);
    expect(spanish).toContain("depositados en el primer mes");
    expect(spanish).toContain(`5,6\u00a0M$`);
    expect(en).not.toContain("/es/work/");
    const evidence = (text: string) =>
      [...text.matchAll(/\[evidence: [^\]]*?(https?:\/\/(?!robspitz\.com)[^\]\s]+)\]/g)].map((m) => m[1]).sort();
    expect(evidence(spanish)).toEqual(evidence(en));
    expect(evidence(en).length).toBeGreaterThan(0);
    // Recommendations stay in their original English.
    for (const t of TESTIMONIALS.filter((x) => !x.personal).slice(0, 2)) {
      expect(spanish).toContain(t.quote.replace(/\s+/g, " "));
    }
  });
});

describe("Spanish stage 2: Beyond the CV, the article and the games", () => {
  const en = contentFor("en");
  const es = contentFor("es");

  it("translates every line of the page, the article and the games a visitor reads", () => {
    const B = en.BEYOND;
    const must = [
      B.meta.title,
      B.meta.description,
      ...B.hero.lines,
      B.hero.copy,
      ...Object.values(B.chapters.teasers),
      ...B.manchester.paragraphs,
      ...B.manchester.oneLove.paragraphs,
      ...B.manchester.rules.items,
      ...B.test.questions.flatMap((q) => [q.topic, q.prompt, q.right, q.wrong, q.a.alt, q.b.alt, q.a.credit, q.b.credit]),
      ...B.test.verdicts.flatMap((v) => [v.title, v.line]),
      ...B.manual.entries.flatMap((e) => [e.title, e.body]),
      ...B.family.chapters.flatMap((c) => [...c.paragraphs, ...c.photos.flatMap((p) => [p.alt, p.caption])]),
      ...B.family.archive.photos.flatMap((p) => [p.alt, p.caption]),
      ...B.family.kept.items,
      ...B.obsessions.notes.flatMap((n) => [n.title, n.text]),
      ...B.unexpected.stories.flatMap((x) => [x.title, x.teaser, ...x.body]),
      ...B.unexpected.seenIn.items.map((i) => i.caption),
      ...B.closing.paragraphs,
      ...en.OFF_CHAIN.cards.flatMap((card) => [card.line]),
      ...en.ARTICLES.flatMap((a) => [a.title, a.description, a.takeaway, ...a.body.map((b) => (typeof b === "string" ? b : b.heading))]),
      en.LAUNCH_RUNNER.how,
      en.LAUNCH_DAY.intro,
      ...Object.values(en.LAUNCH_DAY.moves).flatMap((m) => [m.name === "Side event" ? "" : m.name, m.line]),
      ...Object.values(en.LAUNCH_DAY.events),
      ...Object.values(en.LAUNCH_DAY.takes).flatMap((x) => [x.lead, x.quote]),
      en.GOLDENBALLS.intro,
      ...en.GOLDENBALLS.bluffs,
      ...Object.values(en.GOLDENBALLS.reactions).flat(),
      ...en.SPEAKING.talks.flatMap((talk) => talk.cues.map((cue) => cue[2])),
    ].filter(Boolean);
    expect(must.filter((line) => !(line in ES))).toEqual([]);
  });

  it("puts only Rob's own published words in his mouth in the Spanish Launch Day", () => {
    const published = [
      ...es.PROCESS.steps.map((s) => s.copy),
      ...es.ASK.onRecord.map((q) => q.answer),
    ];
    const quotes = [...Object.values(es.LAUNCH_DAY.takes), es.LAUNCH_DAY.closing].map((x) => x.quote);
    for (const quote of quotes) {
      expect(published.some((text) => text.includes(quote)), quote).toBe(true);
    }
  });

  it("keeps names, addresses, ids and pictures of the family story and the test unchanged", () => {
    const ids = (b: typeof en.BEYOND) => [
      ...b.family.chapters.flatMap((c) => [c.id, ...c.photos.map((p) => `${p.id}:${p.image.width}`)]),
      ...b.test.questions.map((q) => [q.id, q.correct, q.a.name].join()),
      ...b.test.verdicts.map((v) => `${v.slug}:${v.min}`),
      ...b.unexpected.seenIn.items.map((i) => `${i.outlet}:${i.href}`),
      b.family.source.href,
    ];
    expect(ids(es.BEYOND)).toEqual(ids(en.BEYOND));
    // The family story names the same people, places and years in both languages.
    const family = (b: typeof en.BEYOND) => b.family.chapters.flatMap((c) => c.paragraphs).join(" ");
    for (const fact of ["Lotte", "Dezso", "1938", "Kamilla Breuer", "1942", "Theresienstadt", "Auschwitz", "Michael Etherton", "Mosaic Voices", "Letter to Kamilla", "Joyce", "Raphael Dean", "1946", "Heywood Street", "RAF"]) {
      expect(family(en.BEYOND)).toContain(fact);
      expect(family(es.BEYOND)).toContain(fact);
    }
  });

  it("writes pots and scores the Spanish way in the games", () => {
    expect(formatPot(6200, "es")).toBe("6.200\u00a0£");
    expect(formatPot(6200)).toBe("£6,200");
    expect(esFigures("2.9K likes")).toBe("2,9K likes");
    expect(esFigures("53.48°N")).toBe("53.48°N");
  });
});

describe("Ask my wallet links on Spanish pages", () => {
  const site = "https://robspitz.com";

  it("points case-study and CV links at their Spanish pages, and nothing else", () => {
    expect(siteLinksIn(`[caso](${site}/work/realfi-launch#media)`, "es", site)).toBe(
      `[caso](${site}/es/work/realfi-launch#media)`,
    );
    expect(siteLinksIn(`${site}/cv`, "es", site)).toBe(`${site}/es/cv`);
    expect(siteLinksIn(`${site}/?view=explore#block-006`, "es", site)).toBe(
      `${site}/es?view=explore#block-006`,
    );
    expect(siteLinksIn(`${site}/thinking/why-launches-fade`, "es", site)).toBe(
      `${site}/es/thinking/why-launches-fade`,
    );
    expect(siteLinksIn(`${site}/beyond-the-cv`, "es", site)).toBe(`${site}/es/beyond-the-cv`);
    for (const kept of [`${site}/robspitz.md`, "https://tokenterminal.com/explorer/projects/realfi", `${site}/es/work/amulet`]) {
      expect(siteLinksIn(kept, "es", site)).toBe(kept);
    }
    expect(siteLinksIn(`${site}/work/amulet`, "en", site)).toBe(`${site}/work/amulet`);
  });
});

describe("Spanish link previews", () => {
  it("gives the CV page and every case study a Spanish title and a Spanish image", () => {
    const meta = (head: { meta: Record<string, string | undefined>[] }, key: string) =>
      head.meta.find((m) => m["property"] === key)?.["content"];
    expect(meta(cvHead("es", "https://x"), "og:image")).toMatch(/share-cv-es\.jpg$/);
    expect(meta(cvHead("en", "https://x"), "og:image")).not.toMatch(/-es\.jpg$/);
    const en = contentFor("en").CASE_STUDIES;
    contentFor("es").CASE_STUDIES.forEach((study, i) => {
      const head = caseStudyHead("es", "https://x", study);
      expect(meta(head, "og:image")).toBe(`https://x${SPANISH_SHARE_IMAGES[study.slug]}`);
      expect(meta(head, "og:image")).toMatch(/-es(?:-v\d+)?\.jpg$/);
      expect(meta(head, "og:title")).not.toBe(`${en[i]?.seo.title} – Rob Spitz`);
      expect(meta(caseStudyHead("en", "https://x", en[i]!), "og:image")).toBe(
        `https://x${en[i]?.shareImage}`,
      );
    });
  });
});

describe("Spanish number format", () => {
  const nbsp = "\u00a0";

  it("writes dollar amounts and thousands the Spanish way, as Rob asked", () => {
    expect(esFigures("$5.6M")).toBe(`5,6${nbsp}M$`);
    expect(esFigures("150,000+")).toBe("150.000+");
    expect(esFigures("3,000+")).toBe("3.000+");
    // Rob's choice: a dollar amount with a plus is spelt out, capitalised where a sentence opens.
    expect(esFigures("$30M+ raised")).toBe(`Más de 30${nbsp}M$ raised`);
    expect(esFigures("which raised $30M+ in 12 hours")).toBe(`which raised más de 30${nbsp}M$ in 12 hours`);
    expect(esFigures("and AI. $30M+ raised")).toBe(`and AI. Más de 30${nbsp}M$ raised`);
    expect(formatFigure("es", 30, 0, "$", "M+")).toBe(`Más de 30${nbsp}M$`);
    expect(formatFigure("en", 30, 0, "$", "M+")).toBe("$30M+");
    expect(esFigures("a $0.45 CPC")).toBe(`a 0,45${nbsp}$ CPC`);
    expect(esFigures("a target of 2,000, with 23,591 excluded")).toBe(
      "a target of 2.000, with 23.591 excluded",
    );
  });

  it("leaves token tickers, multiples, percentages and years alone", () => {
    for (const text of ["$KOLZ presale", "10x in 3 months", "86%", "150k+", "2021–2024", "0:42"]) {
      expect(esFigures(text)).toBe(text);
    }
  });

  it("shows Spanish notation on Spanish pages and English notation on English ones", () => {
    expect(formatFigure("es", 5.6, 1, "$", "M")).toBe(`5,6${nbsp}M$`);
    expect(formatFigure("es", 3000, 0, "", "+")).toBe("3.000+");
    expect(formatFigure("en", 5.6, 1, "$", "M")).toBe("$5.6M");
    expect(formatFigure("en", 3000, 0, "", "+")).toBe("3,000+");
    expect(translate("$30M+ raised in 12 hours", "es")).toBe(`Más de 30${nbsp}M$ recaudados en 12 horas`);
    expect(translate("$30M+ raised in 12 hours", "en")).toBe("$30M+ raised in 12 hours");
  });

  it("leaves no English-notation figure anywhere in the Spanish content", () => {
    const left = [...strings(contentFor("es"))].filter(
      (line) => !/^(https?:|\/)/.test(line) && /\$\d|\d,\d{3}/.test(line),
    );
    expect(left).toEqual([]);
  });
});

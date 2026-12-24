import { describe, expect, it } from "vitest";

import { BEYOND } from "@/lib/beyond";
import { contentFor } from "@/lib/i18n/content";
import { IMAGES } from "@/lib/images";
import { isCorrect, scoreTest, verdictFor, type TestChoice } from "@/lib/manchester-test";
import { MANC_COPY, toManc } from "@/lib/manc";
import {
  ASK,
  CONTACT,
  EXPERIENCE_HEADING,
  HOME_SECTIONS,
  NAV_SECTIONS,
  PROCESS,
  SITE_VIEWS,
  SPEAKING,
  STATS,
  TESTIMONIALS,
} from "@/lib/site";
import { parseWeather } from "@/lib/weather";

const { questions, verdicts } = BEYOND.test;
const right = questions.map((q) => q.correct);
const wrong = right.map((c): TestChoice => (c === "a" ? "b" : "a"));
const mix = (n: number) => right.map((c, i) => (i < n ? c : wrong[i]!));

describe("The Manchester Test", () => {
  it("has five questions and Manchester is always the answer", () => {
    expect(questions).toHaveLength(5);
    const picks = questions.map((q) => q[q.correct].name);
    expect(picks).toEqual([
      "Take That",
      "Altrincham FC",
      "Oliver Norwood",
      "L.S. Lowry",
      "Emmeline Pankhurst",
    ]);
  });

  it("scores one point per predetermined answer", () => {
    expect(scoreTest(questions, right)).toBe(5);
    expect(scoreTest(questions, wrong)).toBe(0);
    expect(scoreTest(questions, mix(3))).toBe(3);
    expect(isCorrect(questions[0]!, "a")).toBe(false);
  });

  it("gives every verdict its own share link and preview picture", () => {
    expect(new Set(verdicts.map((v) => v.slug)).size).toBe(verdicts.length);
    expect(new Set(verdicts.map((v) => v.shareImage)).size).toBe(verdicts.length);
    expect(verdictFor(5, verdicts).slug).toBe("proper");
  });

  it("gives the verdict Rob set for each score", () => {
    const title = (n: number) => verdictFor(n, verdicts).title;
    expect(title(5)).toBe("PROPER MANCUNIAN");
    expect(title(4)).toBe("HONORARY MANCUNIAN");
    expect(title(3)).toBe("MANCUNIAN BY ASSOCIATION");
    expect(title(2)).toBe("MANCUNIAN BY ASSOCIATION");
    expect(title(1)).toBe("TOURIST");
    expect(title(0)).toBe("TOURIST");
  });
});

describe("Beyond the CV content Rob approved", () => {
  it("excludes both removed Amulet artworks from the collection and case study in both languages", () => {
    for (const lang of ["en", "es"] as const) {
      const content = contentFor(lang);
      const collection = content.OFF_CHAIN.nfts.items;
      expect(collection.map((item) => item.id)).toEqual([
        "metabear-samurai", "metabear-unicorn", "metabear-mage", "dog", "visor",
      ]);
      const study = content.CASE_STUDIES.find((item) => item.slug === "amulet");
      expect(study?.nfts?.items).toHaveLength(3);
      const images = [...collection.map((item) => item.image), ...(study?.nfts?.items.map((item) => item.set) ?? [])];
      expect(images).not.toContainEqual(IMAGES.amuletCommunityNft);
      expect(images).not.toContainEqual(IMAGES.amuletNft);
    }
  });

  it("keeps four Manchester rules and four manual entries", () => {
    expect(BEYOND.manchester.rules.items).toEqual([
      "A bread roll is a barm.",
      "Your evening meal is tea.",
      "Always carry a brolly. Never use it.",
      "Being rude is a sign of affection.",
    ]);
    expect(BEYOND.manual.entries.map((e) => e.title)).toEqual([
      "What you can expect",
      "How I approach problems",
      "How I lead",
      "What I'm working on",
    ]);
  });

  it("links every As seen in outlet to its article with a named logo, never to an X profile", () => {
    const { items } = BEYOND.unexpected.seenIn;
    expect(items.map((i) => i.outlet)).toEqual(["NME", "LBC", "Curly Tales", "Delfi", "Tribuna"]);
    for (const item of items) {
      expect(item.href).toMatch(/^https:\/\//);
      expect(item.href).not.toMatch(/x\.com|twitter\.com/);
      expect(item.logo.url.length).toBeGreaterThan(0);
    }
  });
});

describe("weather switch", () => {
  it("is sunny unless Manchester was chosen", () => {
    expect(parseWeather("manchester")).toBe("manchester");
    expect(parseWeather(null)).toBe("barcelona");
    expect(parseWeather("liverpool")).toBe("barcelona");
  });
});

describe("Manc mode", () => {
  const strings = new Set<string>();
  const collect = (value: unknown) => {
    if (typeof value === "string") strings.add(value);
    else if (value && typeof value === "object") Object.values(value).forEach(collect);
  };
  collect(BEYOND);
  NAV_SECTIONS.forEach((s) => strings.add(s.label));
  collect([HOME_SECTIONS, SITE_VIEWS.summary, CONTACT, EXPERIENCE_HEADING]);
  [PROCESS.heading, PROCESS.intro, SPEAKING.heading, ASK.heading].forEach((s) => strings.add(s));

  it("only rewords lines that exist on the site", () => {
    const stale = Object.keys(MANC_COPY).filter((k) => !strings.has(k));
    expect(stale).toEqual([]);
  });

  it("rewords the homepage but never its figures or recommendations", () => {
    expect(toManc(HOME_SECTIONS.resultsHeading, true)).not.toBe(HOME_SECTIONS.resultsHeading);
    expect(toManc(CONTACT.heading, true)).toBe("Let's build summat.");
    for (const s of STATS) expect(toManc(s.label, true)).toBe(s.label);
    for (const q of TESTIMONIALS) expect(toManc(q.quote, true)).toBe(q.quote);
  });

  it("is reversible and leaves the family story exactly as written", () => {
    expect(toManc("With opinions.", true)).toBe("With plenty to say.");
    expect(toManc("With opinions.", false)).toBe("With opinions.");
    const family = new Set<string>();
    const gather = (value: unknown) => {
      if (typeof value === "string") family.add(value);
      else if (value && typeof value === "object") Object.values(value).forEach(gather);
    };
    gather(BEYOND.family);
    expect(Object.keys(MANC_COPY).filter((k) => family.has(k))).toEqual([]);
  });
});

describe("stories on Beyond the CV", () => {
  const stories = BEYOND.unexpected.stories;

  it("every story has a picture, and none starts open", () => {
    for (const s of stories) {
      expect(s.photo, s.id).toBeDefined();
      expect("open" in s, s.id).toBe(false);
    }
  });

  it("credits the Tel Aviv picture to its photographer and licence", () => {
    const photo = stories.find((s) => s.id === "abroad")?.photo;
    expect(photo?.credit?.text).toContain("CC BY-SA 2.0");
    expect(photo?.credit?.text).toContain("FLASHPACKER TRAVELGUIDE");
    expect(photo?.credit?.href).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  });
});

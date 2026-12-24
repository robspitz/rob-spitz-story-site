// The site's content in each language: the English originals from site.ts and work.ts, and a
// Spanish copy built from the dictionary the first time a Spanish page asks for it.
import cvEs from "@/assets/rob-spitz-cv-es-v5.pdf.asset.json";
import portfolioEs from "@/assets/rob-spitz-portfolio-es-v2.pdf.asset.json";
import portfolioEn from "@/assets/rob-spitz-portfolio-v2.pdf.asset.json";

import {
  ABOUT,
  ARCHIVE_PROOF,
  ASK,
  ASK_YOUR_AI,
  CAPABILITIES,
  COMMAND_BAR,
  COMPANIES,
  CONTACT,
  CV_FILENAME,
  CV_PAGE,
  CV_URL,
  EXPERIENCE,
  EXPERIENCE_HEADING,
  FREELANCE,
  GOLDENBALLS,
  HERO_PANEL,
  HERO_REEL,
  HOME_SECTIONS,
  LAUNCH_DAY,
  LAUNCH_RUNNER,
  NAV_SECTIONS,
  OFF_CHAIN,
  PROCESS,
  SITE_VIEWS,
  SPEAKING,
  STATS,
} from "../site";
import { BEYOND } from "../beyond";
import { ARTICLES } from "../thinking";
import { CASE_STUDIES } from "../work";
import { localize, type Lang } from "./lang";

const EN = {
  ABOUT,
  ARCHIVE_PROOF,
  ARTICLES,
  BEYOND,
  GOLDENBALLS,
  LAUNCH_DAY,
  LAUNCH_RUNNER,
  OFF_CHAIN,
  ASK,
  ASK_YOUR_AI,
  CAPABILITIES,
  CASE_STUDIES,
  COMMAND_BAR,
  COMPANIES,
  CONTACT,
  CV_PAGE,
  EXPERIENCE,
  EXPERIENCE_HEADING,
  FREELANCE,
  HERO_PANEL,
  HERO_REEL,
  HOME_SECTIONS,
  NAV_SECTIONS,
  PROCESS,
  SITE_VIEWS,
  SPEAKING,
  STATS,
};

export type SiteContent = typeof EN;

let es: SiteContent | undefined;

/** Everything the pages show, in the language asked for. */
export function contentFor(lang: Lang): SiteContent {
  if (lang === "en") return EN;
  es ??= localize(EN, "es");
  return es;
}

/** The downloadable CV in each language. A null URL means the button leads to Contact. */
export const CV_FILES: Record<Lang, { url: string | null; filename: string; label: string }> = {
  en: { url: CV_URL, filename: CV_FILENAME, label: "English" },
  es: { url: cvEs.url, filename: "Rob-Spitz-CV-ES.pdf", label: "Español" },
};

/** The downloadable portfolio (PDF) in each language, built by `scripts/portfolio`. */
export const PORTFOLIO_FILES: Record<Lang, { url: string; filename: string }> = {
  en: { url: portfolioEn.url, filename: "Rob-Spitz-Portfolio.pdf" },
  es: { url: portfolioEs.url, filename: "Rob-Spitz-Portfolio-ES.pdf" },
};

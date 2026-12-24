// The site's two languages. Spanish pages live under /es; everything else is English.
import { ES } from "./es";
import { esFigures } from "./figures";

export type Lang = "en" | "es";

/** The language a path is in: "/es" and anything under it is Spanish. */
export function langOfPath(pathname: string): Lang {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/** The path without its language prefix: "/es/cv" becomes "/cv", "/es" becomes "/". */
export function stripLang(pathname: string): string {
  if (langOfPath(pathname) === "en") return pathname;
  return pathname.slice(3) || "/";
}

/** True for the homepage in either language. */
export function isHomePath(pathname: string): boolean {
  return stripLang(pathname.replace(/\/+$/, "") || "/") === "/";
}

/**
 * Pages that exist in both languages: the homepage, the CV page, Beyond the CV, each case study
 * and each article.
 */
export function hasBothLanguages(pathname: string): boolean {
  const path = stripLang(pathname.replace(/\/+$/, "") || "/");
  return (
    path === "/" ||
    path === "/cv" ||
    path === "/beyond-the-cv" ||
    /^\/(work|thinking)\/[^/]+$/.test(path)
  );
}

/**
 * The same page in the other language. A page that only exists in English leads to the
 * Spanish homepage instead.
 */
export function pathInLang(pathname: string, lang: Lang): string {
  const path = stripLang(pathname.replace(/\/+$/, "") || "/");
  if (lang === "en") return path;
  if (!hasBothLanguages(pathname)) return "/es";
  return path === "/" ? "/es" : `/es${path}`;
}

/** Route paths per language, for links between the pages that exist in both. */
export const LANG_PATHS = {
  en: {
    home: "/",
    cv: "/cv",
    study: "/work/$slug",
    beyond: "/beyond-the-cv",
    article: "/thinking/$slug",
  },
  es: {
    home: "/es",
    cv: "/es/cv",
    study: "/es/work/$slug",
    beyond: "/es/beyond-the-cv",
    article: "/es/thinking/$slug",
  },
} as const;

/**
 * The dictionary as visitors read it: its figures are written in English notation in es.ts,
 * beside the English line they come from, and put into Spanish notation here.
 */
const ES_SHOWN: Record<string, string> = Object.fromEntries(
  Object.entries(ES).map(([english, spanish]) => [english, esFigures(spanish)]),
);

/** The Spanish wording of a line, when the dictionary has one. English is returned as written. */
export function translate(text: string, lang: Lang): string {
  return lang === "es" ? (ES_SHOWN[text] ?? text) : text;
}

/**
 * A copy of a piece of site content with every line the dictionary knows put into Spanish.
 * Figures, names, links and anything without an entry stay exactly as they are.
 */
export function localize<T>(value: T, lang: Lang): T {
  if (lang === "en") return value;
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return ES_SHOWN[v] ?? v;
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype) {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    }
    return v;
  };
  return walk(value) as T;
}

/**
 * Links to this site's own pages inside a piece of text, pointed at the Spanish version of
 * each page (case studies, articles, the CV page, Beyond the CV and homepage sections). Other links are left as written.
 */
export function siteLinksIn(text: string, lang: Lang, siteUrl: string): string {
  if (lang === "en") return text;
  const site = siteUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text
    .replace(new RegExp(`${site}/(work/|thinking/|beyond-the-cv(?![\\w-])|cv(?![\\w-]))`, "g"), `${siteUrl}/es/$1`)
    .replace(new RegExp(`${site}/(?=[?#])`, "g"), `${siteUrl}/es`);
}

/** Local storage key remembering the language a visitor picked with the switch. */
export const LANG_STORAGE_KEY = "rob:lang";

export function parseLang(raw: unknown): Lang | undefined {
  return raw === "en" || raw === "es" ? raw : undefined;
}

/** The language the visitor picked on an earlier visit, if any. Browser only. */
export function readStoredLang(): Lang | undefined {
  try {
    return parseLang(window.localStorage.getItem(LANG_STORAGE_KEY));
  } catch {
    return undefined;
  }
}

/** Remember an explicit choice of language. Browser only. */
export function rememberLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Storage can be blocked; the choice still holds through the address.
  }
}

/**
 * Where a visitor who picked Spanish earlier should be sent from an English page that has a
 * Spanish version. A Spanish address is always shown as asked for, whatever was picked.
 */
export function storedLangTarget(pathname: string, stored: Lang | undefined): string | undefined {
  if (stored !== "es" || langOfPath(pathname) === "es" || !hasBothLanguages(pathname)) {
    return undefined;
  }
  return pathInLang(pathname, "es");
}

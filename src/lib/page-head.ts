// Head tags for the pages that exist in English and Spanish, so both versions of a page are
// built the same way and each names the other for search engines (hreflang).
import shareBeyondEs from "@/assets/share/share-beyond-the-cv-es.jpg.asset.json";
import shareBeyond from "@/assets/share/share-beyond-the-cv.jpg.asset.json";
import shareCvEs from "@/assets/share/share-cv-es.jpg.asset.json";
import shareCv from "@/assets/share/share-cv-v2.jpg.asset.json";
import shareAssociationEs from "@/assets/share/share-manchester-test-association-es.jpg.asset.json";
import shareHonoraryEs from "@/assets/share/share-manchester-test-honorary-es.jpg.asset.json";
import shareProperEs from "@/assets/share/share-manchester-test-proper-es.jpg.asset.json";
import shareTouristEs from "@/assets/share/share-manchester-test-tourist-es.jpg.asset.json";
import shareWholeDepartmentEs from "@/assets/share/share-thinking-whole-marketing-department-es.jpg.asset.json";
import shareWrongPropositionEs from "@/assets/share/share-thinking-wrong-proposition-es.jpg.asset.json";
import shareArticleEs from "@/assets/share/share-thinking-why-launches-fade-es.jpg.asset.json";
import shareAmuletEs from "@/assets/share/share-work-amulet-es-v2.jpg.asset.json";
import sharePondoEs from "@/assets/share/share-work-pondo-es.jpg.asset.json";
import shareRealfiLaunchEs from "@/assets/share/share-work-realfi-launch-es.jpg.asset.json";
import shareRealfiWebsiteEs from "@/assets/share/share-work-realfi-website-es.jpg.asset.json";
import shareHome from "@/assets/rob-spitz-share-v3.jpg.asset.json";

import { contentFor } from "./i18n/content";
import { translate, type Lang } from "./i18n/lang";
import { IMAGES, srcSet } from "./images";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, SOCIAL_LINKS } from "./site";
import type { Article } from "./thinking";
import type { CaseStudy } from "./work";

export const CV_TITLE = "Rob Spitz CV – Head of Marketing, launches and go-to-market";
export const CV_DESCRIPTION =
  "CV summary for Rob Spitz, Head of Marketing in Barcelona: launch results, recent roles across fintech, Web3 and AI, what he covers, and a link to book a call.";

/**
 * Spanish link-preview images, by case-study slug, article slug or Manchester Test verdict slug:
 * the English image with its words set again in Spanish (scripts/share/build_es.py). A changed
 * Spanish title means a remade image.
 */
export const SPANISH_SHARE_IMAGES: Record<string, string> = {
  "why-launches-fade": shareArticleEs.url,
  "whole-marketing-department": shareWholeDepartmentEs.url,
  "wrong-proposition": shareWrongPropositionEs.url,
  proper: shareProperEs.url,
  honorary: shareHonoraryEs.url,
  association: shareAssociationEs.url,
  tourist: shareTouristEs.url,
  "realfi-website": shareRealfiWebsiteEs.url,
  "realfi-launch": shareRealfiLaunchEs.url,
  amulet: shareAmuletEs.url,
  pondo: sharePondoEs.url,
};

/** `path` is the English address ("/", "/cv", "/work/amulet"); the Spanish one sits under /es. */
function addresses(origin: string, path: string) {
  const en = `${origin}${path}`;
  const es = `${origin}/es${path === "/" ? "" : path}`;
  return { en, es };
}

function shared(opts: {
  lang: Lang;
  origin: string;
  path: string;
  title: string;
  description: string;
  type: string;
  image: string | null;
}) {
  const { en, es } = addresses(opts.origin, opts.path);
  const url = opts.lang === "es" ? es : en;
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:type", content: opts.type },
      { property: "og:url", content: url },
      { property: "og:locale", content: opts.lang === "es" ? "es_ES" : "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      ...(opts.image
        ? [
            { property: "og:image", content: opts.image },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: opts.image },
          ]
        : []),
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "en", href: en },
      { rel: "alternate", hrefLang: "es", href: es },
      { rel: "alternate", hrefLang: "x-default", href: en },
    ],
  };
}

export function homeHead(lang: Lang, origin: string | undefined) {
  const base = shared({
    lang,
    origin: origin ?? "",
    path: "/",
    title: translate(SITE_TITLE, lang),
    description: translate(SITE_DESCRIPTION, lang),
    type: "website",
    image: origin === undefined ? null : `${origin}${shareHome.url}`,
  });
  return {
    meta: base.meta,
    links: [
      ...base.links,
      { rel: "alternate", type: "text/markdown", href: `${origin ?? ""}/robspitz.md` },
      {
        rel: "preload",
        as: "image",
        type: "image/avif",
        imageSrcSet: srcSet(IMAGES.hero.avif),
        imageSizes: "100vw",
        fetchPriority: "high" as const,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Rob Spitz",
          jobTitle: "Head of Marketing",
          url: lang === "es" ? `${SITE_URL}/es` : SITE_URL,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Barcelona",
            addressCountry: "ES",
          },
          sameAs: [SOCIAL_LINKS.linkedin],
        }),
      },
    ],
  };
}

/** Rob as schema.org sees him; `url` is the page that describes him in this language. */
function person(url: string) {
  return {
    "@type": "Person",
    name: "Rob Spitz",
    jobTitle: "Head of Marketing",
    url,
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
    sameAs: [SOCIAL_LINKS.linkedin],
  };
}

function jsonLd(data: Record<string, unknown>) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", ...data }),
  };
}

export function cvHead(lang: Lang, origin: string | undefined) {
  const home = lang === "es" ? `${SITE_URL}/es` : SITE_URL;
  const base = shared({
    lang,
    origin: origin ?? "",
    path: "/cv",
    title: translate(CV_TITLE, lang),
    description: translate(CV_DESCRIPTION, lang),
    type: "profile",
    image: origin === undefined ? null : `${origin}${(lang === "es" ? shareCvEs : shareCv).url}`,
  });
  return {
    ...base,
    scripts: [
      jsonLd({ "@type": "ProfilePage", inLanguage: lang, url: `${home}/cv`, mainEntity: person(home) }),
    ],
  };
}

/** `study` is the case study already in the page's language. */
export function caseStudyHead(lang: Lang, origin: string, study: CaseStudy) {
  const home = lang === "es" ? `${SITE_URL}/es` : SITE_URL;
  const base = shared({
    lang,
    origin,
    path: `/work/${study.slug}`,
    title: `${study.seo.title} – Rob Spitz`,
    description: study.seo.description,
    type: "article",
    image: `${origin}${(lang === "es" ? SPANISH_SHARE_IMAGES[study.slug] : undefined) ?? study.shareImage}`,
  });
  return {
    ...base,
    scripts: [
      jsonLd({
        "@type": "Article",
        headline: study.seo.title,
        description: study.seo.description,
        inLanguage: lang,
        author: person(home),
        mainEntityOfPage: `${home}/work/${study.slug}`,
      }),
    ],
  };
}

/** The Manchester Test verdict a shared result names, in the page's language. */
export function sharedVerdict(lang: Lang, slug: string | undefined) {
  return contentFor(lang).BEYOND.test.verdicts.find((v) => v.slug === slug);
}

/** Beyond the CV. A shared test result (`?result=`) previews with that verdict. */
export function beyondHead(lang: Lang, origin: string | undefined, result: string | undefined) {
  const { meta } = contentFor(lang).BEYOND;
  const verdict = sharedVerdict(lang, result);
  const image = verdict
    ? ((lang === "es" ? SPANISH_SHARE_IMAGES[verdict.slug] : undefined) ?? verdict.shareImage)
    : (lang === "es" ? shareBeyondEs : shareBeyond).url;
  const base = shared({
    lang,
    origin: origin ?? "",
    path: "/beyond-the-cv",
    title: meta.title,
    description: meta.description,
    type: "profile",
    image: origin === undefined ? null : `${origin}${image}`,
  });
  if (!verdict) return base;
  // The page keeps its own title; only the preview names the result.
  const title = `${verdict.title} · ${translate("The Manchester Test", lang)}`;
  const description = `${verdict.line} ${translate("Five questions, one correct answer each. Take The Manchester Test.", lang)}`;
  const preview: Record<string, string> = {
    "og:title": title,
    "twitter:title": title,
    "og:description": description,
    "twitter:description": description,
  };
  return {
    ...base,
    meta: base.meta.map((m) => {
      const key = ("property" in m ? m.property : undefined) ?? ("name" in m ? m.name : undefined);
      const content = key ? preview[key] : undefined;
      return content && "content" in m ? { ...m, content } : m;
    }),
  };
}

/** `article` is the article already in the page's language. */
export function articleHead(lang: Lang, origin: string, article: Article) {
  const base = shared({
    lang,
    origin,
    path: `/thinking/${article.slug}`,
    // A long headline goes without the name, so search results show it whole.
    title: article.title.length > 60 ? article.title : `${article.title} – Rob Spitz`,
    description: article.description,
    type: "article",
    image: `${origin}${(lang === "es" ? SPANISH_SHARE_IMAGES[article.slug] : undefined) ?? article.shareImage}`,
  });
  const url = `${origin}${lang === "es" ? "/es" : ""}/thinking/${article.slug}`;
  return {
    ...base,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          inLanguage: lang,
          author: { "@type": "Person", name: "Rob Spitz" },
          mainEntityOfPage: url,
        }),
      },
    ],
  };
}

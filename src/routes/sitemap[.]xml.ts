import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { hasBothLanguages, pathInLang } from "@/lib/i18n/lang";
import { SITE_URL } from "@/lib/site";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";
import { ARTICLES } from "@/lib/thinking";
import { CASE_STUDIES } from "@/lib/work";

// The public site origin Rob named for launch.
const BASE_URL = SITE_URL;
const CASE_STUDY_ROUTE = "/work/$slug";
const CASE_STUDY_ROUTE_ES = "/es/work/$slug";
const ARTICLE_ROUTE = "/thinking/$slug";
const ARTICLE_ROUTE_ES = "/es/thinking/$slug";

/** Each page names its English and Spanish versions, so search engines pair them (hreflang). */
function withLanguages(entry: SitemapEntry): SitemapEntry {
  if (!hasBothLanguages(entry.path)) return entry;
  const en = pathInLang(entry.path, "en");
  const es = pathInLang(entry.path, "es");
  return {
    ...entry,
    alternates: [
      { hreflang: "en", path: en },
      { hreflang: "es", path: es },
      { hreflang: "x-default", path: en },
    ],
  };
}

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        if (!BASE_URL) {
          return new Response("Sitemap domain not configured", {
            status: 503,
            headers: { "Cache-Control": "no-store" },
          });
        }
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        for (const route of [CASE_STUDY_ROUTE, CASE_STUDY_ROUTE_ES] as const) {
          if (!isSitemapRouteIncluded(router.routesById[route])) continue;
          for (const study of CASE_STUDIES) {
            const location = router.buildLocation({
              to: route,
              params: { slug: study.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, route);
            if (path) entries.push({ path });
          }
        }
        for (const route of [ARTICLE_ROUTE, ARTICLE_ROUTE_ES] as const) {
          if (!isSitemapRouteIncluded(router.routesById[route])) continue;
          for (const article of ARTICLES) {
            const location = router.buildLocation({
              to: route,
              params: { slug: article.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, route);
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries.map(withLanguages)), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});

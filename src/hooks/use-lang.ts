import { useMemo } from "react";
import { useRouterState } from "@tanstack/react-router";

import { CV_FILES, PORTFOLIO_FILES, contentFor } from "@/lib/i18n/content";
import { LANG_PATHS, langOfPath, translate } from "@/lib/i18n/lang";

/**
 * The page's language, read from its address so the server and the browser agree.
 * `c` is the site content in that language, `t` words a single line, `paths` are the
 * language's own addresses for the pages that exist in both, `cv` is its CV download,
 * `portfolio` its portfolio download.
 */
export function useLang() {
  const lang = useRouterState({ select: (s) => langOfPath(s.location.pathname) });
  return useMemo(
    () => ({
      lang,
      c: contentFor(lang),
      t: (text: string) => translate(text, lang),
      paths: LANG_PATHS[lang],
      cv: CV_FILES[lang],
      portfolio: PORTFOLIO_FILES[lang],
    }),
    [lang],
  );
}

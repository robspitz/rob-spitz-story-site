import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/HomePage";
import { parseGame, type GameId } from "@/lib/games";
import { getRequestOrigin } from "@/lib/origin.functions";
import { homeHead } from "@/lib/page-head";
import { parseView, type SiteView } from "@/lib/view";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { view?: SiteView; game?: GameId } => {
    const view = parseView(search["view"]);
    const game = parseGame(search["game"]);
    return { ...(view ? { view } : {}), ...(game ? { game } : {}) };
  },
  loader: async () => ({ origin: await getRequestOrigin() }),
  head: ({ loaderData }) => homeHead("en", loaderData?.origin),
  component: HomePage,
});

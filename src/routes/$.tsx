import { createFileRoute, notFound, redirect } from "@tanstack/react-router";

import { NotFound } from "@/components/site/NotFound";
import { gameForAddress } from "@/lib/games";
import { notFoundHead } from "@/lib/not-found-head";
import { getRequestOrigin } from "@/lib/origin.functions";

// Every address no other route claims: a game's address opens the homepage with that game,
// anything else is still a 404, with Rob's own preview image.
export const Route = createFileRoute("/$")({
  staticData: { sitemap: false },
  beforeLoad: async ({ params }) => {
    const game = gameForAddress(params._splat);
    if (game) throw redirect({ to: "/", search: { game }, statusCode: 302 });
    // The same addresses under /es open the game on the Spanish homepage.
    const spanish = /^es\/(.+)$/.exec(params._splat ?? "");
    const spanishGame = spanish ? gameForAddress(spanish[1]) : undefined;
    if (spanishGame) throw redirect({ to: "/es", search: { game: spanishGame }, statusCode: 302 });
    if (spanish?.[1]?.replace(/\/+$/, "") === "off-chain") {
      throw redirect({ to: "/es/beyond-the-cv", hash: "off-chain", statusCode: 301 });
    }
    return { origin: await getRequestOrigin() };
  },
  loader: () => {
    throw notFound();
  },
  head: ({ match }) => notFoundHead(match.context.origin),
  notFoundComponent: () => <NotFound />,
});

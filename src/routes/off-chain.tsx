import { createFileRoute, redirect } from "@tanstack/react-router";

// Off-chain is now part of Beyond the CV; the old address forwards to where its photos live.
export const Route = createFileRoute("/off-chain")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/beyond-the-cv", hash: "off-chain", statusCode: 301 });
  },
});

import { createFileRoute, redirect } from "@tanstack/react-router";

// As in English: the case-study list lives in "Selected work" on the homepage's full view.
export const Route = createFileRoute("/es/work/")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/es", search: { view: "explore" }, hash: "work", statusCode: 301 });
  },
});

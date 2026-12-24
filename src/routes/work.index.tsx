import { createFileRoute, redirect } from "@tanstack/react-router";

// There is no case-study index page: the list lives in "Selected work" on the homepage,
// opened in the full view so the archive row under the case studies is there too.
export const Route = createFileRoute("/work/")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/", search: { view: "explore" }, hash: "work", statusCode: 301 });
  },
});

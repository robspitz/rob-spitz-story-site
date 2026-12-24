import { useLang } from "@/hooks/use-lang";
import { Link } from "@tanstack/react-router";

import { SiteShell } from "./SiteShell";

/** "Block not found" page in the site's style. */
export function NotFound({
  title = "Block not found",
  body = "This block was never mined, or it has been moved. Head back to the start of the chain.",
}: {
  title?: string;
  body?: string;
}) {
  const { paths, t } = useLang();
  return (
    <SiteShell>
      <div className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-center px-5 pb-24 pt-40 sm:px-8">
        <p className="chain-label text-primary">ERROR 404 · TX REVERTED</p>
        <h1 className="headline mt-6 text-[clamp(3rem,10vw,8rem)] text-foreground">{t(title)}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/85">{t(body)}</p>
        <div className="mt-10">
          <Link to={paths.home} className="btn-primary">
            {t("Back home")}
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}

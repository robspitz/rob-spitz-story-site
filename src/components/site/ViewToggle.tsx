import { Link } from "@tanstack/react-router";

import { useLang } from "@/hooks/use-lang";
import { rememberView, type SiteView } from "@/lib/view";
import { cn } from "@/lib/utils";

const VIEWS: SiteView[] = ["recruiter", "explore"];

/** Top-bar switch between the quick skim and the full homepage, both names always visible. */
export function ViewToggle({ view, className }: { view: SiteView; className?: string }) {
  const { c, paths } = useLang();
  const SITE_VIEWS = c.SITE_VIEWS;
  return (
    <nav aria-label={SITE_VIEWS.label} className={className}>
      <div className="inline-flex rounded-md border border-input p-0.5 sm:p-1">
        {VIEWS.map((v) => (
          <Link
            key={v}
            to={paths.home}
            search={{ view: v }}
            resetScroll={false}
            onClick={() => rememberView(v)}
            aria-current={v === view ? "true" : undefined}
            title={SITE_VIEWS.options[v].hint}
            className={cn(
              "chain-label inline-flex min-h-11 items-center rounded-sm px-2 text-[0.625rem] transition-colors sm:px-3 sm:text-[0.6875rem]",
              v === view
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-primary",
            )}
          >
            {SITE_VIEWS.options[v].label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

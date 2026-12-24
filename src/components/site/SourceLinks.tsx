import { ArrowUpRight } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import type { SourceLink } from "@/lib/site";
import { cn } from "@/lib/utils";

/** "Check it yourself" links to the public pages behind a set of results. */
export function SourceLinks({ sources, className }: { sources: SourceLink[]; className?: string }) {
  const { t } = useLang();
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-2", className)}>
      <p className="chain-label mr-1 text-muted-foreground">{t("Verify ·")}</p>
      <ul aria-label={t("Sources")} className="contents">
        {sources.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="chain-label inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-input px-3 text-foreground/85 transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              {s.label}
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="sr-only">{t("(opens in a new tab)")}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

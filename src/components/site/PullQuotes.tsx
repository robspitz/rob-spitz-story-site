import { useState } from "react";

import { useLang } from "@/hooks/use-lang";
import type { Testimonial } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Recommendations set beside the work they are about. Long ones open in place. */
export function PullQuotes({
  quotes,
  idPrefix,
  className,
}: {
  quotes: Testimonial[];
  idPrefix: string;
  className?: string;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { t } = useLang();
  if (quotes.length === 0) return null;
  return (
    <ul className={cn("grid gap-4", quotes.length > 1 && "lg:grid-cols-2", className)}>
      {quotes.map((q, i) => {
        const isLong = q.quote.length > 400;
        const isExpanded = expanded === q.name;
        const quoteId = `${idPrefix}-quote-${i}`;
        return (
          <li key={q.name}>
            <figure className="border-l-2 border-primary pl-4 sm:pl-5">
              <blockquote
                id={quoteId}
                className={cn(
                  "leading-relaxed whitespace-pre-line text-foreground",
                  isLong && !isExpanded && "line-clamp-6",
                )}
              >
                “{q.quote}”
              </blockquote>
              {isLong && (
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={quoteId}
                  onClick={() => setExpanded(isExpanded ? null : q.name)}
                  className="chain-label inline-flex min-h-11 items-center text-primary transition-colors hover:text-foreground"
                >
                  {isExpanded ? t("Show less ↑") : t("Read full recommendation ↓")}
                </button>
              )}
              <figcaption className={cn("text-sm text-muted-foreground", !isLong && "mt-3")}>
                <span className="font-semibold text-foreground">{q.name}</span> · {t(q.title)}
                <span className="chain-label mt-1.5 block text-primary">{t(q.relation)}</span>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

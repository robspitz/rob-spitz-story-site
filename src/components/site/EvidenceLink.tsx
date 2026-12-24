import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import type { Evidence, ProofLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const linkClass =
  "flex min-h-11 w-fit items-center gap-1 whitespace-nowrap text-[0.625rem] underline underline-offset-4";

/** "Verify" link from a figure to its evidence: a public page or a case study's media. */
export function EvidenceLink({
  proof,
  subject,
  className,
}: {
  proof: Evidence;
  /** The figure being verified, for screen readers. */
  subject: string;
  className?: string;
}) {
  const { paths, t } = useLang();
  const cls = cn(linkClass, "text-primary decoration-primary/40 hover:decoration-primary", className);
  if ("href" in proof) {
    return (
      <a
        href={proof.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t("Verify")} ${subject}: ${proof.label} ${t("(opens in a new tab)")}`}
        title={proof.label}
        className={cls}
      >
        {t("Verify")}
        <ArrowUpRight className="size-3" aria-hidden="true" />
      </a>
    );
  }
  return (
    <Link
      to={paths.study}
      params={{ slug: proof.study }}
      hash="media"
      aria-label={`${t("Verify")} ${subject}: ${proof.label}`}
      title={proof.label}
      className={cls}
    >
      {t("Verify")}
      <ArrowRight className="size-3" aria-hidden="true" />
    </Link>
  );
}

/** Quieter link from a figure to the page that describes the work behind it. */
export function ContextLink({
  to,
  subject,
  className,
}: {
  to: ProofLink;
  subject: string;
  className?: string;
}) {
  const { paths, t } = useLang();
  const cls = cn(
    linkClass,
    "text-muted-foreground decoration-muted-foreground/40 hover:text-foreground",
    className,
  );
  const content = (
    <>
      {t("Details")}
      <ArrowRight className="size-3" aria-hidden="true" />
    </>
  );
  const label = `${t("Details for")} ${subject}: ${to.label}`;
  return "study" in to ? (
    <Link to={paths.study} params={{ slug: to.study }} aria-label={label} className={cls}>
      {content}
    </Link>
  ) : (
    <Link
      to={paths.home}
      search={{ view: "explore" }}
      hash={`block-${to.block}`}
      aria-label={label}
      className={cls}
    >
      {content}
    </Link>
  );
}

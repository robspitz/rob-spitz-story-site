import { Link } from "@tanstack/react-router";

import { useLang } from "@/hooks/use-lang";
import type { ProofLink } from "@/lib/site";
import type { SiteView } from "@/lib/view";

const plainClass =
  "inline-flex min-h-11 items-center gap-2 text-left text-sm text-primary underline decoration-primary/0 underline-offset-4 transition-[text-decoration-color] hover:decoration-primary";

const chainClass =
  "chain-label inline-flex min-h-11 items-center gap-2 text-left text-primary underline decoration-primary/0 underline-offset-4 transition-[text-decoration-color] hover:decoration-primary";

/** "Proof → …" link to a case study or a timeline block. */
export function ProofLinkRow({
  proof,
  view = "explore",
  prefix = true,
  plain = false,
}: {
  proof: ProofLink;
  /** The homepage view the link sits in; timeline blocks only exist in the full site. */
  view?: SiteView;
  /** Show the word "Proof" before the arrow. */
  prefix?: boolean;
  /** Sentence-style text instead of the small capital label, for lists read at a glance. */
  plain?: boolean;
}) {
  const { paths, t } = useLang();
  const proofClass = plain ? plainClass : chainClass;
  const content = (
    <>
      <span className="shrink-0">
        {prefix ? `${t("Proof")} ` : <span className="sr-only">{t("Proof")}: </span>}
        <span aria-hidden="true">→</span>
      </span>
      <span className="text-foreground/85">{proof.label}</span>
    </>
  );
  if ("study" in proof) {
    return (
      <Link to={paths.study} params={{ slug: proof.study }} className={proofClass}>
        {content}
      </Link>
    );
  }
  return view === "explore" ? (
    <a href={`#block-${proof.block}`} className={proofClass}>
      {content}
    </a>
  ) : (
    <Link
      to={paths.home}
      search={{ view: "explore" }}
      hash={`block-${proof.block}`}
      className={proofClass}
    >
      {content}
    </Link>
  );
}

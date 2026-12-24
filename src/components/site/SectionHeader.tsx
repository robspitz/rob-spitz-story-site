import { useManc } from "@/hooks/use-site-modes";

import { Reveal } from "./Reveal";
import { TypeLine } from "./TypeLine";

/** Monospace label plus big heading, the same on every homepage section. */
export function SectionHeader({
  id,
  label,
  heading,
  as: Heading = "h2",
}: {
  id: string;
  label: string;
  heading: string;
  /** "h1" when the section is the whole page. */
  as?: "h1" | "h2";
}) {
  const { t } = useManc();
  return (
    <Reveal>
      <p className="chain-label text-primary">
        <TypeLine text={t(label)} />
      </p>
      <Heading id={id} className="headline mt-4 text-[clamp(2.5rem,7vw,5rem)] text-foreground">
        {t(heading)}
      </Heading>
    </Reveal>
  );
}

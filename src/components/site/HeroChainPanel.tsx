import { useLang } from "@/hooks/use-lang";

import { SourceLinks } from "./SourceLinks";

const BARS = [18, 26, 22, 34, 30, 44, 40, 52, 48, 63, 58, 74, 70, 86, 82, 100];

/** Block-explorer style readout of the latest role, shown beside the hero text on wide screens. */
export function HeroChainPanel() {
  const { c, t } = useLang();
  const HERO_PANEL = c.HERO_PANEL;
  return (
    <aside
      aria-label={t("Latest block")}
      className="animate-rise hidden w-80 shrink-0 rounded-md border border-foreground/15 bg-background/65 p-5 shadow-(--shadow-glow) backdrop-blur-md xl:block"
      style={{ animationDelay: "420ms" }}
    >
      <div className="flex items-center justify-between">
        <p className="chain-label text-muted-foreground">{t("Latest block")}</p>
        <p className="chain-label flex items-center gap-2 text-primary">
          <span aria-hidden="true" className="animate-pulse-dot size-1.5 rounded-full bg-primary" />
          {HERO_PANEL.block}
        </p>
      </div>
      <p className="headline mt-3 text-xl text-foreground">{HERO_PANEL.title}</p>
      <dl className="mt-4 divide-y divide-border border-y border-border">
        {HERO_PANEL.rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-2 py-2.5">
            <dt className="chain-label shrink-0 text-muted-foreground">{row.label}</dt>
            <dd className="chain-label min-w-0 text-right text-balance text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="mt-4 flex h-14 items-end gap-1">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="animate-rise flex-1 origin-bottom rounded-[1px] bg-primary"
            style={{
              height: `${h}%`,
              opacity: 0.25 + (i / BARS.length) * 0.75,
              animationDelay: `${520 + i * 40}ms`,
            }}
          />
        ))}
      </div>
      <SourceLinks sources={HERO_PANEL.sources} className="mt-4" />
    </aside>
  );
}

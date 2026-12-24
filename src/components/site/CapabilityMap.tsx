import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { useLang } from "@/hooks/use-lang";
import { cn } from "@/lib/utils";
import type { SiteView } from "@/lib/view";

import { ProofLinkRow } from "./ProofLinkRow";
import { Reveal } from "./Reveal";

/** What Rob covers, under five headings, each capability linked to the projects that show it. */
export function CapabilityMap({ view }: { view: SiteView }) {
  const { c, t } = useLang();
  const CAPABILITIES = c.CAPABILITIES;
  const [open, setOpen] = useState<string | null>(CAPABILITIES.groups[0] ?? null);
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <p className="chain-label text-primary">{CAPABILITIES.label}</p>
          <h2
            id="capabilities-title"
            className="headline mt-4 max-w-4xl text-[clamp(2rem,5vw,3.5rem)] text-foreground"
          >
            {CAPABILITIES.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/85">
            {CAPABILITIES.intro}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <ul className="mt-10 divide-y divide-border overflow-hidden rounded-md border border-border">
            {CAPABILITIES.groups.map((group, i) => {
              const items = CAPABILITIES.items.filter((item) => item.group === group);
              const isOpen = open === group;
              const panelId = `capability-group-${i}`;
              const marker = (
                <span aria-hidden="true" className="size-2 shrink-0 rotate-45 bg-primary" />
              );
              return (
                <li key={group} className="bg-background lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
                  <h3 className="headline text-xl text-foreground sm:p-6 sm:text-2xl lg:border-r lg:border-border">
                    {/* Phones get one heading open at a time; wider screens show them all. */}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : group)}
                      className="flex min-h-14 w-full items-center gap-3 px-5 py-3 text-left sm:hidden"
                    >
                      {marker}
                      <span className="min-w-0 flex-1">{group}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "size-5 shrink-0 text-muted-foreground transition-transform motion-reduce:transition-none",
                          isOpen && "rotate-180 text-primary",
                        )}
                      />
                    </button>
                    <span className="hidden items-start gap-3 sm:flex">
                      <span
                        aria-hidden="true"
                        className="mt-[0.5em] size-2 shrink-0 rotate-45 bg-primary"
                      />
                      {group}
                    </span>
                  </h3>
                  <ul
                    id={panelId}
                    aria-label={group}
                    className={cn(
                      "grid gap-x-8 gap-y-6 px-5 pb-5 sm:grid-cols-2 sm:px-6 sm:pb-6 lg:grid-cols-3 lg:pt-6",
                      !isOpen && "max-sm:hidden",
                    )}
                  >
                    {items.map((cap) => (
                      <li
                        key={cap.name}
                        className={cn(
                          "flex flex-col",
                          // A heading with one capability uses the full row: copy, then its proof beside it.
                          items.length === 1 && "lg:col-span-3 lg:grid lg:grid-cols-3 lg:gap-x-8",
                        )}
                      >
                        <div>
                          <h4 className="text-base font-semibold text-foreground">{cap.name}</h4>
                          <p className="mt-1.5 text-base leading-relaxed text-foreground/85">
                            {cap.copy}
                          </p>
                        </div>
                        <ul
                          aria-label={`${t("Proof for")} ${cap.name}`}
                          className={cn(
                            "mt-auto flex flex-col pt-2",
                            items.length === 1 &&
                              "lg:col-span-2 lg:mt-0 lg:grid lg:grid-cols-2 lg:content-start lg:gap-x-8 lg:pt-0",
                          )}
                        >
                          {cap.proofs.map((p) => (
                            <li key={p.label}>
                              <ProofLinkRow proof={p} view={view} prefix={false} plain />
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

import { useLang } from "@/hooks/use-lang";
import { Plus, Settings } from "lucide-react";
import { useState } from "react";

import { useManc } from "@/hooks/use-site-modes";
import { cn } from "@/lib/utils";


function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li className="flex min-h-13 items-center justify-between gap-4 border-b border-border py-2.5 last:border-b-0">
      <span className="text-sm text-foreground">{label}</span>
      <span className="flex shrink-0 items-center gap-3 font-mono text-sm">{children}</span>
    </li>
  );
}

function Track({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative h-6 w-11 rounded-full border after:absolute after:top-0.5 after:left-0.5 after:size-[1.125rem] after:rounded-full after:transition-transform motion-reduce:after:transition-none",
        on
          ? "border-primary bg-primary after:translate-x-5 after:bg-primary-foreground"
          : "border-input after:bg-muted-foreground",
      )}
    />
  );
}

/** The hidden settings panel behind the cog in "How I operate". A joke, not a measurement. */
function SystemSettings() {
  const { t } = useManc();
  const S = useLang().c.BEYOND.manual.settings;
  return (
    <div
      id="system-settings"
      className="animate-rise mt-6 rounded-md border border-primary bg-background p-5 shadow-(--shadow-glow)"
    >
      <p className="chain-label text-primary">{S.title}</p>
      <ul className="mt-3">
        <Row label={S.rows.problemSolving.label}>
          <span className="text-muted-foreground">{S.rows.problemSolving.note}</span>
          <span
            role="switch"
            aria-checked="true"
            aria-disabled="true"
            aria-label={S.rows.problemSolving.label}
          >
            <Track on />
          </span>
        </Row>
        <Row label={S.rows.meetings.label}>
          <span
            role="meter"
            aria-label={S.rows.meetings.label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={4}
            aria-valuetext={S.rows.meetings.value}
            className="h-1.5 w-20 overflow-hidden rounded-full bg-input"
          >
            <span className="block h-full w-[4%] bg-primary" />
          </span>
          <span className="text-primary">{S.rows.meetings.value}</span>
        </Row>
        <Row label={S.rows.tabs.label}>
          <span className="text-lg text-primary">{S.rows.tabs.value}</span>
        </Row>
        <Row label={S.rows.dietCoke.label}>
          <span aria-hidden="true" className="h-4 w-16 bg-foreground" />
          <span className="text-primary">{S.rows.dietCoke.value}</span>
        </Row>
      </ul>
      <p className="mt-4 font-mono text-xs text-muted-foreground">{t(S.footnote)}</p>
    </div>
  );
}

/** Expandable "how to work with me" entries, plus the cog that opens the settings joke. */
export function OperatingManual() {
  const { t } = useManc();
  const M = useLang().c.BEYOND.manual;
  const S = M.settings;
  const [settings, setSettings] = useState(false);
  return (
    <div>
      <ul className="border-t border-input">
        {M.entries.map((entry, i) => (
          <li key={entry.id} className="border-b border-input">
            <details name="operating-manual" className="group" open={i === 0}>
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 py-4 transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                <span className="chain-label w-6 shrink-0 text-muted-foreground">0{i + 1}</span>
                <span className="flex-1 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                  {t(entry.title)}
                </span>
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-6 pl-10 text-lg leading-relaxed text-foreground/85">
                {t(entry.body)}
              </p>
            </details>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          aria-expanded={settings}
          aria-controls="system-settings"
          aria-label={S.open}
          title={S.open}
          onClick={() => setSettings((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-[color,border-color,transform] duration-500 hover:rotate-90 hover:border-primary hover:text-primary motion-reduce:transition-none motion-reduce:hover:rotate-0"
        >
          <Settings className="size-4" aria-hidden="true" />
        </button>
      </div>
      {settings && <SystemSettings />}
    </div>
  );
}

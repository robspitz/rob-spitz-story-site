import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CornerDownLeft } from "lucide-react";

import { matchCommands } from "@/lib/commands";
import { ERA_TOGGLE_EVENT } from "@/lib/era";
import { useLang } from "@/hooks/use-lang";
import type { Command } from "@/lib/site";
import { cn } from "@/lib/utils";

import { LAUNCH_RUNNER_EVENT } from "./LaunchRunner";
import { GOLDENBALLS_EVENT } from "./Goldenballs";
import { LAUNCH_DAY_EVENT } from "./LaunchDay";

export const COMMAND_BAR_EVENT = "rob:command-bar";

/** Hidden commands open their game by dispatching its event. */
const ACTION_EVENTS = {
  play: LAUNCH_RUNNER_EVENT,
  "launch-day": LAUNCH_DAY_EVENT,
  goldenballs: GOLDENBALLS_EVENT,
  "80s": ERA_TOGGLE_EVENT,
} as const;

/** Terminal-style command bar: press "/" anywhere (or the footer button) to open it. */
export function CommandBar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("/");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const { c, paths, t } = useLang();
  const COMMAND_BAR = c.COMMAND_BAR;

  const results = matchCommands(COMMAND_BAR.commands, query);

  useEffect(() => {
    const open = () => {
      const el = dialog.current;
      if (!el || el.open) return;
      setQuery("/");
      setActive(0);
      el.showModal();
      input.current?.focus();
      // Typing continues after the "/" already in the box.
      const end = input.current?.value.length ?? 0;
      input.current?.setSelectionRange(end, end);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      e.preventDefault();
      open();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(COMMAND_BAR_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(COMMAND_BAR_EVENT, open);
    };
  }, []);

  const run = (command: Command) => {
    dialog.current?.close();
    const { to } = command;
    if ("action" in to)
      window.dispatchEvent(
        new Event(ACTION_EVENTS[to.action]),
      );
    else if ("path" in to) void navigate({ to: to.path === "/cv" ? paths.cv : paths.beyond });
    else if ("section" in to) void navigate({ to: paths.home, hash: to.section });
    else if (to.href.startsWith("mailto:")) window.location.href = to.href;
    else window.open(to.href, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialog}
      aria-label={t("Command bar")}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="mx-auto mt-[16vh] w-[min(36rem,calc(100vw-2rem))] rounded-md border border-primary/50 bg-background p-0 text-foreground shadow-(--shadow-glow) backdrop:bg-background/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <p className="chain-label text-muted-foreground">{COMMAND_BAR.label}</p>
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="chain-label -mr-2 inline-flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-primary"
        >
          ESC
        </button>
      </div>
      <label className="flex items-center gap-3 border-b border-border px-4">
        <span aria-hidden="true" className="font-mono text-primary">
          &gt;
        </span>
        <span className="sr-only">{t("Type a command")}</span>
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (!results.length) return;
              const step = e.key === "ArrowDown" ? 1 : -1;
              setActive((i) => (i + step + results.length) % results.length);
            } else if (e.key === "Enter") {
              e.preventDefault();
              const hit = results[active];
              if (hit) run(hit);
            }
          }}
          role="combobox"
          aria-expanded="true"
          aria-controls="command-bar-list"
          aria-activedescendant={results[active] ? `command-${results[active].name}` : undefined}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="min-h-12 w-full bg-transparent font-mono text-base text-foreground outline-hidden placeholder:text-muted-foreground"
        />
      </label>
      <ul id="command-bar-list" role="listbox" aria-label={t("Commands")} className="p-2">
        {results.map((c, i) => (
          <li
            key={c.name}
            id={`command-${c.name}`}
            role="option"
            aria-selected={i === active}
            onMouseEnter={() => setActive(i)}
            onClick={() => run(c)}
            className={cn(
              "flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-sm px-3 py-2",
              i === active && "bg-card",
            )}
          >
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-3">
              <span className={cn("font-mono text-sm", i === active && "text-primary")}>
                /{c.name}
              </span>
              <span className="text-sm text-muted-foreground">{c.hint}</span>
            </span>
            {i === active && (
              <CornerDownLeft className="size-4 shrink-0 text-primary" aria-hidden="true" />
            )}
          </li>
        ))}
        {results.length === 0 && (
          <li className="chain-label px-3 py-3 normal-case text-muted-foreground">
            {COMMAND_BAR.empty}
          </li>
        )}
      </ul>
      <div className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-2">
        <p className="chain-label mr-1 text-muted-foreground">{COMMAND_BAR.eggsHint} ·</p>
        {COMMAND_BAR.commands
          .filter((c) => c.hidden && !c.unlisted)
          .map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => run(c)}
              className="inline-flex min-h-11 items-center rounded-sm border border-input px-3 font-mono text-sm text-foreground/85 transition-colors hover:border-primary hover:text-primary"
            >
              /{c.name}
            </button>
          ))}
      </div>
    </dialog>
  );
}

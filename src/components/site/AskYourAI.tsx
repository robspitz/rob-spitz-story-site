import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

import { useLang } from "@/hooks/use-lang";
/** The prompt to copy, the buttons that open a new chat with it, and the file itself. */
function Actions() {
  const [copied, setCopied] = useState(false);
  const { c, t } = useLang();
  const ASK_YOUR_AI = c.ASK_YOUR_AI;

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(ASK_YOUR_AI.prompt);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; the prompt stays selectable on the page.
    }
  }

  return (
    <>
      <div className="max-w-md rounded-md border border-input bg-card">
        <p className="px-4 pt-3 font-mono text-sm leading-relaxed break-words text-foreground/85">
          <span aria-hidden="true" className="text-primary">
            {"> "}
          </span>
          {ASK_YOUR_AI.prompt}
        </p>
        <div className="flex justify-end p-1">
          <button
            type="button"
            onClick={() => void copy()}
            className="chain-label inline-flex min-h-11 items-center gap-2 px-3 text-primary"
          >
            {copied ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            <span aria-live="polite">{copied ? ASK_YOUR_AI.copied : ASK_YOUR_AI.copy}</span>
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {ASK_YOUR_AI.assistants.map((a) => (
          <a
            key={a.name}
            href={`${a.newChat}${encodeURIComponent(ASK_YOUR_AI.prompt)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            {t("Open in")} {a.name}
            <ArrowUpRight className="size-4" aria-hidden="true" />
            <span className="sr-only"> {t("(opens in a new tab)")}</span>
          </a>
        ))}
      </div>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
        <a
          href={ASK_YOUR_AI.path}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        >
          {ASK_YOUR_AI.view}
        </a>
        {" · "}
        <a
          href={ASK_YOUR_AI.path}
          download={ASK_YOUR_AI.filename}
          className="inline-flex min-h-11 items-center text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
        >
          {t("Download")}
        </a>
        . {ASK_YOUR_AI.fallback}
      </p>
    </>
  );
}

/** Hands Rob's career file to the visitor's own AI assistant, beside "Ask my wallet". */
export function AskYourAI() {
  const ASK_YOUR_AI = useLang().c.ASK_YOUR_AI;
  return (
    <div className="border-t border-border pt-8 lg:mt-10">
      <p className="chain-label text-primary">{ASK_YOUR_AI.label}</p>
      <h3 className="headline mt-3 text-2xl text-foreground">{ASK_YOUR_AI.heading}</h3>
      <p className="mt-3 mb-5 max-w-md leading-relaxed text-muted-foreground">{ASK_YOUR_AI.sub}</p>
      <Actions />
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowRight, CornerDownLeft, Square } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";

import { useLang } from "@/hooks/use-lang";
import { siteLinksIn } from "@/lib/i18n/lang";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

import { AskYourAI } from "./AskYourAI";
import { SectionHeader } from "./SectionHeader";

type Message = { role: "user" | "assistant"; content: string; failed?: boolean };

/** Small terminal where visitors ask about Rob and get answers from his CV and case studies. */
export function AskWallet() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const { c, lang, paths, t } = useLang();
  const ASK = c.ASK;

  // Keep the newest line in view inside the terminal only, never the page.
  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  useEffect(() => () => abort.current?.abort(), []);

  async function ask(question: string) {
    const text = question.trim().slice(0, ASK.maxQuestionLength);
    if (!text || busy) return;
    const history = [
      ...messages.filter((m) => !m.failed && m.content),
      { role: "user" as const, content: text },
    ];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    const setAnswer = (content: string, failed = false) =>
      setMessages((all) => [
        ...all.slice(0, -1),
        { role: "assistant", content, ...(failed ? { failed } : {}) },
      ]);

    const controller = new AbortController();
    abort.current = controller;
    let answer = "";
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-ASK.maxHistory), lang }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data: unknown = await res.json().catch(() => null);
        const message =
          data && typeof data === "object" && "error" in data && typeof data.error === "string"
            ? data.error
            : t("The wallet can't answer right now. Please try again.");
        setAnswer(message, true);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setAnswer(answer);
      }
      if (!answer) setAnswer(t("No answer came back. Please try again."), true);
    } catch {
      if (controller.signal.aborted) {
        setAnswer(answer ? `${answer}\n\n_${t("Stopped.")}_` : t("Stopped."), !answer);
      } else {
        setAnswer(
          answer
            ? `${answer}\n\n_${t("The connection dropped before the answer finished.")}_`
            : t("The connection dropped. Please try again."),
          !answer,
        );
      }
    } finally {
      setBusy(false);
      abort.current = null;
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  return (
    <section id="ask" aria-labelledby="ask-title" className="scroll-mt-16 border-b border-border">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-16 lg:gap-y-0">
          <div>
            <SectionHeader id="ask-title" label={ASK.label} heading={ASK.heading} />
            <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">{ASK.sub}</p>
            <Link
              to={paths.cv}
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              {t("Hiring? See the CV page")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="chain-label mt-8 text-muted-foreground">{ASK.sourceNote}</p>
            <dl className="mt-3 max-w-md divide-y divide-border border-y border-border text-sm">
              {ASK.sourceKinds.map((k) => (
                <div
                  key={k.name}
                  className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[9rem_minmax(0,1fr)]"
                >
                  <dt className="font-medium text-foreground">{k.name}</dt>
                  <dd className="text-muted-foreground">{k.short}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="overflow-hidden rounded-md border border-input bg-card shadow-[0_0_60px_-30px_var(--primary)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-input" />
              <span aria-hidden="true" className="size-2.5 rounded-full bg-input" />
              <p className="chain-label ml-2 text-muted-foreground">rob.wallet — query</p>
            </div>

            <div
              ref={log}
              role="log"
              aria-label={t("Conversation")}
              aria-live="polite"
              aria-busy={busy}
              tabIndex={0}
              className="h-80 overflow-y-auto px-4 py-4 font-mono text-sm leading-relaxed sm:h-96 sm:px-5"
            >
              {messages.length === 0 && (
                <p className="text-muted-foreground">
                  <span className="text-primary">{">"}</span>{" "}
                  {t("wallet connected. Ask a question below or pick one to start.")}
                </p>
              )}
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <p key={i} className="mt-4 flex gap-2 text-foreground first:mt-0">
                    <span aria-hidden="true" className="shrink-0 text-primary">
                      {">"}
                    </span>
                    <span className="sr-only">{t("You asked: ")}</span>
                    <span className="min-w-0 break-words">{m.content}</span>
                  </p>
                ) : (
                  <div
                    key={i}
                    className={cn(
                      "mt-2 border-l border-primary/40 pl-3 break-words",
                      m.failed ? "text-destructive" : "text-foreground/85",
                    )}
                  >
                    {m.content ? (
                      <div className="space-y-2 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-4 [&_li]:list-disc [&_strong]:text-foreground">
                        <ReactMarkdown
                          components={{
                            a: ({ href, children }) => (
                              <a href={href} target="_blank" rel="noopener noreferrer">
                                {children}
                              </a>
                            ),
                          }}
                        >
                          {siteLinksIn(m.content, lang, SITE_URL)}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">
                        {t("reading the chain")}
                        <span aria-hidden="true" className="animate-caret ml-1 text-primary">
                          ▍
                        </span>
                      </p>
                    )}
                  </div>
                ),
              )}
            </div>

            <ul aria-label={t("Example questions")} className="flex flex-wrap gap-2 px-4 pb-3 sm:px-5">
              {ASK.suggestions.map((q) => (
                <li key={q}>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void ask(q)}
                    className="chain-label min-h-11 rounded-full border border-input px-3 text-foreground/80 transition-colors duration-200 hover:border-primary hover:text-primary disabled:opacity-50"
                  >
                    {q}
                  </button>
                </li>
              ))}
            </ul>

            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-border p-2"
            >
              <label htmlFor="ask-input" className="pl-2 font-mono text-primary">
                <span aria-hidden="true">{">"}</span>
                <span className="sr-only">{t("Your question about Rob")}</span>
              </label>
              <input
                id="ask-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={ASK.maxQuestionLength}
                placeholder={ASK.placeholder}
                autoComplete="off"
                className="min-h-11 min-w-0 flex-1 bg-transparent font-mono text-base text-foreground outline-hidden placeholder:text-muted-foreground sm:text-sm"
              />
              {busy ? (
                <button
                  type="button"
                  onClick={() => abort.current?.abort()}
                  className="btn-outline size-11 shrink-0 p-0"
                  aria-label={t("Stop the answer")}
                >
                  <Square className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="btn-primary size-11 shrink-0 p-0 disabled:opacity-50"
                  aria-label={t("Send question")}
                >
                  <CornerDownLeft className="size-4" aria-hidden="true" />
                </button>
              )}
            </form>
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <AskYourAI />
          </div>
        </div>
      </div>
    </section>
  );
}

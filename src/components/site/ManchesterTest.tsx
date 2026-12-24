import { useState } from "react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import {
  isCorrect,
  scoreTest,
  shareText,
  verdictFor,
  type TestChoice,
  type TestOption,
} from "@/lib/manchester-test";
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Picture } from "./Picture";
import { WorkerBee } from "./WorkerBee";


function AnswerCard({
  letter,
  option,
  picked,
  locked,
  onPick,
}: {
  letter: string;
  option: TestOption;
  picked: boolean;
  locked: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      disabled={locked}
      aria-pressed={picked}
      className={cn(
        "group flex flex-col overflow-hidden rounded-md border bg-card text-left transition-[border-color,opacity,transform] duration-300 motion-reduce:transition-none",
        picked ? "border-primary ring-2 ring-primary" : "border-input",
        locked && !picked && "opacity-45",
        !locked && "hover:-translate-y-1 hover:border-primary motion-reduce:hover:translate-y-0",
      )}
    >
      <span className="relative block aspect-3/4 w-full overflow-hidden bg-background sm:aspect-4/5">
        <Picture
          image={option.image}
          alt={option.alt}
          sizes="(min-width: 1024px) 28rem, 46vw"
          priority
          className="size-full object-cover"
          {...(option.position ? { style: { objectPosition: option.position } } : {})}
        />
        <span className="chain-label absolute top-2.5 left-2.5 inline-flex size-8 items-center justify-center rounded-sm bg-background text-primary">
          {letter}
        </span>
      </span>
      <span className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <span className="font-display text-lg leading-tight font-semibold sm:text-2xl">
          {option.name}
        </span>
        <span className="chain-label text-muted-foreground">{option.note}</span>
      </span>
    </button>
  );
}

/** The Manchester Test: five two-way questions with one predetermined answer each. */

export function ManchesterTest() {
  const { t } = useManc();
  const { c, lang, paths } = useLang();
  const T = c.BEYOND.test;
  const TOTAL = T.questions.length;
  const credits = T.questions.flatMap((q) => [q.a.credit, q.b.credit]);
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<TestChoice[]>([]);
  const [index, setIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const question = T.questions[index];
  const picked = answers[index];
  const done = started && index >= TOTAL;
  const score = scoreTest(T.questions, answers);
  const verdict = verdictFor(score, T.verdicts);

  const restart = () => {
    setAnswers([]);
    setIndex(0);
    setCopied(false);
    setStarted(true);
  };

  const copy = async () => {
    const url = `${SITE_URL}${paths.beyond}?result=${verdict.slug}`;
    const text =
      lang === "en"
        ? shareText(score, TOTAL, verdict, url)
        : `${t("I scored {score}/{n} on The Manchester Test: {title}. {line}")
            .replace("{score}", String(score))
            .replace("{n}", String(TOTAL))
            .replace("{title}", verdict.title)
            .replace("{line}", verdict.line)} ${url}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="manchester-test"
      aria-labelledby="manchester-test-title"
      className="scroll-mt-20 rounded-lg border border-input bg-card/70 p-5 sm:p-8 lg:p-12"
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="chain-label text-primary">{T.label}</p>
          <h3
            id="manchester-test-title"
            className="headline mt-3 text-[clamp(2.25rem,7vw,4.5rem)] text-foreground"
          >
            {T.heading}
          </h3>
        </div>
        <WorkerBee className="size-10 shrink-0 text-primary sm:size-14" />
      </div>

      {!started && (
        <div className="mt-6 max-w-2xl">
          <p className="text-xl text-foreground sm:text-2xl">{t(T.sub)}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t(T.intro)}</p>
          <button type="button" onClick={restart} className="btn-primary mt-8">
            {t(T.start)}
          </button>
        </div>
      )}

      {started && !done && question && (
        <div key={question.id} className="animate-rise mt-8">
          <div className="flex items-center gap-4">
            <p className="chain-label shrink-0 text-muted-foreground">
              {t("Question {i} of {n}")
                .replace("{i}", String(index + 1))
                .replace("{n}", String(TOTAL))}
            </p>
            <ol aria-hidden="true" className="flex flex-1 gap-1.5">
              {T.questions.map((q, i) => (
                <li
                  key={q.id}
                  className={cn("h-1 flex-1 rounded-full", i <= index ? "bg-primary" : "bg-input")}
                />
              ))}
            </ol>
          </div>
          <p className="chain-label mt-6 text-primary">{question.topic}</p>
          <p className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-4xl">
            {question.prompt}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6">
            {(["a", "b"] as const).map((choice) => (
              <AnswerCard
                key={choice}
                letter={choice.toUpperCase()}
                option={question[choice]}
                picked={picked === choice}
                locked={picked !== undefined}
                onPick={() => setAnswers((prev) => [...prev.slice(0, index), choice])}
              />
            ))}
          </div>
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex min-h-24 flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          >
            {picked === undefined ? (
              <p className="font-mono text-sm text-muted-foreground">
                {t(T.commentary[index] ?? "")}
              </p>
            ) : (
              <>
                <p
                  className={cn(
                    "max-w-xl text-lg sm:text-xl",
                    isCorrect(question, picked) ? "text-primary" : "text-foreground",
                  )}
                >
                  {t(isCorrect(question, picked) ? question.right : question.wrong)}
                </p>
                <button
                  type="button"
                  onClick={() => setIndex((i) => i + 1)}
                  className="btn-primary shrink-0"
                >
                  {t(index + 1 === TOTAL ? T.finish : T.next)}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {done && (
        <div className="animate-rise mt-8" role="status" aria-live="polite">
          <p className="chain-label text-muted-foreground">{T.resultLabel}</p>
          <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-3">
            <p className="headline text-[clamp(4rem,16vw,9rem)] text-primary">
              {score}/{TOTAL}
            </p>
            <div className="pb-2">
              <p className="font-display text-2xl font-semibold tracking-tight sm:text-4xl">
                {verdict.title}
              </p>
              <p className="mt-2 max-w-md text-lg text-muted-foreground">{t(verdict.line)}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" onClick={restart} className="btn-primary">
              {t(T.retake)}
            </button>
            <button type="button" onClick={copy} className="btn-outline">
              {T.share}
            </button>
            {copied && <p className="font-mono text-sm text-primary">{t(T.shared)}</p>}
          </div>
        </div>
      )}

      {/* One line until opened; then every credit runs on as a single short paragraph. */}
      <details className="mt-10 border-t border-border pt-2">
        <summary className="chain-label inline-flex min-h-11 cursor-pointer items-center gap-2 text-muted-foreground hover:text-primary">
          {T.creditsLabel}
          <span className="normal-case">({credits.length})</span>
        </summary>
        <p className="mt-1 max-w-4xl text-xs leading-relaxed text-muted-foreground">
          {credits.join(" ")}
        </p>
      </details>
    </section>
  );
}

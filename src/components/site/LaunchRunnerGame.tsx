import { useLang } from "@/hooks/use-lang";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDown, ArrowUp, Pause, Play } from "lucide-react";

import {
  createRun,
  duck,
  duckOnce,
  FIELD,
  isDucking,
  jump,
  PLAYER,
  playerTop,
  resultOf,
  step,
  type Run,
  type RunResult,
} from "@/lib/launch-runner";
import { ERA_EVENT } from "@/lib/era";
import { cleanName, NAME_PATTERN } from "@/lib/leaderboard";
import { getLeaderboard, submitScore } from "@/lib/leaderboard.functions";
import { esFigures } from "@/lib/i18n/figures";
import { LAUNCH_RUNNER, SITE_URL } from "@/lib/site";

const BEST_KEY = "rob:launch-runner:best";
const NAME_KEY = "rob:launch-runner:name";
const BOARD_KEY = ["launch-runner", "leaderboard"];
const board = LAUNCH_RUNNER.leaderboard;
/** A drag this far down the playing field counts as a swipe to duck. */
const SWIPE_PX = 18;
const { stages, powerUps } = LAUNCH_RUNNER;

type Status = "ready" | "running" | "paused" | "over";
type Palette = {
  primary: string;
  onPrimary: string;
  text: string;
  muted: string;
  stages: string[];
};

function readPalette(): Palette {
  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(name).trim();
  return {
    primary: token("--primary"),
    onPrimary: token("--primary-foreground"),
    text: token("--foreground"),
    muted: token("--muted-foreground"),
    stages: stages.map((s) => token(s.color)),
  };
}

const stageName = (r: { stage: number; lap: number }) =>
  `${stages[r.stage]?.company ?? ""}${r.lap > 0 ? ` (lap ${r.lap + 1})` : ""}`;

/** `label` is the size of the lettering, larger when the field is shown small on a phone. */
function draw(ctx: CanvasRenderingContext2D, run: Run, c: Palette, mono: string, label: number) {
  const { width, height, ground } = FIELD;
  const stage = c.stages[run.stage] ?? c.primary;
  ctx.clearRect(0, 0, width, height);

  // Scenery in the stage's colour.
  ctx.lineWidth = 1;
  ctx.strokeStyle = stage;
  ctx.globalAlpha = 0.22;
  ctx.beginPath();
  for (let x = -(run.distance % 40); x < width; x += 40) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, ground);
  }
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, ground + 1);
  ctx.lineTo(width, ground + 1);
  ctx.stroke();
  ctx.lineWidth = 1;

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${label}px ${mono}`;

  if (run.boss) {
    const bx = width - 58;
    ctx.fillStyle = stage;
    ctx.fillRect(bx, 70, 46, ground - 70);
    ctx.fillStyle = c.onPrimary;
    ctx.fillRect(bx + 8, 86, 10, 6);
    ctx.fillRect(bx + 26, 86, 10, 6);
    ctx.fillRect(bx + 8, 104, 28, 4);
    // Throws left, as pips above the boss.
    ctx.fillStyle = stage;
    for (let i = 0; i < run.boss.shotsLeft; i++) ctx.fillRect(bx + 40 - i * 7, 58, 5, 5);
  }

  for (const item of run.items) {
    const cx = item.x + item.width / 2;
    const cy = item.y + item.height / 2;
    if (item.kind === "rug" || item.kind === "fud") {
      ctx.fillStyle = item.boss ? stage : c.text;
      if (item.kind === "fud") {
        // FUD hangs from the top of the field down to head height.
        ctx.globalAlpha = 0.35;
        ctx.fillRect(cx - 1, 0, 2, item.y);
        ctx.globalAlpha = 1;
      }
      ctx.fillRect(item.x, item.y, item.width, item.height);
      ctx.fillStyle = c.onPrimary;
      ctx.fillText(item.kind.toUpperCase(), cx, item.y + item.height - label * 0.9);
    } else if (item.kind === "user" || item.kind === "tvl") {
      ctx.fillStyle = c.primary;
      ctx.beginPath();
      if (item.kind === "tvl") ctx.rect(item.x, item.y, item.width, item.height);
      else ctx.arc(cx, cy, item.width / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c.onPrimary;
      ctx.fillText(item.kind === "tvl" ? "$" : "+", cx, cy + 1);
    } else {
      // Power-up: an outlined diamond with its letter.
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = c.primary;
      ctx.lineWidth = 2;
      ctx.strokeRect(-item.width / 2.6, -item.width / 2.6, item.width / 1.3, item.width / 1.3);
      ctx.restore();
      ctx.fillStyle = c.primary;
      ctx.fillText(powerUps[item.kind].mark, cx, cy + 1);
    }
  }

  // The runner: an accent-coloured block with a visor, flatter while ducking.
  const top = playerTop(run);
  const tall = isDucking(run) ? PLAYER.duckHeight : PLAYER.height;
  ctx.fillStyle = c.primary;
  ctx.fillRect(PLAYER.x, top, PLAYER.width, tall);
  ctx.fillStyle = c.onPrimary;
  ctx.fillRect(PLAYER.x + 12, top + Math.min(7, tall / 3), 10, 5);
  if (run.shield) {
    ctx.strokeStyle = c.text;
    ctx.lineWidth = 2;
    ctx.strokeRect(PLAYER.x - 5, top - 5, PLAYER.width + 10, tall + 10);
  }
  if (run.boost > 0) {
    ctx.fillStyle = c.primary;
    ctx.globalAlpha = 0.5;
    ctx.fillRect(PLAYER.x - 14, top + tall / 2 - 2, 10, 4);
    ctx.fillRect(PLAYER.x - 26, top + tall / 2 - 1, 8, 2);
    ctx.globalAlpha = 1;
  }
}

/** The hidden mini-game. Nothing moves until the visitor starts a run, and P pauses it. */
export default function LaunchRunnerGame({ onClose }: { onClose: () => void }) {
  // The game's wording in the page's language. The address fixes the language while the game
  // is open, so the callbacks below can keep the first values they see.
  const { c: content, lang, t } = useLang();
  const LAUNCH_RUNNER = content.LAUNCH_RUNNER;
  const board = LAUNCH_RUNNER.leaderboard;
  const { stages, powerUps } = LAUNCH_RUNNER;
  const fill = (text: string, values: Record<string, string | number>) =>
    Object.entries(values).reduce((out, [k, v]) => out.replace(`{${k}}`, String(v)), t(text));
  const tvl = (millions: string | number) =>
    lang === "es" ? esFigures(`$${millions}M`) : `$${millions}M`;
  const users = (n: number) => fill("{n} users", { n });
  const bosses = (n: number) => fill("{n} bosses", { n });
  const stageName = (r: { stage: number; lap: number }) =>
    `${stages[r.stage]?.company ?? ""}${r.lap > 0 ? ` ${fill("(lap {n})", { n: r.lap + 1 })}` : ""}`;
  const canvas = useRef<HTMLCanvasElement>(null);
  const run = useRef<Run>(createRun());
  const palette = useRef<Palette | null>(null);

  // 80s mode swaps the colour tokens: forget the cached colours so the next frame re-reads them.
  useEffect(() => {
    const reset = () => {
      palette.current = null;
    };
    window.addEventListener(ERA_EVENT, reset);
    return () => window.removeEventListener(ERA_EVENT, reset);
  }, []);
  const hud = useRef<{ score: HTMLElement | null; stats: HTMLElement | null }>({
    score: null,
    stats: null,
  });
  const touch = useRef<{ y: number; swiped: boolean } | null>(null);
  const [status, setStatus] = useState<Status>("ready");
  const [result, setResult] = useState<RunResult | null>(null);
  const [best, setBest] = useState(0);
  // Changes a few times a run, so these are safe to keep in React state.
  const [stage, setStage] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [active, setActive] = useState({ boost: false, shield: false });

  const [name, setName] = useState("");
  // A run can be saved to the leaderboard only once.
  const [saved, setSaved] = useState(false);

  const queryClient = useQueryClient();
  const loadBoard = useServerFn(getLeaderboard);
  const sendScore = useServerFn(submitScore);
  const leaderboard = useQuery({
    queryKey: BOARD_KEY,
    queryFn: () => loadBoard(),
    staleTime: 30_000,
  });
  const save = useMutation({
    mutationFn: (entry: { name: string; score: number; stage: number; lap: number }) =>
      sendScore({ data: entry }),
    onSuccess: (data) => {
      queryClient.setQueryData(BOARD_KEY, data);
      if (!data.error) setSaved(true);
    },
  });
  const resetSave = save.reset;
  const tag = cleanName(name);
  const canSave = !!result && result.score > 0 && !saved;
  const saveError = save.isError ? board.failed : (save.data?.error ?? null);

  const onSave = (e: FormEvent) => {
    e.preventDefault();
    if (!result || !NAME_PATTERN.test(tag) || save.isPending) return;
    window.localStorage.setItem(NAME_KEY, tag);
    save.mutate({ name: tag, score: result.score, stage: result.stage, lap: result.lap });
  };

  useEffect(() => {
    setBest(Number(window.localStorage.getItem(BEST_KEY)) || 0);
    setName(window.localStorage.getItem(NAME_KEY) ?? "");
  }, []);

  const paint = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const ratio = window.devicePixelRatio || 1;
    if (el.width !== FIELD.width * ratio) {
      el.width = FIELD.width * ratio;
      el.height = FIELD.height * ratio;
    }
    palette.current ??= readPalette();
    const shrink = FIELD.width / Math.max(1, el.clientWidth);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(
      ctx,
      run.current,
      palette.current,
      getComputedStyle(el).fontFamily,
      Math.min(15, Math.max(11, 8 * shrink)),
    );

    const r = resultOf(run.current);
    if (hud.current.score) hud.current.score.textContent = String(r.score).padStart(5, "0");
    if (hud.current.stats) hud.current.stats.textContent = `${users(r.users)} · ${tvl(r.tvl)} TVL`;
  }, []);

  // Turn what the rules report into the on-screen notices.
  const announce = useCallback(() => {
    const r = run.current;
    setActive((a) =>
      a.boost === r.boost > 0 && a.shield === r.shield
        ? a
        : { boost: r.boost > 0, shield: r.shield },
    );
    const event = r.event;
    if (!event) return;
    r.event = null;
    const at = stages[event.stage];
    setStage(r.stage);
    if (event.type === "stage") setNotice(fill("Stage 1 · {company} · {era}", { company: at?.company ?? "", era: at?.era ?? "" }));
    else if (event.type === "boss") setNotice(fill("Boss · {boss}", { boss: at?.boss ?? "" }));
    else if (event.type === "bossDown") {
      const next = stages[r.stage];
      setNotice(
        fill("{boss} beaten · next: {company} · {era}", {
          boss: at?.boss ?? "",
          company: next?.company ?? "",
          era: next?.era ?? "",
        }),
      );
    } else if (event.type === "shield") setNotice(t("PR spike took the hit"));
    else setNotice(`${powerUps[event.type].name} · ${powerUps[event.type].effect}`);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 2200);
    return () => clearTimeout(timer);
  }, [notice]);

  // The game loop only runs during a run.
  useEffect(() => {
    paint();
    if (status !== "running") return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      step(run.current, (now - last) / 1000);
      last = now;
      paint();
      announce();
      if (run.current.over) {
        const final = resultOf(run.current);
        setResult(final);
        setBest((b) => {
          const next = Math.max(b, final.score);
          window.localStorage.setItem(BEST_KEY, String(next));
          return next;
        });
        setStatus("over");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [status, paint, announce]);

  const press = useCallback(() => {
    if (status === "running") {
      jump(run.current);
      return;
    }
    if (status !== "paused") {
      run.current = createRun();
      setResult(null);
      setSaved(false);
      resetSave();
      setStage(0);
    }
    setStatus("running");
    canvas.current?.focus();
  }, [status, resetSave]);

  useEffect(() => {
    const isDuckKey = (e: KeyboardEvent) => e.key === "ArrowDown" || e.key.toLowerCase() === "s";
    const onKey = (e: KeyboardEvent) => {
      // Typing a leaderboard tag must not jump, duck or pause.
      if ((e.target as HTMLElement | null)?.closest("input")) return;
      const onControl = (e.target as HTMLElement | null)?.closest("button, a");
      if (e.key === " " || e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
        if (onControl && e.key === " ") return;
        e.preventDefault();
        if (!e.repeat) press();
      } else if (isDuckKey(e)) {
        e.preventDefault();
        duck(run.current, true);
      } else if (e.key.toLowerCase() === "p") {
        setStatus((s) => (s === "running" ? "paused" : s === "paused" ? "running" : s));
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (isDuckKey(e)) duck(run.current, false);
    };
    const onHide = () => {
      if (document.hidden) setStatus((s) => (s === "running" ? "paused" : s));
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [press]);

  const shareUrl = result
    ? `https://x.com/intent/post?text=${encodeURIComponent(
        fill(
          "I scored {score} on Rob Spitz's Bull Run: reached {stage}, beat {bosses}, {users} and {tvl} TVL before I got rugged. Beat it:",
          {
            score: result.score,
            stage: stageName(result),
            bosses: fill(result.bosses === 1 ? "{n} boss" : "{n} bosses", { n: result.bosses }),
            users: fill(result.users === 1 ? "{n} user" : "{n} users", { n: result.users }),
            tvl: tvl(result.tvl),
          },
        ),
      )}&url=${encodeURIComponent(SITE_URL)}`
    : null;
  const playing = status === "running" || status === "paused";
  const stageInfo = stages[stage];

  return (
    <div>
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <p className="chain-label text-muted-foreground">{LAUNCH_RUNNER.label}</p>
        <button
          type="button"
          onClick={onClose}
          className="chain-label -mr-2 inline-flex min-h-11 items-center px-2 text-muted-foreground transition-colors hover:text-primary"
        >
          ESC
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <h2 className="headline text-2xl text-foreground sm:text-3xl">{LAUNCH_RUNNER.title}</h2>
          <p className="chain-label text-primary">{fill("Your best {best}", { best })}</p>
        </div>
        <p className="mt-2 text-sm text-foreground/85">{LAUNCH_RUNNER.how}</p>

        <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
          <p className="chain-label text-foreground">
            {t("Score")} <span ref={(el) => void (hud.current.score = el)}>00000</span>
          </p>
          <p
            className="chain-label truncate text-right sm:text-center"
            style={{ color: `var(${stageInfo?.color})` }}
          >
            {t("Stage")} {stage + 1}/{stages.length} · {stageInfo?.company}
          </p>
          <p className="chain-label col-span-2 text-muted-foreground sm:col-span-1">
            <span ref={(el) => void (hud.current.stats = el)}>
              {users(0)} · {tvl("0.0")} TVL
            </span>
            {active.boost && <span className="text-primary"> · KOL ×2</span>}
            {active.shield && <span className="text-primary"> · {t("PR shield")}</span>}
          </p>
        </div>

        <div className="relative mt-2 overflow-hidden rounded-sm border border-border">
          <canvas
            ref={canvas}
            tabIndex={0}
            role="img"
            aria-label={t(
              "Bull Run playing field. Space or tap to jump, down arrow or swipe down to duck.",
            )}
            onPointerDown={(e) => {
              e.preventDefault();
              // A mouse click jumps at once; a finger waits to see if it is a swipe.
              if (e.pointerType === "mouse") press();
              else touch.current = { y: e.clientY, swiped: false };
            }}
            onPointerMove={(e) => {
              const t = touch.current;
              if (!t || t.swiped || e.clientY - t.y < SWIPE_PX) return;
              t.swiped = true;
              duckOnce(run.current);
            }}
            onPointerUp={() => {
              const t = touch.current;
              touch.current = null;
              if (t && !t.swiped) press();
            }}
            onPointerCancel={() => {
              touch.current = null;
            }}
            className="block aspect-8/3 w-full touch-none font-mono select-none"
          />
          {!playing && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 bg-background/75 text-center">
              {result ? (
                <>
                  <p className="chain-label text-muted-foreground">
                    {fill("Rugged at {stage} · {bosses} beaten", {
                      stage: stageName(result),
                      bosses: fill(result.bosses === 1 ? "{n} boss" : "{n} bosses", {
                        n: result.bosses,
                      }),
                    })}
                  </p>
                  <p className="headline text-3xl text-primary">{result.score}</p>
                  <p className="chain-label text-foreground">
                    {fill(result.users === 1 ? "{n} user" : "{n} users", { n: result.users })} ·{" "}
                    {tvl(result.tvl)} TVL
                  </p>
                </>
              ) : (
                <p className="chain-label px-4 leading-relaxed text-foreground">
                  {LAUNCH_RUNNER.controls}
                </p>
              )}
            </div>
          )}
          {status === "running" && notice && (
            <p className="chain-label pointer-events-none absolute inset-x-0 top-2 mx-auto w-fit max-w-[92%] rounded-sm bg-background/85 px-3 py-1.5 text-center text-foreground">
              {notice}
            </p>
          )}
          {status === "paused" && (
            <p className="chain-label pointer-events-none absolute inset-0 flex items-center justify-center bg-background/75 text-foreground">
              {t("Paused")}
            </p>
          )}
        </div>
        <p role="status" className="sr-only">
          {result
            ? fill("Run over at {stage}. Score {score}, {users}, {tvl} TVL, {bosses} beaten.", {
                stage: stageName(result),
                score: result.score,
                users: users(result.users),
                tvl: tvl(result.tvl),
                bosses: bosses(result.bosses),
              })
            : (notice ?? "")}
        </p>

        {/* Thumb controls for touch screens; tapping or swiping the field works too. */}
        {playing && (
          <div className="mt-3 hidden grid-cols-2 gap-3 pointer-coarse:grid">
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                duck(run.current, true);
              }}
              onPointerUp={() => duck(run.current, false)}
              onPointerCancel={() => duck(run.current, false)}
              onPointerLeave={() => duck(run.current, false)}
              onContextMenu={(e) => e.preventDefault()}
              className="btn-outline min-h-16 touch-none select-none"
            >
              <ArrowDown className="size-5" aria-hidden="true" />
              {t("Duck")}
            </button>
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                press();
              }}
              onContextMenu={(e) => e.preventDefault()}
              className="btn-primary min-h-16 touch-none select-none"
            >
              <ArrowUp className="size-5" aria-hidden="true" />
              {t("Jump")}
            </button>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {playing ? (
            <button
              type="button"
              onClick={() => setStatus((s) => (s === "running" ? "paused" : "running"))}
              className="btn-outline"
            >
              {status === "running" ? (
                <Pause className="size-4" aria-hidden="true" />
              ) : (
                <Play className="size-4" aria-hidden="true" />
              )}
              {t(status === "running" ? "Pause" : "Resume")}
            </button>
          ) : (
            <button type="button" onClick={press} className="btn-primary">
              {t(result ? "Play again" : "Start run")}
            </button>
          )}
          {shareUrl && !playing && (
            <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Share score on X<span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>

        {canSave && (
          <form onSubmit={onSave} className="mt-4 flex flex-wrap items-end gap-3">
            <label className="grid gap-1.5">
              <span className="chain-label text-muted-foreground">{board.nameLabel}</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={16}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={board.placeholder}
                aria-describedby="runner-tag-hint"
                className="min-h-13 w-44 rounded-md border border-input bg-background px-3 font-mono text-base text-foreground placeholder:text-muted-foreground/70"
              />
            </label>
            <button
              type="submit"
              disabled={!NAME_PATTERN.test(tag) || save.isPending}
              className="btn-outline disabled:pointer-events-none disabled:opacity-50"
            >
              {save.isPending ? board.saving : board.save}
            </button>
            <p id="runner-tag-hint" className="basis-full text-sm text-muted-foreground">
              {board.hint}
            </p>
          </form>
        )}
        <p role="status" className="mt-3 text-sm text-foreground empty:hidden">
          {saveError ?? (saved ? board.saved : "")}
        </p>

        <section aria-labelledby="runner-board" className="mt-5 border-t border-border pt-4">
          <h3 id="runner-board" className="chain-label text-primary">
            {board.title}
          </h3>
          {leaderboard.isPending ? (
            <p className="mt-3 text-sm text-muted-foreground">{board.loading}</p>
          ) : leaderboard.isError ||
            (leaderboard.data.error && !leaderboard.data.entries.length) ? (
            <p className="mt-3 text-sm text-muted-foreground">{board.unavailable}</p>
          ) : leaderboard.data.entries.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">{board.empty}</p>
          ) : (
            <ol className="mt-3 grid gap-x-8 gap-y-1 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5">
              {leaderboard.data.entries.map((entry, i) => (
                <li
                  key={entry.id}
                  className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-baseline gap-2 font-mono text-sm"
                >
                  <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className={i === 0 ? "truncate text-primary" : "truncate text-foreground"}>
                    {entry.name}
                  </span>
                  <span className="text-foreground tabular-nums">{entry.score}</span>
                </li>
              ))}
            </ol>
          )}
        </section>

        <ul className="mt-5 grid gap-x-6 gap-y-1.5 border-t border-border pt-4 text-sm text-muted-foreground sm:grid-cols-2">
          {Object.values(powerUps).map((p) => (
            <li key={p.name} className="flex items-baseline gap-2">
              <span className="chain-label w-6 shrink-0 text-primary">{p.mark}</span>
              <span>
                <span className="text-foreground">{p.name}</span> · {p.effect}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

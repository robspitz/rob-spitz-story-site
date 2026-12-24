// Rules of the hidden "Bull Run" mini-game. No drawing here, so the rules can be tested.
// Stage names, bosses and power-up labels are content in LAUNCH_RUNNER (site.ts).

export const FIELD = { width: 640, height: 240, ground: 200 };
export const PLAYER = { x: 70, width: 26, height: 30, duckHeight: 14 };

/** Career stages in one lap; after the last boss the run loops, faster. */
export const STAGE_COUNT = 4;
/** Distance run in a stage before its boss shows up. */
export const STAGE_LENGTH = 3000;
export const BOOST_SECONDS = 6;
/** How long a swipe or tap on Duck keeps the runner down. */
export const DUCK_SECONDS = 0.55;

const GRAVITY = 1800;
const JUMP_SPEED = 620;
const FAST_FALL = 900;
const START_SPEED = 250;
const MAX_SPEED = 540;
const POINTS = { user: 50, tvl: 100, raid: 25, boss: 500 };
const AIRDROP_USERS = 5;

export type PowerKind = "kol" | "airdrop" | "pr" | "raid";
export const POWER_KINDS: PowerKind[] = ["kol", "airdrop", "pr", "raid"];

export type ItemKind = "rug" | "fud" | "user" | "tvl" | PowerKind;
export type Item = {
  kind: ItemKind;
  x: number;
  y: number;
  width: number;
  height: number;
  /** Thrown by the stage boss. */
  boss?: true;
};

export type Boss = { shotsLeft: number; nextShot: number };

export type Run = {
  /** Top edge of the player. */
  y: number;
  vy: number;
  /** Duck held down (keyboard or the Duck button). */
  duckHeld: boolean;
  /** Seconds of duck left after a swipe. */
  duckTime: number;
  speed: number;
  distance: number;
  items: Item[];
  users: number;
  /** TVL pickups collected; each one is worth $0.1M. */
  tvl: number;
  score: number;
  nextSpawn: number;
  /** Stage within the lap, 0-based. */
  stage: number;
  /** Laps of the whole career completed. */
  lap: number;
  stageDistance: number;
  boss: Boss | null;
  bossesBeaten: number;
  /** PR spike: absorbs the next hit. */
  shield: boolean;
  /** KOL boost: seconds of double score left. */
  boost: number;
  /** What just happened, for the screen to announce; cleared by the screen. */
  event: { type: "stage" | "boss" | "bossDown" | "shield" | PowerKind; stage: number } | null;
  over: boolean;
};

const isHazard = (kind: ItemKind) => kind === "rug" || kind === "fud";
const isPower = (kind: ItemKind): kind is PowerKind => (POWER_KINDS as string[]).includes(kind);

export function isDucking(run: Run): boolean {
  return run.duckHeld || run.duckTime > 0;
}

function playerHeight(run: Run): number {
  return isDucking(run) ? PLAYER.duckHeight : PLAYER.height;
}

/** Top edge of the runner as drawn and hit-tested (lower while ducking on the ground). */
export function playerTop(run: Run): number {
  return run.y + PLAYER.height - playerHeight(run);
}

const FLOOR_Y = FIELD.ground - PLAYER.height;

export function createRun(): Run {
  return {
    y: FLOOR_Y,
    vy: 0,
    duckHeld: false,
    duckTime: 0,
    speed: START_SPEED,
    distance: 0,
    items: [],
    users: 0,
    tvl: 0,
    score: 0,
    nextSpawn: 1,
    stage: 0,
    lap: 0,
    stageDistance: 0,
    boss: null,
    bossesBeaten: 0,
    shield: false,
    boost: 0,
    event: { type: "stage", stage: 0 },
    over: false,
  };
}

export function jump(run: Run): void {
  if (run.over || run.y < FLOOR_Y) return;
  run.duckTime = 0;
  run.vy = -JUMP_SPEED;
}

/** Hold (`true`) or release (`false`) a duck. In the air it also drops the runner fast. */
export function duck(run: Run, held: boolean): void {
  if (run.over) return;
  run.duckHeld = held;
  if (held && run.y < FLOOR_Y) run.vy = Math.max(run.vy, FAST_FALL);
}

/** A swipe down: duck for a moment without holding anything. */
export function duckOnce(run: Run): void {
  if (run.over) return;
  run.duckTime = DUCK_SECONDS;
  if (run.y < FLOOR_Y) run.vy = Math.max(run.vy, FAST_FALL);
}

/**
 * Rug-pulls sit on the ground (jump them). FUD hangs down to head height (duck under it).
 * Users, TVL and power-ups are pickups.
 */
export function makeItem(kind: ItemKind, x: number, high = false): Item {
  if (kind === "rug") return { kind, x, y: FIELD.ground - 24, width: 36, height: 24 };
  if (kind === "fud") return { kind, x, y: 112, width: 44, height: 68 };
  if (kind === "tvl") return { kind, x, y: 84, width: 20, height: 20 };
  if (kind === "user") return { kind, x, y: high ? 96 : FIELD.ground - 24, width: 18, height: 18 };
  return { kind, x, y: FIELD.ground - 50, width: 26, height: 26 };
}

function spawn(rand: () => number): Item {
  const roll = rand();
  const x = FIELD.width + 20;
  if (roll < 0.3) return makeItem("rug", x);
  if (roll < 0.5) return makeItem("fud", x);
  if (roll < 0.72) return makeItem("user", x, rand() < 0.5);
  if (roll < 0.88) return makeItem("tvl", x);
  return makeItem(POWER_KINDS[Math.floor(rand() * POWER_KINDS.length) % POWER_KINDS.length]!, x);
}

function touches(run: Run, item: Item, slack: number): boolean {
  const top = playerTop(run);
  return (
    PLAYER.x + slack < item.x + item.width &&
    PLAYER.x + PLAYER.width - slack > item.x &&
    top + slack < item.y + item.height &&
    top + playerHeight(run) - slack > item.y
  );
}

function award(run: Run, points: number): void {
  run.score += points * (run.boost > 0 ? 2 : 1);
}

function usePower(run: Run, kind: PowerKind): void {
  run.event = { type: kind, stage: run.stage };
  if (kind === "kol") {
    run.boost = BOOST_SECONDS;
  } else if (kind === "pr") {
    run.shield = true;
  } else if (kind === "airdrop") {
    run.users += AIRDROP_USERS;
    award(run, POINTS.user * AIRDROP_USERS);
  }
  // A community raid is settled by step(), which owns the item list.
}

/** Speed the stage starts at: each stage, and each lap, is a little quicker. */
function stageSpeed(run: Run): number {
  return Math.min(MAX_SPEED, START_SPEED + 30 * run.stage + 60 * run.lap);
}

function stepBoss(run: Run, boss: Boss, t: number, rand: () => number): void {
  boss.nextShot -= t;
  if (boss.shotsLeft > 0 && boss.nextShot <= 0) {
    const shot = makeItem(rand() < 0.5 ? "rug" : "fud", FIELD.width - 70);
    shot.boss = true;
    run.items.push(shot);
    boss.shotsLeft -= 1;
    boss.nextShot = Math.max(0.8, 1.15 - 0.06 * run.stage - 0.05 * run.lap);
  }
  if (boss.shotsLeft === 0 && !run.items.some((i) => isHazard(i.kind))) {
    run.boss = null;
    run.bossesBeaten += 1;
    award(run, POINTS.boss);
    run.event = { type: "bossDown", stage: run.stage };
    run.stage += 1;
    if (run.stage >= STAGE_COUNT) {
      run.stage = 0;
      run.lap += 1;
    }
    run.stageDistance = 0;
    run.speed = Math.max(run.speed, stageSpeed(run));
    run.nextSpawn = 1.6;
  }
}

/** Moves the run on by `dt` seconds. Hitting a rug-pull or FUD ends it, unless a PR spike absorbs it. */
export function step(run: Run, dt: number, rand: () => number = Math.random): void {
  if (run.over) return;
  const t = Math.min(dt, 0.034);

  run.speed = Math.min(MAX_SPEED, run.speed + 5 * t);
  const moved = run.speed * t;
  run.distance += moved;
  run.stageDistance += moved;
  run.score += moved * 0.1 * (run.boost > 0 ? 2 : 1);
  run.boost = Math.max(0, run.boost - t);
  run.duckTime = Math.max(0, run.duckTime - t);

  run.vy += GRAVITY * t;
  run.y += run.vy * t;
  if (run.y >= FLOOR_Y) {
    run.y = FLOOR_Y;
    run.vy = 0;
  }

  if (run.boss) {
    stepBoss(run, run.boss, t, rand);
  } else if (run.stageDistance >= STAGE_LENGTH) {
    // The boss waits for the track to clear, then starts throwing.
    run.boss = { shotsLeft: 5 + run.stage + 2 * run.lap, nextShot: 1.4 };
    run.event = { type: "boss", stage: run.stage };
  } else {
    run.nextSpawn -= t;
    if (run.nextSpawn <= 0) {
      run.items.push(spawn(rand));
      run.nextSpawn = 0.85 + rand() * 0.8;
    }
  }

  const kept: Item[] = [];
  let raided = false;
  for (const item of run.items) {
    item.x -= moved * (item.boss ? 1.15 : 1);
    if (item.x + item.width < 0) continue;
    const hazard = isHazard(item.kind);
    if (touches(run, item, hazard ? 5 : -4)) {
      if (hazard) {
        if (!run.shield) {
          run.over = true;
        } else {
          run.shield = false;
          run.event = { type: "shield", stage: run.stage };
          continue;
        }
      } else if (isPower(item.kind)) {
        usePower(run, item.kind);
        if (item.kind === "raid") raided = true;
        continue;
      } else {
        if (item.kind === "user") run.users += 1;
        else run.tvl += 1;
        award(run, item.kind === "user" ? POINTS.user : POINTS.tvl);
        continue;
      }
    }
    kept.push(item);
  }
  if (raided) {
    // Community raid: every rug-pull and FUD on screen is gone, and the run survives this frame.
    const safe = kept.filter((i) => !isHazard(i.kind));
    award(run, POINTS.raid * (kept.length - safe.length));
    run.items = safe;
    run.over = false;
  } else {
    run.items = kept;
  }
}

export type RunResult = {
  score: number;
  users: number;
  tvl: string;
  /** Stage the run ended in, 0-based within the lap. */
  stage: number;
  lap: number;
  bosses: number;
};

export function resultOf(run: Run): RunResult {
  return {
    score: Math.floor(run.score),
    users: run.users,
    tvl: (run.tvl / 10).toFixed(1),
    stage: run.stage,
    lap: run.lap,
    bosses: run.bossesBeaten,
  };
}

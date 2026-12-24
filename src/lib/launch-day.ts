// Rules of the hidden "Launch Day" game. No screen code here, so they can be tested.

export type MoveId =
  | "story"
  | "testnet"
  | "quests"
  | "partners"
  | "kols"
  | "pr"
  | "sideEvent"
  | "contingency"
  | "measure";

export type EventId =
  | "noShow"
  | "marketDip"
  | "rivalLaunch"
  | "kolMismatch"
  | "questsSpread"
  | "partnerRepost"
  | "pressPickup";

export type TakeId = "flop" | "contingency" | "story" | "crowd" | "kols" | "measure";

export type Meters = { crowd: number; trust: number; reach: number };

export const DAYS = 10;
export const BUDGET = 100;

/** What a move costs and adds before any boost. Contingency and measure add nothing directly. */
export const MOVES: Record<MoveId, { cost: number } & Meters> = {
  story: { cost: 5, crowd: 0, trust: 4, reach: 0 },
  testnet: { cost: 15, crowd: 16, trust: 0, reach: 0 },
  quests: { cost: 10, crowd: 10, trust: 3, reach: 0 },
  partners: { cost: 10, crowd: 0, trust: 14, reach: 0 },
  kols: { cost: 25, crowd: 0, trust: 4, reach: 20 },
  pr: { cost: 20, crowd: 0, trust: 8, reach: 14 },
  sideEvent: { cost: 20, crowd: 8, trust: 10, reach: 0 },
  contingency: { cost: 10, crowd: 0, trust: 0, reach: 0 },
  measure: { cost: 0, crowd: 0, trust: 0, reach: 0 },
};

export const MOVE_ORDER = Object.keys(MOVES) as MoveId[];

const EVENTS: Record<EventId, { bad: boolean } & Meters> = {
  noShow: { bad: true, crowd: 0, trust: -6, reach: 0 },
  marketDip: { bad: true, crowd: 0, trust: 0, reach: -8 },
  rivalLaunch: { bad: true, crowd: -3, trust: 0, reach: -6 },
  kolMismatch: { bad: true, crowd: 0, trust: 0, reach: -10 },
  questsSpread: { bad: false, crowd: 6, trust: 0, reach: 0 },
  partnerRepost: { bad: false, crowd: 0, trust: 5, reach: 0 },
  pressPickup: { bad: false, crowd: 0, trust: 0, reach: 8 },
};

/** How often a day ends with an event, and how much each repeat of a move is worth. */
const EVENT_CHANCE = 0.45;
const REPEAT_WORTH = 0.6;
const STORY_BOOST = 1.25;
const MEASURE_BOOST = 1.3;

export type DayLog = {
  day: number;
  move: MoveId;
  gain: Meters;
  event: EventId | null;
  /** True when a held contingency halved a bad event. */
  cushioned: boolean;
};

export type Game = {
  day: number;
  budget: number;
  meters: Meters;
  /** A contingency is held until a bad event uses it. */
  shield: boolean;
  /** The next move is worth more after checking the numbers. */
  focused: boolean;
  log: DayLog[];
};

export function newGame(): Game {
  return {
    day: 0,
    budget: BUDGET,
    meters: { crowd: 0, trust: 0, reach: 0 },
    shield: false,
    focused: false,
    log: [],
  };
}

export const isOver = (game: Game) => game.day >= DAYS;
export const canAfford = (game: Game, move: MoveId) => MOVES[move].cost <= game.budget;

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const add = (a: Meters, b: Meters, by = 1): Meters => ({
  crowd: clamp(a.crowd + b.crowd * by),
  trust: clamp(a.trust + b.trust * by),
  reach: clamp(a.reach + b.reach * by),
});

/** The events that can follow a move, given what has been played. Some appear twice to weigh them. */
export function eventsFor(move: MoveId, played: MoveId[]): EventId[] {
  if (move === "sideEvent") return ["noShow", "noShow", "noShow", "marketDip"];
  const list: EventId[] = ["marketDip", "rivalLaunch"];
  if (move === "kols" && !played.includes("story")) list.push("kolMismatch", "kolMismatch");
  if (move === "testnet" || move === "quests") list.push("questsSpread", "questsSpread");
  if (move === "pr") list.push("pressPickup", "pressPickup");
  if (played.includes("partners")) list.push("partnerRepost");
  return list;
}

/** Play one day: pay for the move, bank what it adds, then maybe take an event. */
export function playDay(game: Game, move: MoveId, rand: () => number = Math.random): Game {
  if (isOver(game) || !canAfford(game, move)) return game;
  const played = game.log.map((d) => d.move);
  const repeats = played.filter((m) => m === move).length;
  const boost =
    (played.includes("story") ? STORY_BOOST : 1) *
    (game.focused ? MEASURE_BOOST : 1) *
    REPEAT_WORTH ** repeats;
  const base = MOVES[move];
  const gain: Meters = {
    crowd: Math.round(base.crowd * boost),
    trust: Math.round(base.trust * boost),
    reach: Math.round(base.reach * boost),
  };
  let meters = add(game.meters, gain);
  let shield = game.shield || move === "contingency";

  let event: EventId | null = null;
  let cushioned = false;
  if (move !== "contingency" && move !== "measure" && rand() < EVENT_CHANCE) {
    const options = eventsFor(move, played);
    event = options[Math.min(options.length - 1, Math.floor(rand() * options.length))]!;
    const hit = EVENTS[event];
    cushioned = hit.bad && shield;
    if (cushioned) shield = false;
    const scale = cushioned ? 0.5 : 1;
    // A no-show takes back most of the crowd the side event had just added.
    const effect: Meters =
      event === "noShow" ? { ...hit, crowd: -Math.round(gain.crowd * 0.8) } : hit;
    meters = add(meters, effect, scale);
  }

  return {
    day: game.day + 1,
    budget: game.budget - base.cost,
    meters,
    shield,
    // Checking the numbers twice in a row adds nothing; any other move uses the boost up.
    focused: move === "measure",
    log: [...game.log, { day: game.day + 1, move, gain, event, cushioned }],
  };
}

/** Crowd counts most, then trust, then reach: impressions are the easy part. */
export function launchScore(meters: Meters): number {
  return clamp((meters.crowd + meters.trust * 0.9 + meters.reach * 0.6) * 0.7);
}

export type Tier = "strong" | "solid" | "soft" | "quiet";

export function tierFor(score: number): Tier {
  if (score >= 75) return "strong";
  if (score >= 55) return "solid";
  if (score >= 30) return "soft";
  return "quiet";
}

/** Which of Rob's on-record points a finished game earns, most relevant first, three at most. */
export function takesFor(game: Game): TakeId[] {
  const moves = game.log.map((d) => d.move);
  const takes: TakeId[] = [];
  if (game.log.some((d) => d.event === "noShow")) takes.push("flop");
  if (!moves.includes("contingency")) takes.push("contingency");
  if (moves[0] !== "story") takes.push("story");
  if (game.meters.crowd < 20) takes.push("crowd");
  if (game.log.some((d) => d.event === "kolMismatch")) takes.push("kols");
  if (!moves.includes("measure")) takes.push("measure");
  return takes.slice(0, 3);
}

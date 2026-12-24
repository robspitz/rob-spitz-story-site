// Rules of the shared Bull Run leaderboard. Kept free of server code so they can be tested
// and reused by the game screen. The database enforces the same limits.

export const LEADERBOARD_SIZE = 10;
export const NAME_PATTERN = /^[A-Za-z0-9_]{3,12}$/;
const MAX_SCORE = 500_000;
const STAGES_PER_LAP = 4;
const BOSS_POINTS = 500;

export type LeaderboardEntry = { id: string; name: string; score: number; bosses: number };
export type ScoreEntry = { name: string; score: number; stage: number; lap: number };

/** Turns what a player typed into a tag: letters, numbers and underscores, 12 at most. */
export function cleanName(typed: string): string {
  return typed
    .trim()
    .replace(/^@/, "")
    .replace(/[^A-Za-z0-9_]/g, "")
    .slice(0, 12);
}

/** Bosses beaten follow from how far the run got: one per stage cleared. */
export function bossesFor(entry: { stage: number; lap: number }): number {
  return entry.lap * STAGES_PER_LAP + entry.stage;
}

/** A score is accepted only with a valid tag and a total the run could really have reached. */
export function isValidScore(entry: ScoreEntry): boolean {
  const whole = [entry.score, entry.stage, entry.lap].every(Number.isInteger);
  return (
    whole &&
    NAME_PATTERN.test(entry.name) &&
    entry.score > 0 &&
    entry.score <= MAX_SCORE &&
    entry.stage >= 0 &&
    entry.stage < STAGES_PER_LAP &&
    entry.lap >= 0 &&
    entry.lap <= 50 &&
    entry.score >= bossesFor(entry) * BOSS_POINTS
  );
}

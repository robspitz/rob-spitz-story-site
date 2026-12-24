import { describe, expect, it } from "vitest";

import {
  createRun,
  duck,
  duckOnce,
  jump,
  makeItem,
  PLAYER,
  resultOf,
  STAGE_COUNT,
  STAGE_LENGTH,
  step,
  type Run,
} from "@/lib/launch-runner";
import { LAUNCH_RUNNER } from "@/lib/site";

const noSpawn = () => 0.99;
/** Run until the next announcement of `type`, playing nothing. */
function until(run: Run, done: (run: Run) => boolean, play?: (run: Run) => void, max = 20000) {
  for (let i = 0; i < max && !run.over && !done(run); i++) {
    play?.(run);
    step(run, 0.016, noSpawn);
  }
}

describe("Bull Run rules", () => {
  it("ends the run on a rug-pull", () => {
    const run = createRun();
    run.items.push(makeItem("rug", PLAYER.x));
    step(run, 0.016, noSpawn);
    expect(run.over).toBe(true);
  });

  it("lets a jump clear a rug-pull", () => {
    const run = createRun();
    run.items.push(makeItem("rug", PLAYER.x + 80));
    jump(run);
    for (let i = 0; i < 60 && !run.over; i++) step(run, 0.016, noSpawn);
    expect(run.over).toBe(false);
  });

  it("ends the run when FUD is met standing up or jumped into", () => {
    const standing = createRun();
    standing.items.push(makeItem("fud", PLAYER.x));
    step(standing, 0.016, noSpawn);
    expect(standing.over).toBe(true);

    const jumping = createRun();
    jumping.items.push(makeItem("fud", PLAYER.x + 60));
    jump(jumping);
    for (let i = 0; i < 30 && !jumping.over; i++) step(jumping, 0.016, noSpawn);
    expect(jumping.over).toBe(true);
  });

  it("lets a held duck or a swipe duck pass under FUD", () => {
    const held = createRun();
    duck(held, true);
    held.items.push(makeItem("fud", PLAYER.x));
    step(held, 0.016, noSpawn);
    expect(held.over).toBe(false);

    const swiped = createRun();
    duckOnce(swiped);
    swiped.items.push(makeItem("fud", PLAYER.x + 40));
    for (let i = 0; i < 25 && !swiped.over; i++) step(swiped, 0.016, noSpawn);
    expect(swiped.over).toBe(false);
  });

  it("counts users and TVL, $0.1M per pickup", () => {
    const run = createRun();
    run.items.push(makeItem("user", PLAYER.x));
    step(run, 0.016, noSpawn);
    run.y = 80;
    run.vy = 0;
    run.items.push(makeItem("tvl", PLAYER.x));
    step(run, 0.016, noSpawn);
    expect(run.over).toBe(false);
    expect(run.items).toHaveLength(0);
    expect(resultOf(run)).toMatchObject({ users: 1, tvl: "0.1" });
    expect(resultOf(run).score).toBeGreaterThanOrEqual(150);
  });

  it("doubles points during a KOL boost", () => {
    const run = createRun();
    run.items.push(makeItem("kol", PLAYER.x));
    step(run, 0.016, noSpawn);
    const before = run.score;
    run.items.push(makeItem("user", PLAYER.x));
    step(run, 0.016, noSpawn);
    expect(run.score - before).toBeGreaterThanOrEqual(100);
  });

  it("adds five users on an airdrop", () => {
    const run = createRun();
    run.items.push(makeItem("airdrop", PLAYER.x));
    step(run, 0.016, noSpawn);
    expect(run.users).toBe(5);
  });

  it("survives exactly one hit after a PR spike", () => {
    const run = createRun();
    run.items.push(makeItem("pr", PLAYER.x));
    step(run, 0.016, noSpawn);
    run.items.push(makeItem("rug", PLAYER.x));
    step(run, 0.016, noSpawn);
    expect(run.over).toBe(false);
    run.items.push(makeItem("rug", PLAYER.x));
    step(run, 0.016, noSpawn);
    expect(run.over).toBe(true);
  });

  it("clears every hazard on screen with a community raid, keeping pickups", () => {
    const run = createRun();
    run.items.push(makeItem("rug", 300), makeItem("raid", PLAYER.x), makeItem("fud", 400));
    run.items.push(makeItem("tvl", 500));
    step(run, 0.016, noSpawn);
    expect(run.items.map((i) => i.kind)).toEqual(["tvl"]);
  });

  it("has one stage per role, in career order, each with a boss", () => {
    expect(LAUNCH_RUNNER.stages.map((s) => s.company)).toEqual([
      "Globatalent",
      "Amulet",
      "Pondo",
      "RealFi",
    ]);
    expect(LAUNCH_RUNNER.stages).toHaveLength(STAGE_COUNT);
    expect(LAUNCH_RUNNER.stages.every((s) => s.boss.length > 0)).toBe(true);
  });

  it("brings on the boss at the end of a stage and moves on once it is outlasted", () => {
    const run = createRun();
    until(run, (r) => r.boss !== null);
    expect(run.stageDistance).toBeGreaterThanOrEqual(STAGE_LENGTH);
    expect(run.stage).toBe(0);

    // Answer each throw: jump rug-pulls, duck FUD.
    until(
      run,
      (r) => r.stage === 1,
      (r) => {
        const next = r.items.find((i) => i.x + i.width > PLAYER.x);
        duck(r, next?.kind === "fud" && next.x < PLAYER.x + 120);
        if (next?.kind === "rug" && next.x < PLAYER.x + 70) jump(r);
      },
    );
    expect(run.over).toBe(false);
    expect(run.stage).toBe(1);
    expect(resultOf(run).bosses).toBe(1);
  });
});

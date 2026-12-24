import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { isValidScore, NAME_PATTERN, type LeaderboardEntry } from "./leaderboard";
import { readLeaderboard, saveScore } from "./leaderboard.server";

type Board = { entries: LeaderboardEntry[]; error: string | null };

async function board(): Promise<Board> {
  try {
    return { entries: await readLeaderboard(), error: null };
  } catch (error) {
    console.error("leaderboard read failed", error);
    return { entries: [], error: "The leaderboard is unavailable right now." };
  }
}

export const getLeaderboard = createServerFn({ method: "GET" }).handler(() => board());

const scoreSchema = z
  .object({
    name: z.string().regex(NAME_PATTERN),
    score: z.number().int(),
    stage: z.number().int(),
    lap: z.number().int(),
  })
  .refine(isValidScore, "That score cannot be saved.");

export const submitScore = createServerFn({ method: "POST" })
  .inputValidator((d) => scoreSchema.parse(d))
  .handler(async ({ data }): Promise<Board> => {
    try {
      await saveScore(data);
    } catch (error) {
      console.error("leaderboard save failed", error);
      return { ...(await board()), error: "Your score could not be saved. Try again." };
    }
    return board();
  });

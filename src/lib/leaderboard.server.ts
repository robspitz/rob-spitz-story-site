import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";

import { bossesFor, LEADERBOARD_SIZE, type LeaderboardEntry, type ScoreEntry } from "./leaderboard";

/** Public client: the leaderboard is readable and writable without sign-in, within the table's rules. */
function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      // Opaque sb_ keys are not JWTs: send them as apikey only.
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export async function readLeaderboard(): Promise<LeaderboardEntry[]> {
  const { data, error } = await publicClient()
    .from("launch_runner_scores")
    .select("id, name, score, bosses")
    .order("score", { ascending: false })
    .order("created_at", { ascending: true })
    .limit(LEADERBOARD_SIZE);
  if (error) throw new Error(error.message);
  return data;
}

export async function saveScore(entry: ScoreEntry): Promise<void> {
  const { error } = await publicClient()
    .from("launch_runner_scores")
    .insert({ ...entry, bosses: bossesFor(entry) });
  if (error) throw new Error(error.message);
}

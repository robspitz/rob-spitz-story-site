CREATE TABLE public.launch_runner_scores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (name ~ '^[A-Za-z0-9_]{3,12}$'),
  score integer NOT NULL CHECK (score > 0 AND score <= 500000),
  stage smallint NOT NULL DEFAULT 0 CHECK (stage BETWEEN 0 AND 3),
  lap smallint NOT NULL DEFAULT 0 CHECK (lap BETWEEN 0 AND 50),
  bosses smallint NOT NULL DEFAULT 0 CHECK (bosses BETWEEN 0 AND 250),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX launch_runner_scores_score_idx ON public.launch_runner_scores (score DESC, created_at);

GRANT SELECT, INSERT ON public.launch_runner_scores TO anon, authenticated;
GRANT ALL ON public.launch_runner_scores TO service_role;

ALTER TABLE public.launch_runner_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read the leaderboard"
  ON public.launch_runner_scores FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Anyone can add a plausible score"
  ON public.launch_runner_scores FOR INSERT TO anon, authenticated
  WITH CHECK (
    name ~ '^[A-Za-z0-9_]{3,12}$'
    AND score > 0 AND score <= 500000
    AND score >= bosses * 500
    AND bosses = lap * 4 + stage
  );
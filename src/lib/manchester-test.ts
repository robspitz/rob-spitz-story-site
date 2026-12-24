// Rules for The Manchester Test on Beyond the CV. No drawing here; copy lives in BEYOND.test.
import type { ImageSet } from "@/lib/images";

export type TestChoice = "a" | "b";

export type TestOption = {
  name: string;
  /** Small line under the name, e.g. where they are from. */
  note: string;
  image: ImageSet;
  alt: string;
  /** CSS object-position for the crop. */
  position?: string;
  /** Who made the picture and under which licence. */
  credit: string;
};

export type TestQuestion = {
  id: string;
  topic: string;
  prompt: string;
  a: TestOption;
  b: TestOption;
  /** The one predetermined answer. It is always the Manchester one. */
  correct: TestChoice;
  right: string;
  wrong: string;
};

export type TestVerdict = {
  min: number;
  /** Names the result in a shared link, so its preview shows this verdict. */
  slug: string;
  title: string;
  line: string;
  /** Address of the 1200x630 picture a shared result previews with. */
  shareImage: string;
};

export function isCorrect(question: TestQuestion, choice: TestChoice): boolean {
  return question.correct === choice;
}

/** One point per question answered with its predetermined answer. */
export function scoreTest(questions: TestQuestion[], answers: TestChoice[]): number {
  return questions.reduce((sum, q, i) => {
    const answer = answers[i];
    return sum + (answer !== undefined && isCorrect(q, answer) ? 1 : 0);
  }, 0);
}

/** The verdict with the highest `min` the score reaches. */
export function verdictFor(score: number, verdicts: TestVerdict[]): TestVerdict {
  const sorted = [...verdicts].sort((x, y) => y.min - x.min);
  const hit = sorted.find((v) => score >= v.min) ?? sorted[sorted.length - 1];
  if (!hit) throw new Error("No verdicts defined");
  return hit;
}

export function shareText(score: number, total: number, verdict: TestVerdict, url: string): string {
  return `I scored ${score}/${total} on The Manchester Test: ${verdict.title}. ${verdict.line} ${url}`;
}

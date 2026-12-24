// Rules of the hidden "Split or Steal" game against Rob. No screen code here, so they can be tested.

export type Choice = "split" | "steal";
export type Outcome = "bothSplit" | "youStole" | "robStole" | "bothStole";

export type Round = { outcome: Outcome; you: number; rob: number };

/**
 * Goldenballs rules: two splits halve the pot, a lone steal takes all of it,
 * and two steals leave both with nothing.
 */
export function settle(pot: number, you: Choice, rob: Choice): Round {
  if (you === "split" && rob === "split") return { outcome: "bothSplit", you: pot / 2, rob: pot / 2 };
  if (you === "steal" && rob === "split") return { outcome: "youStole", you: pot, rob: 0 };
  if (you === "split" && rob === "steal") return { outcome: "robStole", you: 0, rob: pot };
  return { outcome: "bothStole", you: 0, rob: 0 };
}

/** Rob's ball is a coin flip, whatever his bluff line says. */
export function robPicks(rand: () => number = Math.random): Choice {
  return rand() < 0.5 ? "split" : "steal";
}

export function pick<T>(list: readonly T[], rand: () => number = Math.random): T {
  return list[Math.min(list.length - 1, Math.floor(rand() * list.length))]!;
}

/** The pot as money: "£6,200" in English, "6.200 £" in Spanish. */
export function formatPot(amount: number, lang: "en" | "es" = "en"): string {
  const pounds = amount.toLocaleString("en-GB", { maximumFractionDigits: 0 });
  return lang === "es" ? `${pounds.replace(/,/g, ".")}\u00a0£` : `£${pounds}`;
}

import { EXPERIENCE, TESTIMONIALS, type Testimonial } from "./site";

/**
 * A fresh order for each visit: career recommendations shuffled, family quotes kept last.
 * `random` returns a number from 0 up to (not including) 1.
 */
export function shuffleTestimonials<T extends Testimonial>(
  list: readonly T[],
  random: () => number = Math.random,
): T[] {
  const career = list.filter((t) => !t.personal);
  for (let i = career.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const a = career[i];
    const b = career[j];
    if (a && b) {
      career[i] = b;
      career[j] = a;
    }
  }
  return [...career, ...list.filter((t) => t.personal)];
}

/** Recommendations about one timeline block. Family quotes never qualify. */
export function recommendationsForBlock(blockId: string): Testimonial[] {
  return TESTIMONIALS.filter((t) => t.block === blockId && !t.personal);
}

/** Recommendations about the company a case study covers. */
export function recommendationsForCompany(company: string): Testimonial[] {
  const ids = EXPERIENCE.filter((b) => b.company === company).map((b) => b.id);
  return TESTIMONIALS.filter((t) => t.block && ids.includes(t.block) && !t.personal);
}

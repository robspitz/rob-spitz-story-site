// How figures are written in each language. The values never change, only the notation:
// Spanish pages write "5,6 M$", "150.000+" and "0,45 $" where English writes "$5.6M",
// "150,000+" and "$0.45". A dollar amount with a plus is spelt out: "$30M+" is "más de 30 M$".
import type { Lang } from "./lang";

const NBSP = "\u00a0";

/** Swaps the English thousands comma and decimal point for the Spanish point and comma. */
function swapSeparators(n: string): string {
  return n.replace(/[.,]/g, (c) => (c === "," ? "." : ","));
}

// A dollar amount ("$5.6M", "$30M", "$0.45", "$1,000"), a number with thousands commas, or a
// decimal count such as "2.9K".
// A "$" followed by a letter is a token ticker ($KOLZ) and is left alone.
const FIGURE =
  /\$(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?([MkK])?(\+)?|(?<![\w$.,])(\d{1,3}(?:,\d{3})+|\d+\.\d+(?=[kKM]\b))(?!\d|,\d)/g;

/** Every figure in a piece of English-notation text, rewritten in Spanish notation. */
export function esFigures(text: string): string {
  return text.replace(
    FIGURE,
    (
      _m,
      whole: string | undefined,
      frac: string | undefined,
      unit: string | undefined,
      plus: string | undefined,
      plain: string | undefined,
      offset: number,
    ) => {
      if (plain !== undefined) return swapSeparators(plain);
      const amount = `${swapSeparators(`${whole ?? ""}${frac ?? ""}`)}${NBSP}${unit ?? ""}$`;
      if (!plus) return amount;
      // "Más" at the start of a line or sentence, "más" inside one.
      const opens = /(^|[.!?]\s+)$/.test(text.slice(0, offset));
      return `${opens ? "Más" : "más"} de ${amount}`;
    },
  );
}

/** A number with its prefix and suffix, e.g. (5.6, 1, "$", "M") is "$5.6M" or "5,6 M$". */
export function formatFigure(
  lang: Lang,
  n: number,
  decimals = 0,
  prefix = "",
  suffix = "",
): string {
  const body = n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const english = `${prefix}${body}${suffix}`;
  return lang === "es" ? esFigures(english) : english;
}

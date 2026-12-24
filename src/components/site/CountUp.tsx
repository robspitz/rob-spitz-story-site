import { useEffect, useRef, useState } from "react";

import { useLang } from "@/hooks/use-lang";
import { formatFigure } from "@/lib/i18n/figures";

type Props = { value: number; decimals?: number; prefix?: string; suffix?: string };

const DURATION_MS = 1400;

/** Counts up from zero the first time it scrolls into view. */
export function CountUp({ value, decimals = 0, prefix = "", suffix = "" }: Props) {
  const { lang } = useLang();
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setCurrent(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          const eased = 1 - Math.pow(1 - t, 3);
          setCurrent(t < 1 ? value * eased : value);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span
        aria-hidden="true"
        className="visual-text tabular-nums"
        data-visual-text={formatFigure(lang, current, decimals, prefix, suffix)}
      />
      <span className="sr-only">{formatFigure(lang, value, decimals, prefix, suffix)}</span>
    </span>
  );
}

import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/hooks/use-motion";
import { cn } from "@/lib/utils";

/**
 * Types its text like a terminal the first time it scrolls into view.
 * The full text is always in the page for screen readers and without JavaScript.
 */
export function TypeLine({
  text,
  className,
  speed = 32,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // null = show everything (server render, reduced motion, finished).
  const [typed, setTyped] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    setTyped(0);
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      let n = 0;
      timer = setInterval(() => {
        n += 1;
        if (n >= text.length) {
          clearInterval(timer);
          setTyped(null);
        } else {
          setTyped(n);
        }
      }, speed);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [text, speed]);

  return (
    <span ref={ref} className={cn("relative inline-block", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="visual-text invisible" data-visual-text={`${text}▍`} />
      <span aria-hidden="true" className="absolute inset-0">
        <span className="visual-text" data-visual-text={typed === null ? text : text.slice(0, typed)} />
        <span className="visual-text animate-caret" data-visual-text="▍" />
      </span>
    </span>
  );
}

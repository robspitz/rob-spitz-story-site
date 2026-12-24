import { act, cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CountUp } from "@/components/site/CountUp";
import { TypeLine } from "@/components/site/TypeLine";

vi.mock("@/hooks/use-lang", () => ({ useLang: () => ({ lang: "en" }) }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("animated text readings", () => {
  it("keeps only the final 10x in extracted text before and during counting", () => {
    let intersect: IntersectionObserverCallback | undefined;
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: IntersectionObserverCallback) { intersect = callback; }
      observe() {}
      disconnect() {}
    });
    let frame: FrameRequestCallback | undefined;
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { frame = callback; return 1; });
    const { container } = render(<CountUp value={10} suffix="x" />);
    expect(container.textContent).toBe("10x");
    act(() => intersect?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    act(() => frame?.(performance.now() + 700));
    expect(container.textContent).toBe("10x");
  });

  it("exposes the full eyebrow exactly once while typing starts", () => {
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
    const { container } = render(<TypeLine text="HEAD OF MARKETING · BARCELONA" />);
    expect(container.textContent).toBe("HEAD OF MARKETING · BARCELONA");
  });
});
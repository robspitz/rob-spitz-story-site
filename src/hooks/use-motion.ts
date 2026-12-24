import { useEffect, useState } from "react";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** True when the visitor's connection is slow or they asked their browser to save data. */
export function isSlowConnection(info: NetworkInfo | undefined): boolean {
  if (!info) return false;
  if (info.saveData) return true;
  return (
    info.effectiveType === "slow-2g" || info.effectiveType === "2g" || info.effectiveType === "3g"
  );
}

/**
 * Whether background videos may load. False on the server, for visitors who prefer
 * reduced motion and on slow or data-saving connections, so those see the poster only.
 */
export function useCanPlayVideo(): boolean {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const info = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    setOk(!prefersReducedMotion() && !isSlowConnection(info));
  }, []);
  return ok;
}

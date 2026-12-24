import { lazy, Suspense, useEffect, useRef, useState } from "react";

import { useLang } from "@/hooks/use-lang";

const LaunchRunnerGame = lazy(() => import("./LaunchRunnerGame"));

export const LAUNCH_RUNNER_EVENT = "rob:launch-runner";

/** Window for the hidden mini-game. The game itself only loads when someone types /play. */
export function LaunchRunner() {
  const { c, t } = useLang();
  const LAUNCH_RUNNER = c.LAUNCH_RUNNER;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      if (!dialog.current?.open) dialog.current?.showModal();
    };
    window.addEventListener(LAUNCH_RUNNER_EVENT, onOpen);
    return () => window.removeEventListener(LAUNCH_RUNNER_EVENT, onOpen);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label={LAUNCH_RUNNER.title}
      onClose={() => setOpen(false)}
      className="mx-auto mt-[4vh] max-h-[92dvh] w-[min(44rem,calc(100vw-1.5rem))] overflow-y-auto sm:mt-[10vh] rounded-md border border-primary/50 bg-background p-0 text-foreground shadow-(--shadow-glow) backdrop:bg-background/85 backdrop:backdrop-blur-sm"
    >
      {open && (
        <Suspense
          fallback={<p className="chain-label p-6 text-muted-foreground">{t("Loading block…")}</p>}
        >
          <LaunchRunnerGame onClose={() => dialog.current?.close()} />
        </Suspense>
      )}
    </dialog>
  );
}

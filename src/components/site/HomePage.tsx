import { useEffect } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";

import { useLang } from "@/hooks/use-lang";
import type { GameId } from "@/lib/games";
import { readStoredLang, storedLangTarget } from "@/lib/i18n/lang";
import { movedTo, needsExplore, readStoredView, resolveView } from "@/lib/view";

import { AskWallet } from "./AskWallet";
import { BeyondTeaser } from "./BeyondTeaser";
import { ContactSection } from "./ContactSection";
import { ExperienceSummary } from "./ExperienceSummary";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { GOLDENBALLS_EVENT } from "./Goldenballs";
import { Hero } from "./Hero";
import { LAUNCH_DAY_EVENT } from "./LaunchDay";
import { LAUNCH_RUNNER_EVENT } from "./LaunchRunner";
import { ProcessSection } from "./ProcessSection";
import { ProofBar } from "./ProofBar";
import { SiteShell } from "./SiteShell";
import { SpeakingSection } from "./SpeakingSection";
import { StickyActions } from "./StickyActions";
import { Testimonials, TestimonialsSkim } from "./Testimonials";
import { WorkSection } from "./WorkSection";

/** The event that opens each hidden game. */
const GAME_EVENTS: Record<GameId, string> = {
  "bull-run": LAUNCH_RUNNER_EVENT,
  "launch-day": LAUNCH_DAY_EVENT,
  goldenballs: GOLDENBALLS_EVENT,
};

/** The homepage, in the language of its address: "/" in English, "/es" in Spanish. */
export function HomePage() {
  const { view: chosen, game } = useSearch({ strict: false });
  const navigate = useNavigate();
  const { paths } = useLang();
  const home = paths.home;
  const view = resolveView(chosen);

  // A returning visitor gets the view they picked last time, a link to a section only the full
  // site has opens the full site, and an old link to a section that has gone lands on what
  // replaced it.
  useEffect(() => {
    // A visitor who picked Spanish is about to be moved to the Spanish page: leave it to that.
    if (storedLangTarget(window.location.pathname, readStoredLang())) return;
    const stored = chosen ? undefined : readStoredView();
    const intended = stored ?? view;
    const raw = window.location.hash.slice(1);
    const moved = raw ? movedTo(raw, intended) : undefined;
    if (moved && "path" in moved) {
      void navigate({ to: paths.cv, hash: "capabilities", replace: true });
      return;
    }
    const hash = moved ? moved.section : raw;
    const wanted = !chosen && hash && needsExplore(hash, intended) ? "explore" : intended;
    if (wanted === view && !moved) return;
    void navigate({
      to: home,
      search: wanted === view ? { ...(chosen ? { view: chosen } : {}), ...(game ? { game } : {}) } : { view: wanted },
      replace: true,
      ...(hash ? { hash } : { resetScroll: false }),
    });
  }, [chosen, view, game, navigate, home, paths.cv]);

  // Arriving by a game's address (/bull-run, /launch-day, /goldenballs) opens that game once,
  // then drops it from the address so a reload or the back button does not reopen it.
  useEffect(() => {
    if (!game) return;
    window.dispatchEvent(new Event(GAME_EVENTS[game]));
    void navigate({
      to: home,
      search: chosen ? { view: chosen } : {},
      replace: true,
      resetScroll: false,
    });
  }, [game, chosen, navigate, home]);

  return (
    <SiteShell>
      <Hero view={view} />
      <ProofBar view={view} />
      <WorkSection view={view} />
      {view === "explore" ? (
        <>
          <Testimonials />
          <ProcessSection />
          <ExperienceTimeline />
          <SpeakingSection />
          <AskWallet />
          <BeyondTeaser />
          <ContactSection />
        </>
      ) : (
        <>
          <TestimonialsSkim />
          <ExperienceSummary />
        </>
      )}
      <StickyActions view={view} />
    </SiteShell>
  );
}

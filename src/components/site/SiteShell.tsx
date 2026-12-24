import type { ReactNode } from "react";

import { useLang } from "@/hooks/use-lang";

import { CommandBar } from "./CommandBar";
import { Goldenballs } from "./Goldenballs";
import { LaunchDay } from "./LaunchDay";
import { EasterEggs } from "./EasterEggs";
import { EraLayer } from "./EraMode";
import { LangMemory } from "./LangSwitch";
import { LaunchRunner } from "./LaunchRunner";
import { SiteFooter } from "./SiteFooter";
import { WeatherLayer } from "./SiteModes";
import { SiteNav } from "./SiteNav";

/** Page frame shared by every page: background grid, noise, navigation and footer. */
export function SiteShell({
  children,
  activeSection,
}: {
  children: ReactNode;
  activeSection?: string;
}) {
  const { t } = useLang();
  return (
    <div data-site-shell className="relative isolate min-h-screen bg-background">
      <div aria-hidden="true" className="site-grid pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="site-noise pointer-events-none fixed inset-0 z-40" />
      {/* First stop for keyboard users: past the navigation, straight to the page. */}
      <a
        href="#main"
        className="btn-primary sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[60]"
      >
        {t("Skip to content")}
      </a>
      <SiteNav {...(activeSection ? { fixedActive: activeSection } : {})} />
      <main id="main" tabIndex={-1} className="outline-hidden">
        {children}
      </main>
      <SiteFooter />
      <WeatherLayer />
      <EraLayer />
      <LangMemory />
      <EasterEggs />
      <CommandBar />
      <LaunchRunner />
      <LaunchDay />
      <Goldenballs />
    </div>
  );
}

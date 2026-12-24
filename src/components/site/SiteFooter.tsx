import { Link } from "@tanstack/react-router";

import { useLang } from "@/hooks/use-lang";

import { COMMAND_BAR_EVENT } from "./CommandBar";
import { GM_EVENT } from "./EasterEggs";
import { EraToggle } from "./EraMode";
import { LangSwitch } from "./LangSwitch";
import { MancToggle, WeatherToggle } from "./SiteModes";
import { SOCIALS, SocialIcon } from "./SocialLinks";

export function SiteFooter() {
  const { paths, t } = useLang();
  return (
    <footer id="site-footer" className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <p className="chain-label text-muted-foreground">© Rob Spitz · robspitz.com</p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(GM_EVENT))}
          className="chain-label inline-flex min-h-11 items-center normal-case text-muted-foreground transition-colors hover:text-primary"
        >
          {t("psst — say gm")}
        </button>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(COMMAND_BAR_EVENT))}
          className="chain-label inline-flex min-h-11 items-center gap-2 normal-case text-muted-foreground transition-colors hover:text-primary"
        >
          <kbd className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-foreground">
            /
          </kbd>
          {t("commands · a few easter eggs inside")}
        </button>
        <Link
          to={paths.beyond}
          className="chain-label inline-flex min-h-11 items-center normal-case text-muted-foreground transition-colors hover:text-primary"
        >
          {t("Beyond the CV")}
        </Link>
        <WeatherToggle />
        <LangSwitch variant="pair" />
        <MancToggle />
        <EraToggle />
      </div>
      <ul className="flex items-center gap-2">
        {SOCIALS.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("Rob Spitz on")} ${s.name}`}
              className="inline-flex size-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-[transform,color,border-color] duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
            >
              <SocialIcon path={s.path} />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

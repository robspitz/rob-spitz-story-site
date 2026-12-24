import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Download, FileText, MessageSquare } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { useManc } from "@/hooks/use-site-modes";
import { ASK_YOUR_AI, CONTACT_EMAIL, CV_PAGE } from "@/lib/site";
import { rememberView } from "@/lib/view";

import { Reveal } from "./Reveal";

/**
 * The close of the short homepage view: every role on one line, then the next steps in one row.
 * The figures are in the results above, not repeated here.
 */
export function ExperienceSummary() {
  const { c, cv, paths, portfolio, t: tl } = useLang();
  const { ABOUT, EXPERIENCE, FREELANCE, SITE_VIEWS } = c;
  const roles = EXPERIENCE.filter((b) => !b.genesis);
  const S = SITE_VIEWS.summary;
  const { t } = useManc();
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-16 border-b border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 md:py-16">
        <Reveal>
          <p className="chain-label text-primary">{S.label}</p>
          <h2
            id="experience-title"
            className="headline mt-3 text-[clamp(1.75rem,4vw,2.75rem)] text-foreground"
          >
            {t(S.heading)}
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {roles.map((b) => (
              <li
                key={b.id}
                className="flex flex-col gap-x-6 gap-y-0.5 py-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="flex min-h-11 min-w-0 flex-wrap items-center gap-x-2 text-foreground">
                  {b.logo ? (
                    <img
                      src={b.logo}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      decoding="async"
                      className="size-5 shrink-0 rounded-sm"
                    />
                  ) : (
                    // Keeps the names in one column where a company has no logo to show.
                    <span aria-hidden="true" className="size-5 shrink-0" />
                  )}
                  {b.study ? (
                    <Link
                      to={paths.study}
                      params={{ slug: b.study }}
                      className="inline-flex min-h-11 items-center font-semibold underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary"
                    >
                      {b.company}
                      <span className="sr-only"> ({tl("case study")})</span>
                    </Link>
                  ) : (
                    <span className="font-semibold">{b.company}</span>
                  )}
                  <span className="text-muted-foreground">· {b.title}</span>
                </p>
                <p className="chain-label shrink-0 text-muted-foreground sm:text-right">
                  {b.dates}
                  {b.concurrent && (
                    <span className="normal-case text-foreground/70"> · {b.concurrent}</span>
                  )}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="text-foreground">{S.freelance}</span>{" "}
            {FREELANCE.clients.map((c) => `${c.name} (${c.years})`).join(" · ")}
          </p>
          <Link
            to={paths.home}
            search={{ view: "explore" }}
            hash="experience"
            onClick={() => rememberView("explore")}
            className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            {S.cta}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div id="contact" className="mt-8 scroll-mt-20 border-t border-border pt-8">
          <h3 className="chain-label text-primary">{S.actionsLabel}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <li>
              <a
                href={CV_PAGE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                <CalendarCheck className="size-4.5" aria-hidden="true" />
                {t("Book a call")}
                <span className="sr-only">{tl("on Calendly (opens in a new tab)")}</span>
              </a>
            </li>
            {cv.url && (
              <li>
                <a
                  href={cv.url}
                  download={cv.filename}
                  className="btn-outline w-full justify-center"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {t("Download CV")}
                </a>
              </li>
            )}
            <li>
              <a
                href={portfolio.url}
                download={portfolio.filename}
                className="btn-outline w-full justify-center"
              >
                <Download className="size-4" aria-hidden="true" />
                {t("Download portfolio")}
              </a>
            </li>
            <li>
              <a href={ASK_YOUR_AI.path} className="btn-outline w-full justify-center">
                <FileText className="size-4" aria-hidden="true" />
                {S.markdown}
                <span className="sr-only">
                  {tl(", my career as a file for your own AI assistant")}
                </span>
              </a>
            </li>
            <li>
              <Link
                to={paths.home}
                search={{ view: "explore" }}
                hash="ask"
                onClick={() => rememberView("explore")}
                className="btn-outline w-full justify-center"
              >
                <MessageSquare className="size-4" aria-hidden="true" />
                {t(S.askAI)}
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">
            {t("Or write to")}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-11 items-center text-foreground underline decoration-primary underline-offset-4 hover:text-primary"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="chain-label mt-1 text-muted-foreground">
            {ABOUT.location} · {ABOUT.citizenship}
          </p>
        </div>
      </div>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarCheck, Check, Download, Mail } from "lucide-react";

import { useLang } from "@/hooks/use-lang";
import { formatFigure } from "@/lib/i18n/figures";
import type { Lang } from "@/lib/i18n/lang";
import { CV_FILES } from "@/lib/i18n/content";
import { CONTACT_EMAIL, SOCIAL_LINKS, type Stat } from "@/lib/site";

import { CapabilityMap } from "./CapabilityMap";
import { EvidenceLink } from "./EvidenceLink";
import { Picture } from "./Picture";
import { SiteShell } from "./SiteShell";

function stat(s: Stat, lang: Lang) {
  return formatFigure(lang, s.value, s.decimals, s.prefix, s.suffix);
}

/** The CV page, in the language of its address: "/cv" in English, "/es/cv" in Spanish. */
export function CvPage() {
  const { c, cv, lang, paths, portfolio, t } = useLang();
  const { ABOUT, CV_PAGE, EXPERIENCE, STATS } = c;
  // The CV in the other language, offered beside the main download.
  const otherCv = CV_FILES[lang === "es" ? "en" : "es"];
  // The same few figures as the homepage: the hero's one plus the short view's Results.
  const headline = STATS.filter((s) => s.hero || s.skim);
  // The last cell fills what is left of its row, at two columns and at three.
  const lastSpan = [
    headline.length % 2 === 1 ? "col-span-2" : "",
    ["sm:col-span-1", "sm:col-span-3", "sm:col-span-2"][headline.length % 3] ?? "",
  ].join(" ");
  const roles = EXPERIENCE.filter((b) => !b.genesis).slice(0, CV_PAGE.recentRoles);
  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-16 sm:px-8 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div>
            <div className="flex items-center gap-4">
              <div className="shrink-0">
                <Picture
                  image={ABOUT.avatar.set}
                  alt={ABOUT.avatar.alt}
                  sizes="4.5rem"
                  priority
                  className="size-16 shrink-0 rounded-full border border-input object-cover sm:size-18"
                />
              </div>
              <div className="min-w-0">
                <p className="chain-label text-primary">{CV_PAGE.label}</p>
                <h1 className="headline mt-1 text-[clamp(2.25rem,6vw,3.75rem)] text-foreground">
                  {CV_PAGE.heading}
                </h1>
              </div>
            </div>
            <p className="chain-label mt-5 text-muted-foreground">{CV_PAGE.role}</p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/90">
              {CV_PAGE.summary}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
              {headline.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col-reverse justify-end gap-1 bg-background p-4 ${i === headline.length - 1 ? lastSpan : ""}`}
                >
                  <dd className="chain-label flex items-start gap-1.5 text-muted-foreground">
                    {s.proof && (
                      <Check
                        className="mt-px size-3.5 shrink-0 text-primary"
                        strokeWidth={3}
                        aria-hidden="true"
                      />
                    )}
                    <span>
                      {s.label}
                      <span className="mt-1 block text-foreground/70">{s.where}</span>
                      {s.proof && <EvidenceLink proof={s.proof} subject={s.label} />}
                    </span>
                  </dd>
                  <dt className="headline text-2xl text-foreground sm:text-3xl">{stat(s, lang)}</dt>
                </div>
              ))}
            </dl>

            <h2 className="chain-label mt-10 text-primary">{t("Recent roles")}</h2>
            <ol className="mt-3 divide-y divide-border border-y border-border">
              {roles.map((b) => (
                <li
                  key={b.id}
                  className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)]"
                >
                  <p className="chain-label pt-1 text-muted-foreground">
                    {b.dates}
                    {b.concurrent && (
                      <span className="mt-1 block normal-case text-foreground/70">
                        {b.concurrent}
                      </span>
                    )}
                  </p>
                  <div className="min-w-0">
                    <p className="text-foreground">
                      {b.study ? (
                        <Link
                          to={paths.study}
                          params={{ slug: b.study }}
                          className="inline-flex min-h-11 items-center font-semibold underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary"
                        >
                          {b.company}
                          <span className="sr-only"> ({t("case study")})</span>
                        </Link>
                      ) : (
                        <span className="font-semibold">{b.company}</span>
                      )}
                      <span className="text-muted-foreground"> · {b.title}</span>
                    </p>
                    {b.headline && <p className="mt-1 text-sm text-foreground/80">{b.headline}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <Link
              to={paths.home}
              hash="experience"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              {t("Full career timeline")}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <section aria-labelledby="volunteer-title" className="mt-8 rounded-md border border-input bg-card p-6">
              <h2 id="volunteer-title" className="chain-label text-primary">{t("Volunteer role")}</h2>
              <h3 className="mt-3 text-xl font-semibold">{ABOUT.communityRole.organisation}</h3>
              <p className="chain-label mt-2 text-muted-foreground">
                {ABOUT.communityRole.title} · {t("Since")} {ABOUT.communityRole.since}
              </p>
              <p className="mt-4 leading-relaxed text-foreground/85">{ABOUT.communityRole.summary}</p>
            </section>
          </div>

          <aside
            aria-label={t("Working with me")}
            className="h-fit rounded-md border border-input bg-card p-6 sm:p-8 lg:sticky lg:top-24"
          >
            <h2 className="chain-label text-primary">{CV_PAGE.fitLabel}</h2>
            <ul className="mt-4 space-y-3">
              {CV_PAGE.openTo.map((r) => (
                <li key={r} className="headline flex items-center gap-3 text-2xl text-foreground">
                  <Check
                    className="size-5 shrink-0 text-primary"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {r}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-muted-foreground">{CV_PAGE.openToNote}</p>
            <ul className="chain-label mt-5 flex flex-wrap gap-2 text-foreground/80">
              <li className="rounded-full border border-primary/60 px-3 py-1 text-foreground">
                {CV_PAGE.workStyle}
              </li>
              {[...ABOUT.facts, ABOUT.citizenship].map((f) => (
                <li key={f} className="rounded-full border border-input px-3 py-1">
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={CV_PAGE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary justify-center px-6"
              >
                <CalendarCheck className="size-4.5" aria-hidden="true" />
                {t("Book a call")}
                <span className="sr-only">{t("on Calendly (opens in a new tab)")}</span>
              </a>
              {cv.url && (
                <a
                  href={cv.url}
                  download={cv.filename}
                  className="btn-outline justify-center border-primary px-6 text-primary"
                >
                  <Download className="size-4" aria-hidden="true" />
                  {t("Download full CV")}
                </a>
              )}
              <a
                href={portfolio.url}
                download={portfolio.filename}
                className="btn-outline justify-center px-6"
              >
                <Download className="size-4" aria-hidden="true" />
                {t("Download portfolio")}
              </a>
              {otherCv.url && (
                <a
                  href={otherCv.url}
                  download={otherCv.filename}
                  className="inline-flex min-h-11 items-center justify-center gap-2 text-sm text-foreground/85 underline decoration-primary underline-offset-4 transition-colors hover:text-primary"
                >
                  <Download className="size-4 text-primary" aria-hidden="true" />
                  {lang === "es" ? "CV en inglés (PDF)" : "CV in Spanish (PDF)"}
                </a>
              )}
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn-outline justify-center px-6">
                <Mail className="size-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline justify-center px-6"
              >
                LinkedIn
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">{t("(opens in a new tab)")}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
      <CapabilityMap view="recruiter" />
    </SiteShell>
  );
}

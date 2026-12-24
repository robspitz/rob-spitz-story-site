// The homepage has two views: a short one for a quick skim and the full interactive site.
import { SITE_VIEWS } from "./site";

export type SiteView = "recruiter" | "explore";

/** Local storage key remembering the view a visitor picked, so return visits open in it. */
export const VIEW_STORAGE_KEY = "rob:view";
/** The view named by a raw `?view=` or stored value, if it names one. */
export function parseView(raw: unknown): SiteView | undefined {
  return raw === "recruiter" || raw === "explore" ? raw : undefined;
}

/** The view to show: the one asked for, otherwise the site default. */
export function resolveView(raw: unknown): SiteView {
  return parseView(raw) ?? SITE_VIEWS.default;
}

/** True when a homepage section only exists in the full site, so a link to it must switch views. */
export function needsExplore(sectionId: string, view: SiteView): boolean {
  if (view === "explore" || sectionId === "top") return false;
  return !SITE_VIEWS.recruiterSections.includes(sectionId);
}

/** Where a link to a section that no longer exists lands now: another section or the CV page. */
export function movedTo(
  sectionId: string,
  view: SiteView,
): { section: string } | { path: "/cv" } | undefined {
  return SITE_VIEWS.moved[sectionId]?.[view];
}

/** The view the visitor picked on an earlier visit, if any. Browser only. */
export function readStoredView(): SiteView | undefined {
  try {
    return parseView(window.localStorage.getItem(VIEW_STORAGE_KEY));
  } catch {
    return undefined;
  }
}

/** Remember an explicit choice of view. Browser only. */
export function rememberView(view: SiteView): void {
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch {
    // Storage can be blocked; the choice still holds through the address.
  }
}

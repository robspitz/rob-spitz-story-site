# src/components/site

Rules for these components (moved from the root file to keep it short):

- An `ExperienceBlock.study` slug makes the company name a link; in the timeline the Details button is stretched over the header and the link sits above it. Why: no link inside a button.
- `StickyActions` re-observes its closing-area targets on every view change. Why: each view mounts its own contact block.
- `OFF_CHAIN` photos use `Picture`; its video mounts only after a play tap. Why: no download or sound on load.
- Experience timeline: one block open at a time, held as a single `openId` in `ExperienceTimeline`; collapsed panels stay in the page (hidden with `inert`), never unmounted. Why: details stay in served HTML.
- `setWeather` fires `WEATHER_EVENT`; the mode note shows only on it, never on load. Why: no pop-up on arrival.
- A figure's number links to `statStudy()`; company logos are `ExperienceBlock.logo`, real marks from the company's own site only. Why: no invented logos.
- 80s mode is theme-only: `html[data-era="80s"]` in `src/styles.css` (`--retro-*` colours only there), state in `src/lib/era.ts`, drawn by `EraLayer`; never changes copy; reached by `/80s` (`unlisted`), the Konami code or the footer switch on every page; off by default. Why: Rob wants it findable but never on unasked.
- Beyond the CV is one route (`beyond-the-cv.tsx` → `BeyondPage`), content in `BEYOND` (`src/lib/beyond.ts`): each chapter is a `Chapter`, closed by default with its story kept in the page (`hidden`), and a hash link to anything inside opens it. `OFF_CHAIN` renders inside it and `/off-chain` redirects. Why: short page, all content kept.
- `HERO_REEL.portraitPhone` is the upright reel at phone size (under 640px wide); a replaced reel needs all three cuts. Why: phones were downloading twice the data.
- Case-study Results use as many columns as there are results, the last filling an odd row on phones. Why: figures were cut off and empty cells showed.
- A case study with no results renders its source links in Media, keeping `#media` unchanged. Why: evidence stays reachable without inventing metrics.
- `SiteShell` opens with a skip link to `main#main`. Why: keyboard users reach the page without tabbing through the navigation.

- MUJSC’s role card renders on `CvPage` from `ABOUT.communityRole`, explicitly labelled as volunteering; Beyond the CV keeps only personal football references. Why: volunteer experience belongs with career experience.
- `CountUp` and `TypeLine` keep final text once in the DOM; animated copies use aria-hidden CSS-generated text. Why: screen readers and recruiter text extractors read only the final value.
- Launch Day: rules in `src/lib/launch-day.ts` (tested), copy in `LAUNCH_DAY`, opened by `LAUNCH_DAY_EVENT` in a native dialog; every quote in its takes is a sentence already in `PROCESS` or `ASK.onRecord` (tested). Hidden commands list in play order, Goldenballs last. Why: no new words in Rob's mouth.
- Hidden command actions dispatch their own events; `Goldenballs` (rules `goldenballs.ts`, copy `GOLDENBALLS`) renders only in an open native dialog. Why: Easter eggs stay out of navigation.
- Manc mode rewords only via `MANC_COPY` (`src/lib/manc.ts`, `useManc().t`): on the homepage headings and buttons only, never figures, recommendations, the family story or One Love (tested). Weather/Manc state: `use-site-modes.ts`. Why: reversible; serious parts untouched.
- Manchester Test: rules in `manchester-test.ts`; pictures carry a shown `credit`; a shared result is `?result=<slug>` with its own share image. Why: attribution.

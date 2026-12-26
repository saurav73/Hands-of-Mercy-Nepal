# Changelog — Hand of Mercy Nepal

## 2026-12-26
- fix: the Navbar's route-change effect also fired on initial mount, so every first load scrolled to the top — defeating the browser's scroll restoration on refresh/back-forward and ignoring a `#main-content` anchor in the URL; the scroll-to-top (and mobile-menu close) now runs only when the pathname actually changes
- a11y: the skip-to-content link pointed at a non-focusable `<main>`, so in WebKit activating it only scrolled and the next Tab press resumed from the header instead of the content; `<main>` is now `tabIndex={-1}` (with the focus outline suppressed) so focus really moves
- fix: Contact validation trimmed the email for the empty check but ran the address regex on the raw value, so a pasted/autofilled address with a stray leading or trailing space was rejected as invalid; the trimmed address is now what gets validated
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 20.58s, chunk-size warning only; no new i18n keys — still 343 per locale, full EN/NE parity)

## 2026-12-25
- fix: the mobile menu drawer and its toggle are `lg:hidden` but the body scroll lock was not, so widening the window (or rotating a tablet) past the lg breakpoint with the menu open hid the drawer while leaving the page unscrollable with no visible way to close it; crossing to desktop width now closes the menu (without yanking focus to the hidden toggle)
- a11y: the Home and Impact stat counters render a number that changes every animation frame, so a screen reader browsing mid-animation read out an intermediate count instead of the stat; the animated number is now `aria-hidden` and the final value is exposed once via `sr-only` text (non-numeric Impact values unchanged)
- a11y: the global focus-visible outline covered only links and buttons, while the Contact form fields carry `outline-none` with just a border-color change on focus (and no visible change at all in the error state), so keyboard focus was nearly invisible there; inputs, selects, and textareas now get the same 2px outline
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 18.84s, chunk-size warning only; no new i18n keys — still 343 per locale, full EN/NE parity)

## 2026-12-24
- fix: the Contact form's simulated-send `setTimeout` was never stored or cleared, so navigating away mid-send fired state updates on the unmounted page, and a duplicate submit event could start a second timer racing the first one's reset; the timer is now kept in a ref, cleared on unmount, and duplicate submits while sending are ignored
- fix: the Navbar's `scrolled` state only updated on scroll events, so a reload with restored scroll (or a `#main-content` anchor) left the header transparent over page content until the visitor scrolled; the scroll check now also runs once on mount
- a11y: gallery lightbox prev/next kept focus on its button while the photo, title, caption, and counter changed silently, so screen-reader users heard nothing on navigation; the caption block is now an `aria-live="polite"` region
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 13.95s, chunk-size warning only; no new i18n keys — still 343 per locale, full EN/NE parity)

## 2026-12-23
- fix: the `Modal` open/close lifecycle shared an effect with the keydown listener, whose `onClose` dependency is a fresh closure on every parent re-render, so any re-render while a dialog was open ran the cleanup (focus restored to the opener, scroll unlocked) and then yanked focus back to the close button, stealing it from wherever the user had tabbed to inside; the lifecycle is now its own effect keyed on `isOpen` alone and only the listener re-subscribes
- a11y: FAQ questions on Get Involved were plain buttons outside any heading and their panels were unlabelled divs, so heading navigation skipped the questions and the open answer had no programmatic name; each toggle is now heading-wrapped with an `id`, and the panel is a `role="region"` labelled by its question (chevron marked decorative)
- fix: only the Contact submit button was disabled while sending, so the fields stayed editable during the send and anything typed then was silently wiped when the form reset on success; all four fields are now disabled while sending and the form carries `aria-busy`
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 28.27s, chunk-size warning only; no new i18n keys — still 343 per locale)

## 2026-12-22
- a11y: the mobile menu drawer locked page scroll but never moved focus in, so keyboard focus stayed on the toggle behind the backdrop and Tab walked the page underneath; opening now focuses the close button, Tab/Shift+Tab cycle inside the drawer, closing via Escape/backdrop/close returns focus to the toggle (a route change still closes it without yanking focus to the header), and the toggle points at the drawer with `aria-controls`
- fix: a Contact field corrected after a failed submit stayed `aria-invalid` with its stale error text and red border until the next submit; editing a field now clears its error immediately (all four fields go through one typed `updateField` helper)
- a11y: each gallery tile announced its title three times (tile `aria-label`, image `alt`, and the hover overlay heading inside the `role="button"` tile) while the caption was never announced; the tile label now carries title plus caption once and the image/overlay are decorative, and the lightbox image no longer repeats the dialog's title a third time
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 14.29s, chunk-size warning only; no new i18n keys — still 343 per locale)

## 2026-12-21
- a11y: every CTA nested a `<button>` inside a router `<Link>` (19 spots across the pages and `CtaSection`), so each call to action was two nested interactive elements with two tab stops; the link now carries the button styling directly and is the single interactive element
- a11y: story cards are `role="button"` but contained a handler-less "Read more" `<button>`, adding a dead second tab stop inside each card, and the card itself showed no focus ring; the label is now a visual span and the card gets the same focus-visible ring as the gallery tiles
- fix: the EN/NE choice lived only in state, so switching to Nepali reset to English on every reload; the choice is now stored in `localStorage` (guarded for private mode, unexpected values fall back to English) and restored on load
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 20.48s, chunk-size warning only; no new i18n keys — still 343 per locale)

## 2026-12-20
- fix: `main.tsx` and `App.tsx` each mounted a `LanguageProvider`, so the app ran with two nested language states and the outer one was dead; the entry point now mounts `App` directly (the single provider stays in `App.tsx`) and the README structure note matches
- a11y: a failed Contact submit left focus on the submit button with no cue which field failed; focus now moves to the first invalid field so its translated, `aria-describedby`-linked error is announced
- a11y: the `useCountUp` stat counters animated for 2s regardless of motion settings and kept setting state after unmount; reduced-motion visitors now see the final value at once and the animation frame is cancelled on unmount
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 17.89s, chunk-size warning only; no new i18n keys — still 343 per locale)

## 2026-12-19
- a11y: global smooth scrolling (`scroll-smooth` on `<html>` plus CSS) ignored visitors who asked their OS for reduced motion; a `prefers-reduced-motion` media query now restores instant scrolling
- seo: `index.html` had Open Graph tags but no canonical link or `og:url`, so crawlers and share previews had no declared primary URL; both now point at https://handofmercy.vercel.app/ (no new i18n keys — still 343 per locale)
- fix/a11y: the Contact form's `type="email"` field let native browser validation pre-empt the translated, `aria-describedby`-linked errors with untranslated bubbles; the form is now `noValidate` so the custom validation always runs, and the success panel is `role="status"` so screen readers announce it
- Verified with `tsc --noEmit` (clean) and a full `npm run build` (built in 34.80s, chunk-size warning only)

## 2026-12-18
- a11y: the gallery lightbox is `aria-modal` but never moved focus in, so keyboard focus stayed on the tile behind the backdrop and Tab walked the page underneath; opening now focuses the close button, Tab/Shift+Tab cycle among the lightbox controls, and closing returns focus to the tile that opened it
- a11y: `ScrollReveal` slid/faded every section in regardless of the visitor's motion settings; it now checks `prefers-reduced-motion` (framer-motion `useReducedMotion`) and renders content in place for visitors who asked for reduced motion
- seo: `index.html` had no Open Graph or Twitter card tags, so shared links rendered with no title/description preview card; `og:type`/`og:site_name`/`og:title`/`og:description` and the matching `twitter:` tags now reuse the existing title and description copy (no new i18n keys — still 343 per locale)
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 20.72s, chunk-size warning only)

## 2026-12-17
- seo/a11y: the SPA never changed `document.title`, so every route shared the static `index.html` title in tabs, history, and bookmarks (and Nepali mode kept an English title); `PageLayout` now derives a per-route title from the existing translated nav labels, with the not-found title on unknown URLs and the original title on home (no new keys — still 343 per locale, full EN/NE parity)
- a11y: the active nav link was conveyed only by text color/weight; both the desktop and mobile nav lists now mark it with `aria-current="page"` for screen readers
- fix: route changes smooth-scrolled through the full height of the page being left before settling at the top of the new one; navigation now jumps to the top instantly (`behavior: 'instant'`, overriding the `scroll-smooth` class on `<html>`)
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 26.42s, chunk-size warning only)

## 2026-12-16
- a11y/i18n: `index.html` hardcodes `lang="en"` and nothing updated it, so Nepali mode was announced with English pronunciation rules; `LanguageProvider` now syncs `document.documentElement.lang` on every language change (no new keys — still 343 per locale, full EN/NE parity)
- a11y: the `Modal` dialog (Education program and Stories detail views) restored focus to its opener on close but never moved focus in, so keyboard users stayed on the page behind the backdrop and Tab walked the background; opening now focuses the close button and Tab/Shift+Tab cycle inside the panel
- fix: every Contact-page info link carried `target="_blank"`, so the email (`mailto:`) and phone (`tel:`) links spawned a blank tab before handing off to the mail/dialer app; only the external Google Maps link opens a new tab now
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 28.41s, chunk-size warning only)

## 2026-12-15
- i18n: the skip-to-content link in `PageLayout` was hardcoded English, so Nepali mode announced it in English; one new `skipToContent` key per locale now renders it translated — 343 keys per locale, full EN/NE parity, no duplicates (README count updated to match)
- a11y: contact form labels were not associated with their fields and validation errors had no programmatic link; labels now use `htmlFor`/`id`, name/email get `autoComplete`, required fields carry `aria-required`, and errors are tied via `aria-invalid`/`aria-describedby` (custom translated validation still runs on submit)
- a11y: gallery tiles were click-only `div`s, unreachable by keyboard; they are now focusable `role="button"` tiles that open the lightbox on Enter/Space with a visible focus ring, and the lightbox itself is labelled `role="dialog"`/`aria-modal` with the photo title
- Verified with `tsc --noEmit` (clean) and a full `npm run build` (built in 27.77s, chunk-size warning only)

## 2026-12-14
- i18n: the Gallery page's closing CTA ("See Our Work in Person" / "Plan a Visit") was hardcoded English, so Nepali mode showed English there; three new keys in each locale now render it translated
- i18n: the six gallery items' titles and captions in `organizationData.ts` were rendered as-is in both locales; they now read 12 new keys per locale overlaid in `GalleryPage` (same pattern as the Education programs), with the data file keeping category, image, and English source text
- i18n: the Footer's Navigate/About headings, partnership paragraph, and "Made with … for Nepal" line were hardcoded English, and its link labels duplicated the nav strings; five new keys in each locale cover the copy and the links now reuse the existing `nav*` keys — 342 keys per locale, full EN/NE parity, no duplicates
- README: i18n line now records 342 keys per locale, verified 2026-12-14
- Verified with `tsc --noEmit` (clean after each change) and a full `npm run build` (built in 1m 10s, chunk-size warning only)

## 2026-12-13
- i18n: the Home page's stat labels, mission, process steps, learning/community sections, program cards, and closing CTA were hardcoded English, so Nepali mode showed English there; 33 new keys in each locale now render them translated (the Programs/Education/Our Mission/quote/Contact labels reuse existing keys whose text they already matched)
- i18n: the Impact page's progress heading, four impact-area titles/descriptions, and closing CTA were hardcoded English (the areas array sat outside the component); 12 new keys in each locale now render them translated
- i18n: the Stories page's category badges, "Every Story Matters" section, and closing CTA were hardcoded English; seven new keys in each locale now render them translated (the Get in Touch button reuses `getInvolved1Cta`)
- i18n: the Get Involved page's Ways to Help cards, FAQ eyebrow and all five FAQ entries, and closing CTA were hardcoded English arrays outside the component; 22 new keys in each locale now render them translated (the headings and Contact/Get in Touch buttons reuse existing keys) — 322 keys per locale, full EN/NE parity, no duplicates
- README: i18n line now records 322 keys per locale, verified 2026-12-13
- Verified with `tsc --noEmit` (clean after each page) and a full `npm run build` (built in 27.46s, chunk-size warning only)

## 2026-12-12
- i18n: the About page's mission/vision cards, journey and values headings, partnership section, quote, and closing CTA were hardcoded English, so Nepali mode showed English there; 17 new keys in each locale now render them translated (the partner name stays a proper noun, with translated prefix/suffix around it), and the hero Contact button uses the new shared `ctaContactUs` key
- i18n: the About page timeline (all four era labels, titles, and descriptions) was a hardcoded English array outside the component; it now reads 12 new keys per locale from `useLang()`
- i18n: the Education page's section headings, subject cards, schedule rows and free-sessions note, and closing CTA were hardcoded English; 21 new keys in each locale now render them translated (session times stay as clock times; the Programs heading reuses the existing `eduEyebrow` key, whose text it already matched) — 248 keys per locale, full EN/NE parity, no duplicates
- README: i18n line now records 248 keys per locale, verified 2026-12-12
- Verified with `tsc --noEmit` (clean) and a full `vite build` (built in 43.98s, chunk-size warning only)

## 2026-12-11
- i18n: the Contact form's subject `<select>` options were hardcoded English, so Nepali mode showed English options; five new keys in each locale (`contactSubjectGeneral`, `contactSubjectDonate`, `contactSubjectVolunteer`, `contactSubjectPartner`, `contactSubjectVisit`) now render the same five options translated — the existing `contactInquiry1-4` keys describe a different option set and stay untouched
- i18n: the Contact page's remaining hardcoded copy (form heading, response note, success heading, 'send another' button, Program Hours label/value) is now translated via six new keys in each locale (`contactFormTitle`, `contactFormNote`, `contactSentTitle`, `contactSendAnother`, `contactHoursLabel`, `contactHoursValue`); also fixed the phone `PlaceholderNotice` check, which compared the translated label against the literal `'Phone'` and so never showed in Nepali mode — 198 keys per locale, full EN/NE parity, no duplicates
- README: i18n line now records 198 keys per locale, verified 2026-12-11
- Verified with `tsc --noEmit` (clean) and a full `vite build` (built in 14.46s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 63 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); the unused-key count is unchanged at 46 and the dead-code/dead-data flags are unchanged, left untouched pending Saurav's call
- Re-verified: the live-site divergence note still stands — checked today, handofmercy.vercel.app still serves the simplified rewrite (title "Hands of Mercy Nepal, Free Tuition and Meals for Children in Bungamati"), not this repo's 3D build

## 2026-12-10
- README: added `App.tsx` to the project-structure tree and linked this changelog from the Maintainers section

## 2026-12-09
- i18n/a11y: Navbar's Home link was the only hardcoded-English nav label and its menu/language buttons had English-only or missing aria-labels; four new keys in each locale (`navHome`, `navToggleMenu`, `navCloseMenu`, `navSwitchLanguage`) now translate them, and the mobile menu toggle reports `aria-expanded`
- a11y/i18n: Gallery lightbox close/previous/next icon buttons had no accessible names and the Modal close label was hardcoded English; four new keys in each locale (`galleryClose`, `galleryPrev`, `galleryNext`, `modalClose`) now label them translated, and gallery category filters report `aria-pressed` — 187 keys per locale, full EN/NE parity, no duplicates, unused-key count unchanged at 46
- a11y: Get Involved FAQ toggles now report `aria-expanded` and point `aria-controls` at their panels; Stories cards (`role="button"`) now activate on Space as well as Enter, with Space's page scroll prevented
- README: i18n line now records 187 keys per locale, verified 2026-12-09; `@/` import count updated 62 to 63 (Modal now imports `useLang` via the alias)
- Verified with `tsc --noEmit` (clean) and a full `vite build` (built in 30.04s, chunk-size warning only); dead-code/dead-data flags unchanged (`STORIES_DATA` and `FAQS_DATA` still exported but imported by nothing), left untouched pending Saurav's call

## 2026-12-08
- i18n: the Contact form's validation messages ('Required', 'Valid email required', 'Min 10 characters') and the Subject label were hardcoded English, so Nepali mode showed English errors; four new keys in each locale (`contactRequired`, `contactValidEmail`, `contactMinLength`, `contactSubject`) now render them translated — 179 keys per locale, full EN/NE parity, no duplicates, unused-key count unchanged at 46. Verified with `tsc --noEmit` and a full `vite build` (built in 19.33s, chunk-size warning only)
- README: i18n line now records 179 keys per locale, verified 2026-12-08; new note documents the `index.html` SEO head (title 54 characters, meta description 123 characters, both inside the usual limits)
- Re-verified: the live-site divergence note still stands — checked today, handofmercy.vercel.app still serves the simplified rewrite (title "Hands of Mercy Nepal, Free Tuition and Meals for Children in Bungamati"), not this repo's 3D build; the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); the dead-code/dead-data flags are unchanged (`STORIES_DATA` and `FAQS_DATA` still exported but imported by nothing), left untouched pending Saurav's call

## 2026-12-07
- README: the i18n line now records the translation-parity check as verified 2026-12-07 (re-counted today: still 175 keys in each locale, full EN/NE parity, no duplicates)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds (built in 1m 34s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9); `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Framer Motion 12, React Router 7.18); `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the index.html title is still 54 characters
- Re-verified: the 46 unused translation keys are unchanged (same set as 2026-12-06), left untouched pending Saurav's call — no rendered copy changed, so nothing to wire
- Re-verified: the dead-code flag still stands — re-scanned today, the 5 `ui/` primitives, the 6 SVG exports in `svg/Illustrations.tsx`, and the 2 `three/` scenes are still imported by nothing, and `STORIES_DATA` and `FAQS_DATA` are still exported but imported by nothing; nothing deleted, pending Saurav's go-ahead
- Not re-checked today: the live-site divergence note (handofmercy.vercel.app serves the simplified rewrite, not this repo's 3D build) — the live-page fetch returned no readable text, so the title check was not repeated; the note itself is unchanged

## 2026-12-06
- README: the i18n line now records the translation-parity check as verified 2026-12-06 (re-counted today: still 175 keys in each locale, full EN/NE parity, no duplicates)
- Gallery: grid and lightbox images now hide themselves on load error (`onError`), so the six `GALLERY_DATA` paths that were never checked in degrade to clean tiles with title/caption instead of broken-image icons; real photos are still pending from the deployment source. Verified with `tsc --noEmit` and a full `vite build` (built in 1m 14s, chunk-size warning only)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9); `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Framer Motion 12, React Router 7.18); `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands — checked today, handofmercy.vercel.app still serves the simplified rewrite (title "Hands of Mercy Nepal, Free Tuition and Meals for Children in Bungamati"), not this repo's 3D build; the index.html title is still 54 characters
- Re-verified: the 46 unused translation keys are unchanged (same set as 2026-12-05), left untouched pending Saurav's call — checked the rendered copy today and confirmed wiring them would change content, not just translate it: the Get Involved FAQ keys describe a different five-question set than the page's hardcoded donation FAQ, the getInvolved1-3 keys describe Tutor/Supplies/Visit cards the page does not render (it renders Donate/Volunteer/Partner/Spread the Word), and the footer program keys describe a programs column the Footer does not render; the hero/impact/contact/footer keys likewise describe copy rendered nowhere — so they stay flagged, not wired or deleted
- Re-verified: the dead-code flag still stands — re-scanned today, the 5 `ui/` primitives, the 6 SVG exports in `svg/Illustrations.tsx`, and the 2 `three/` scenes are still imported by nothing, and `STORIES_DATA` and `FAQS_DATA` are still exported but imported by nothing; nothing deleted, pending Saurav's go-ahead

## 2026-12-05
- Fix: the placeholder phone "+977 (Official Contact Number to be announced)" was rendered as a `tel:` link in the footer and on the Contact page, so tapping it tried to dial `+977(OfficialContactNumbertobeannounced)`; new `CONTACT_PHONE_HREF` export in `organizationData.ts` is null while the value is not a real number, and both places now render the number as plain text until a real number restores the dial link automatically. Verified with `tsc --noEmit` and a full `vite build` (built in 1m 15s, chunk-size warning only)
- README: CI now correctly says it runs on pushes to `main` and pull requests targeting `main`; new note that the six gallery image paths in `GALLERY_DATA` were never checked in (no `public/` directory in git history), so Gallery images 404 in this repo's build until the deployment source supplies real photos
- CI comment: removed the maintainer's machine-specific local path (`~/workspace/projects/hands-of-mercy-src`) from `.github/workflows/deploy.yml`
- `package.json`: added `"engines": { "node": ">=18" }`, matching the README's "Requires Node.js 18+"; CI already uses Node 20, so no behavior change
- Re-verified: still 175 keys in each locale with full EN/NE parity; the 46 unused translation keys are unchanged (same set as 2026-12-04), left untouched pending Saurav's call; the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); the dead-code flag still stands — the 5 `ui/` primitives, the 6 SVG exports in `svg/Illustrations.tsx`, and the 2 `three/` scenes are still imported by nothing; NEW dead-data flag, same treatment (nothing deleted): `STORIES_DATA` and `FAQS_DATA` in `organizationData.ts` are exported but imported by nothing — StoriesPage renders its stories from the `t.story*` translation keys and GetInvolvedPage renders its own hardcoded FAQ list — flagged for Saurav's go-ahead

## 2026-12-04
- README: the i18n line now records the translation-parity check as verified 2026-12-04 (re-counted today: still 175 keys in each locale, full EN/NE parity, no duplicates)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds (built in 30.74s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Framer Motion 12, React Router 7.18); the 46 unused translation keys are unchanged (same set as 2026-12-03), left untouched pending Saurav's call; the dead-code flag still stands — re-scanned today, the 5 `ui/` primitives, the 6 SVG exports in `svg/Illustrations.tsx`, and the 2 `three/` scenes are still imported by nothing (the two `FloatingParticles` hits are the local helpers defined inside `Classroom3D.tsx` and `ImpactGlobe3D.tsx`, not imports of the standalone file); `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands — checked today, handofmercy.vercel.app still serves the simplified rewrite (title "Hands of Mercy Nepal, Free Tuition and Meals for Children in Bungamati"), not this repo's 3D build

## 2026-12-03
- README: the i18n line now records the translation-parity check as verified 2026-12-03 (re-counted today: still 175 keys in each locale, full EN/NE parity, no duplicates)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds (built in 49.12s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Framer Motion 12, React Router 7.18); the 46 unused translation keys are unchanged (same set as 2026-11-25), left untouched pending Saurav's call; `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands — checked today, handofmercy.vercel.app still serves the simplified rewrite (title "Hands of Mercy Nepal, Free Tuition and Meals for Children in Bungamati"), not this repo's 3D build
- Correction: the repo's `index.html` title is 54 characters, not 55 as the 2026-10-22 entry recorded — still inside the 50-60 SEO title rule
- Dead-code scan (full `src/` import check, see Unreleased note): besides the two already-flagged `three/` scenes, five of the nine `ui/` primitives (`Badge`, `Button`, `CtaSection`, `PageHero`, `SectionHeader`) and all six SVG exports in `svg/Illustrations.tsx` are imported by nothing — only `Container`, `ScrollReveal`, `Modal`, and `PlaceholderNotice` of `ui/` are used; flagged for Saurav's go-ahead, nothing deleted

## 2026-11-25
- README: the i18n line now records the translation-parity check as verified 2026-11-25 (re-counted today: still 175 keys in each locale, full EN/NE parity, no duplicates)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds (built in 17.17s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`); `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Framer Motion 12, React Router 7.18); the 46 unused translation keys are unchanged (same set as 2026-11-23), left untouched pending Saurav's call

## 2026-11-23
- README: the i18n line now records the translation-parity check as verified 2026-11-23 (re-counted today: still 175 keys in each locale, full EN/NE parity, no duplicates)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds (built in 21.63s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports); `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Framer Motion 12); the 46 unused translation keys are unchanged (same set as 2026-11-20), left untouched pending Saurav's call

## 2026-11-20
- README: the i18n line now records the translation-parity check as verified 2026-11-20 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds (built in ~16s, chunk-size warning only); the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)
- Still open, unchanged: 46 translation keys remain unused — the Get Involved FAQ and footer program keys describe copy the components render hardcoded or not at all, and the Contact subject-select options don't match the `contactInquiry1-4` keys — so those were left untouched rather than guessed, pending Saurav's call

## 2026-11-19
- README: the i18n line now records the translation-parity check as verified 2026-11-19 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds; the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)
- Still open, unchanged: 46 translation keys remain unused — the Get Involved FAQ and footer program keys describe copy the components render hardcoded or not at all, and the Contact subject-select options (General Inquiry / Donation / Volunteering / Partnership / Visit Request) don't match the `contactInquiry1-4` keys (General Inquiry / Volunteer / Educational Support / Visit Fellowship) — so those were left untouched rather than guessed, pending Saurav's call

## 2026-11-18
- README: the i18n line now records the translation-parity check as verified 2026-11-18 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: `tsc --noEmit` clean and a full `vite build` succeeds; the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)
- Still open, unchanged: 46 translation keys remain unused — the Get Involved FAQ and footer program keys describe copy the components render hardcoded or not at all, and the Contact subject-select options (General Inquiry / Donation / Volunteering / Partnership / Visit Request) don't match the `contactInquiry1-4` keys (General Inquiry / Volunteer / Educational Support / Visit Fellowship) — so those were left untouched rather than guessed, pending Saurav's call

## 2026-11-17
- i18n: wired the Contact page to the existing translations — sidebar labels, form placeholders, sending state and success message now come from `translations.ts` instead of hardcoded English, so Nepali mode translates them (8 keys: `contactEmailLabel`, `contactPhoneLabel`, `contactLocation`, `contactNamePlaceholder`, `contactEmailPlaceholder`, `contactMessagePlaceholder`, `contactSending`, `contactSuccess`); unused-key count drops from 54 to 46. Verified with `tsc --noEmit` and a full `vite build`, both clean
- Re-verified: still 175 keys in each locale with full EN/NE parity; the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately). Noted for a later decision: 46 translation keys remain unused — the Get Involved FAQ and footer program keys describe copy the components render hardcoded or not at all, and the subject-select options don't match the `contactInquiry1-4` keys — so those were left untouched rather than guessed

## 2026-11-16
- README: the i18n line now records the translation-parity check as verified 2026-11-16 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)


## 2026-11-15
- README: the i18n line now records the translation-parity check as verified 2026-11-15 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)


## 2026-11-14
- README: the i18n line now records the translation-parity check as verified 2026-11-14 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)



## 2026-11-13
- README: the i18n line now records the translation-parity check as verified 2026-11-13 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-12
- README: the i18n line now records the translation-parity check as verified 2026-11-12 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` scripts still match the README (`dev` vite, `build` `tsc && vite build`, `preview` vite preview), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-11
- README: the i18n line now records the translation-parity check as verified 2026-11-11 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged (8 pages + `*` catch-all inside the shared `PageLayout`), the `components/` breakdown still holds (branding 1, layout 3, svg 1, three 13, ui 9), `package.json` scripts still match the README (`dev` vite, `build` `tsc && vite build`, `preview` vite preview), `vite.config.ts` still pins the dev server to port 3000, `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-10
- README: the i18n line now records the translation-parity check as verified 2026-11-10 (re-counted today: still 175 keys in each locale, full EN/NE parity)
- Re-verified: the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), the 9 App.tsx routes are unchanged, `package.json` scripts still match the README (`dev` vite, `build` `tsc && vite build`, `preview` vite preview), `vercel.json` still rewrites all routes to `index.html`, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-09
- README: structure section now names the two top-level `src/` files it omitted — `main.tsx` (app entry point, mounts `App` in StrictMode inside `LanguageProvider`) and `index.css` (Tailwind directives + global styles)
- Re-verified: the EN/NE translation parity still holds (175 keys each), the `src/` totals are unchanged (39 `.tsx` files, 5 `.ts` modules, 62 `@/` imports), and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-08
- README: i18n line now records the translation parity check (175 keys in each locale, full EN/NE parity), counted from `src/data/translations.ts`
- Re-verified: `package.json` versions still match the README (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, React Router 7.18, Framer Motion 12), the 9 App.tsx routes are unchanged, and the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-07
- README: Deployment section now documents the CI workflow (`.github/workflows/deploy.yml` builds and type-checks every push to `main` on Node 20; no deploy jobs since 2026-10-24)
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-06
- README: structure section now states the 9 routes in App.tsx (8 pages + the `*` catch-all to NotFoundPage, all inside PageLayout), counted from `src/App.tsx`
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-05
- README: structure section now names the 9 page components (About, Contact, Education, Gallery, GetInvolved, Home, Impact, Stories + NotFound), counted from `src/pages/`
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-04
- README: structure section now states the full `components/` group breakdown (27 files: branding 1, layout 3, svg 1, three 13, ui 9), counted from `src/components/`
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-03
- README: structure section now documents the vite.config.ts `@` alias to ./src (62 imports) and the dev-server port 3000, counted from the tree
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-02
- README: structure section now names the three/ (13 files) and ui/ (9 primitives) counts, counted from src/components/
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-11-01
- README: structure section now names the 5 .ts modules and the 5 component groups, counted from src/
- Re-verified: package.json versions still match the README tech stack (Vite 6, React 18, TypeScript 5.7, Tailwind 3.4, Router 7.18, Framer Motion 12)

## 2026-10-31
- README: structure section now states the src/ totals (39 .tsx files, 5 .ts modules), counted from the tree
- Re-verified: the live-site divergence note still stands (repo holds the previous 3D build; the simplified site deploys separately)

## 2026-10-30
- README: Getting started now states the dev-server port (http://localhost:3000, from vite.config.ts server.port)
- Re-verified: src/pages/ still holds the 9 page components the README describes (8 routes + 404); React Router 7.18 and TypeScript 5.7 match package.json

## 2026-10-29
- README: pinned Tailwind CSS 3.4 and Framer Motion 12 in Tech stack, matching package.json
- Re-verified the structure note: components/ folders (branding, layout, svg, three, ui) and data/ files (organizationData, translations) all present

## 2026-10-28
- README: pinned the stack in Tech to Vite 6, TypeScript 5.7 and React Router 7.18, matching package.json
- Re-verified the route table and structure note: 9 page components, 8 routes + 404, all listed component folders present

## 2026-10-27
- README: corrected the structure note - src/pages/ holds 9 page components (8 routes + the 404 page), not 8

## 2026-10-26
- README: added a deployment warning — this repo holds the previous 3D build, while the live site serves a simplified rewrite deployed separately via the Vercel CLI, so deploying this repo to production would replace the live site; mirrors the existing CI workflow note
- Re-verified the README route table (8 pages + 404) against `src/App.tsx` — still accurate

## 2026-10-25
- Pushed the 2026-10-24 CI fix (2ab1cde) that had never reached origin: the deploy-preview and deploy-production jobs are gone, CI now runs build + typecheck only, so pushes stop failing on the missing Vercel secret
- Re-verified the README route table (8 pages + 404) against `src/App.tsx` and the React Router 7 claim against `package.json` — still accurate; the dead-code flag (`ImpactGlobe3D.tsx`, `FloatingParticles.tsx` unimported) remains pending Saurav's go-ahead

## 2026-10-24
- Re-audited the dead-code flag with finer precision: `ImpactGlobe3D.tsx` and `FloatingParticles.tsx` are genuinely unimported; `Classroom3D.tsx` (which defines its own local `FloatingParticles` helper) is live via `EducationPage.tsx` — so only the two standalone files remain flagged for Saurav's go-ahead to delete; no files touched
- Re-verified the README route table (8 pages + 404) against `src/App.tsx` — all match; no doc changes needed

## 2026-10-23
- Re-verified the README: route table (8 pages + 404) matches `src/pages/`, React Router 7 claim matches `package.json`, `@/` alias claim still matches the Vite/TS config; the 2026-10-22 dead-code flag (`ImpactGlobe3D.tsx`, `FloatingParticles.tsx` still imported by nothing) remains pending Saurav's go-ahead to delete — no changes made


## Unreleased
- Dead-code finding (pending Saurav's go-ahead to delete; re-scanned 2026-12-07 across all of `src/`, zero import statements for each file): `ImpactGlobe3D.tsx` and `FloatingParticles.tsx` in `src/components/three/` (the standalone file only — `Classroom3D.tsx` and `ImpactGlobe3D.tsx` each define their own local `FloatingParticles` helper); five of the nine `ui/` primitives — `Badge.tsx`, `Button.tsx`, `CtaSection.tsx`, `PageHero.tsx`, `SectionHeader.tsx` (only `Container`, `ScrollReveal`, `Modal`, and `PlaceholderNotice` are imported); and `svg/Illustrations.tsx` (all six exports — `MercyHandSvg`, `BookSvg`, `ChildrenSvg`, `CommunitySvg`, `HeartHandSvg`, `GraduationSvg` — referenced by nothing). The `ui/` primitives and `Illustrations.tsx` were added 2026-09-19 and never wired into a page. Flag for removal rather than silently deleting
- Dead-data finding, same treatment (re-confirmed 2026-12-07): `STORIES_DATA` and `FAQS_DATA` in `src/data/organizationData.ts` are exported but imported by nothing — StoriesPage renders its stories from the `t.story*` translation keys and GetInvolvedPage renders its own hardcoded FAQ list. Flag for removal rather than silently deleting

## 2026-10-22
- Verified all src files carry file-header JSDoc (none missing), README route table (8 pages) and `@/` alias claim match `tsconfig.json`/`vite.config.ts`, and index.html title (55 chars) meets the SEO title rule — no changes needed beyond today's Unreleased note

## 2026-10-21

- Docs: file-header JSDoc on the remaining 26 src files — all 12 3D scenes,
  the shared geometries module, the SVG illustration set, all 9 pages,
  `main.tsx`, `types/index.ts`, and `utils/cn.ts` (every src file now has a
  file header).
- Hygiene note: `components/three/ImpactGlobe3D.tsx` and
  `components/three/FloatingParticles.tsx` are currently not imported by any
  page (each scene is wired to its own page); flagged for the next cleanup
  pass, not deleted today.

## 2026-10-20

- Docs: file-header JSDoc on all 9 UI components, the `LanguageContext` i18n
  provider, the `useCountUp` hook, and the `organizationData`/`translations`
  data modules — continues the 2026-10-19 doc pass.
- Verified the README route table against `App.tsx`: all 8 routes + the
  catch-all 404 match exactly.

## 2026-10-19

- Docs: file-header JSDoc on the app root (`App.tsx`), the layout shell
  (`PageLayout`, `Navbar`, `Footer`), and the `Logo` branding component.

## 2026-10-18

- Footer: removed the dead Privacy Policy / Terms of Service links — no such
  routes exist, and they rendered a blank content area.
- Routing: added a catch-all 404 page (`NotFoundPage`) with English/Nepali
  copy, so unknown deep links show a proper page instead of blank content.

## 2026-10-16

- Docs: added JSDoc to the `cn()` class-name helper and to the `useCountUp`
  hook's options interface and function.
- README: documented the `@/` import alias (maps to `src/` via tsconfig paths
  and the Vite `resolve.alias`).

## 2026-10-12

- Cleanup: removed dead placeholder fields from organization data and dropped
  the orphaned `@heyputer/kv.js` lock entry plus the unused
  `@heyputer/puter.js` dependency.
- Contact page: show a placeholder badge on the phone card.
- README: added `src/utils` to the project structure section.

## 2026-09-19

- Added detailed 3D scenes with Environment, Bloom, shadows, and fog; shared
  geometry utilities; design-token fixes; new Contact3D and Gallery3D scenes;
  PageHero, CtaSection, and SectionHeader components.
- Added detailed 3D scenes (Globe, Community, Classroom, Stories, Volunteer)
  and rounded-3xl design across all pages.
- Minimalist redesign: clean white design, 3D scenes integrated, simple
  typography.
- Redesign frontend: premium dark hero, glassmorphism navbar, glow stats,
  card animations, modern footer.
- Initial commit: Hands of Mercy Nepal website with Vite, React, TypeScript,
  Tailwind CSS, and Vercel CI/CD pipeline.

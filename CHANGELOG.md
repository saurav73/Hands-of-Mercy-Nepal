# Changelog — Hands of Mercy Nepal

## 2026-12-27
- fix: the gallery intro and footer note still called the images "illustrations, not photographs" after the Dec 26 swap to Pexels stock photos; the copy now says plainly that these are stock photographs, not photos of the children who come here
- a11y: the Dec 26 layout sync dropped the skip-to-content link, so keyboard and screen-reader users tabbed through the whole header on every page; the link is back, focusing a `tabIndex={-1}` `<main>` by hand because hash routing owns the URL hash
- a11y: the gallery lightbox declared `aria-modal` but Tab walked out into the page behind it and closing dropped focus to `<body>`; Tab now cycles inside the dialog and focus returns to the thumbnail that opened it
- docs: restored this changelog, which the Dec 26 site sync deleted along with the old layout; entries before 2026-12-27 remain in git history
- Verified with `tsc --noEmit` (clean) and a full `npm run build` (built in 4.82s)

# Homepage usability implementation plan

> Execute inline using executing-plans, with build and browser verification.

**Goal:** Improve entry hierarchy, mobile browsing and first content display.
**Architecture:** Keep Vue components and existing branding; use native anchors and details, responsive flow layout, and independent background loading.
**Tech Stack:** Vue 3, Pinia, Vite, SCSS.
**Spec:** User approved the three priorities in conversation, requested retaining right-click blocking and removing Bilibili.

## Constraints
- Preserve fries logo, handwritten title, wallpaper style, right-click blocking and existing destinations other than Bilibili.
- Work in the current preview workspace; no deployment or commits.
- Do not add dependencies or implementation-mirroring tests for these reversible UI changes.

## Tasks
- [x] Group primary sites and tools, move statistics to footer, use standard anchors and remove Bilibili.
- [x] Stack mobile content with reachable links, retain desktop columns, support scrolling on short screens.
- [x] Render content independently of wallpaper; discover local backgrounds automatically; avoid repeated fallback failures; replace global middle-click interception with an explicit wallpaper control.
- [x] Build, inspect diff, verify desktop/mobile and background failure behavior where browser tooling allows.

## Review focus
- Narrow screens keep logo, labels and all destinations reachable.
- Expanded tools and short desktops do not overlap footer.
- Failed backgrounds cannot block main content.
- Native link middle-click works and right-click remains blocked.
- Wallpaper mode has a reachable exit on touch devices.

## Verification results
- Vite production build passed; changed Vue components passed ESLint; git diff --check passed.
- Browser checked 320, 360, 720, 800 and 1280 CSS-pixel widths: no horizontal overflow, primary labels and fries logo visible, expanded tools above footer.
- Browser verified right-click cancellation, absence of Bilibili, main/navigation visibility after a simulated wallpaper error, and same-URL fallback visibility.
- Independent review found mobile music reachability and same-URL wallpaper loading regressions; both corrected and checked in browser.
- Existing weather request failures, an external request rejection and TimeCapsule percentage type warnings remain outside this change.
- Local preview only; no commit or deployment. Original untracked wallpaper assets retained.

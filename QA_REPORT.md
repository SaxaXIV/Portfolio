# Quality Assurance Test Report — SAXA XIV Portfolio

- **Application:** SAXA XIV — The Experience Collection (`Joshua Kyle C. Dimayuga`)
- **Build Under Test:** Vite 6 production build (`dist/`) served via `vite preview --port 4173`
- **Verification Environment:** Chromium (`browser` QA subagent) across 8 target viewports + Node.js unit test (`src/utils/collectionStorage.js`) + Google Lighthouse CLI (Headless Chrome)

---

## Summary of Measured Metrics

| Metric / Audit | Verified Result |
| :--- | :--- |
| **Lighthouse CLI (Final Post-Edit Build)** | **Performance `93`** (`FCP: 2.2 s`, `LCP: 2.2 s`, `TBT: 140 ms`, `CLS: 0`), **Accessibility `98`**, **Best Practices `100`**, **SEO `100`** |
| **Opening Preloader & Click Transitions** | `#030303` dark preloader wordmark clip-path reveal + bottom progress bar + curtain wipe on fresh load; `TransitionContext` + `TransitionOverlay` radial ink click pulse + directional wipe transitions between sections & dossiers |
| **Pinned Horizontal Services Scroll** | 4-panel horizontal ScrollTrigger track (`lg+`) with live `theme-2` (Design `#efeeeb / #2b5164`) -> `theme-3` (Engineering & QA `#f2ebde / #90211d`) transitions, rotating pixel-asterisk bridge box, & compact `2×4` mobile grid |
| **Strict Unlock-Gated Archive (`#more-experiences`)** | Absent from DOM at `00 / 14` & `01 / 14`; mounts strictly below `#collection` and above `<footer>` at `14 / 14` with all 9 exact entries, directional wipe highlight, & eager `3:2` floating preview; removed immediately upon Reset |
| **Recruiter 30-Second Access** | Immediate navigation & hero action buttons to Featured Projects (`#projects`), BiteBalance (`bitebalancever17.netlify.app`), Techedify QA Internship, ATS Résumé (`public/resume.pdf` — `70,634` bytes), and Contact without completing the collectible card game |
| **Outside Slide-to-Rip Collectible Packs** | Starts cleanly at `00 / 14` (`saxa_xiv_collection_v2`); outer dark-and-gold tear strip (`SLIDE TO RIP →`) unlocks on drag without duplicate counting, persists in `localStorage`, and unlocks **THE GOLDEN XIV** (`SAXA-XIV-Golden-Card.png`, `1,578,483` bytes) at `14 / 14` |
| **Scroll-Driven Theme Architecture** | Verified dynamic `<html data-theme>` transitions (`theme-1` Swiss Paper -> `theme-2` Warm Stone & Slate-Teal -> `theme-3` Warm Cream & Deep Crimson -> `theme-collection` Museum Stone) + Lenis + GSAP ScrollTrigger |
| **Responsive Layout (All 8 Viewports)** | `0 px` horizontal overflow (`scrollWidth <= innerWidth`), zero clipped header or mobile nav elements across `1920×1080`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, and `375×667` |
| **Console & Visible Image Integrity** | **0** browser console errors; **0** broken visible images (`profile1.jpg`, `starbucks.jpg`, `architecture1.jpg`, `guitar.jpg`, `gaming.jpg`, `sports.jpg`, `anime-marvel.jpg`, `bitebalance-desktop.png`, `bitebalance-register.png`, `resume-preview.png`) |

---

## Detailed QA Test Matrix

| Test ID | Test Scenario | Expected Result | Actual Result | Status | Evidence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **QA-01** | Production build (`npm run build`) | Clean Vite production bundle with code-split modals & assets | Built cleanly in `3.58s` (`dist/index.html`, CSS, JS chunks, media assets) | **PASS** | Vite CLI output |
| **QA-02** | Dark curtain Preloader & Skip Intro | Brief `#030303` preloader with progress bar and immediate `Skip Intro` | Verified `SAXA XIV`, mixed serif typography, and immediate skip reveal | **PASS** | Browser QA + `Preloader.jsx` |
| **QA-03** | Swiss Hairline Grid Hero (`1440×900`) | Monumental `Joshua Kyle C. Dimayuga`, `2026` grid, `profile1.jpg`, `Building Experiences.`, stats, CTAs | Verified `theme-1` crisp white ground, `PROFILE` badge, vertical tag, CTAs | **PASS** | `final-hero-desktop.png` |
| **QA-04** | Featured Work & Scroll Themes (`#projects`, `#about`) | Asymmetric project showcase, parallax media, dynamic `theme-1` / `theme-2` / `theme-3` transitions | Verified all 4 featured works + `#about` photos + Design & Engineering hairline grids | **PASS** | `final-projects-desktop.png` |
| **QA-05** | Outside Slide-to-Rip Pack & Duplicate Prevention | Count starts at `00 / 14`; dragging `SLIDE TO RIP →` increments to `01 / 14` once and persists on refresh | Dragging opened Card 01 (`01 / 14`), persisted after reload, re-opening stayed `01 / 14` | **PASS** | Browser QA |
| **QA-06** | Collection Filters, Shuffle & Deck/Grid Toggle | 5 discipline filters (`All`, `Web Development`, `Design`, `Animation`, `Quality Assurance`), `Uncollected Only`, `Shuffle`, `Deck View` / `Grid View` | Filters returned `14 / 7 / 10 / 4 / 4` cards (`6` uncollected for Web Dev while 1 collected); `Deck View` & `Grid View` toggled cleanly | **PASS** | `final-collection-deck.png` |
| **QA-07** | Card Detail Modal & Light-Theme Contrast | Cards 01–14 open with accessible close, `Prev`/`Next`, `Share URL`, and readable contrast | Verified Card 01 & Card 12 high-contrast paper/ink layout; `Escape` closed modal cleanly | **PASS** | `final-detail-modal.png` |
| **QA-08** | Card 12 Résumé Preview & Blob PDF Download | Hero/Footer `View Résumé` opens dossier directly; `Download PDF` fetches `/resume.pdf` | Verified `/assets/resume-preview-CPLMRrTR.png` (`670×868`) & HTTP `200` download (`Joshua-Kyle-C-Dimayuga-Resume.pdf`, `70,634` bytes) | **PASS** | Browser QA |
| **QA-09** | Card 14 Contact Validation & Email Fallback | Empty submit surfaces 4 field errors; unconfigured backend shows honest `mailto:` fallback | Empty submit raised all 4 error alerts; verified `Email-Client Fallback Mode` & `mailto:kyle.dimayuga18@gmail.com` | **PASS** | Browser QA |
| **QA-10** | Full Collection (`14 / 14`), Golden XIV & Reset | Unlock **THE GOLDEN XIV** at `14 / 14`; PNG downloads; Collection Drawer reset clears to `00 / 14` | Downloaded `SAXA-XIV-Golden-Card.png` (`1,578,483` bytes); Reset Collection returned to `00 / 14` | **PASS** | `final-golden-xiv.png` |
| **QA-11** | Negative `localStorage` Edge Cases | Unavailable storage, throwing getters/setters, malformed JSON, & duplicate/invalid IDs fail safely | `readPersistedCollection` sanitized `[999, -1, 'abc', 1.5, 2, 2, 14]` to `[2, 14]` & handled `null`, throwing storage, and `'{bad-json'` safely | **PASS** (Node unit check) | `ALL_STORAGE_EDGE_CASES_PASSED` (`src/utils/collectionStorage.js`) |
| **QA-12** | Responsive Verification across 8 Viewports | Zero clipping, zero nav overlap, zero horizontal overflow across desktop/tablet/mobile | All 8 viewports passed (`scrollWidth <= innerWidth`) after fixing `768×1024` header & `375`–`430px` mobile nav clipping and vertical tag wrapping | **PASS** (Fixed & Re-verified) | `final-hero-mobile.png`, `final-collection-mobile.png` |
| **QA-13** | Reduced Motion & Keyboard Focus | Visible focus rings on `Tab`, `Escape` closing, `prefers-reduced-motion` safety | Keyboard focus & `Escape` verified in Chromium; `@media (prefers-reduced-motion: reduce)` & `useReducedMotion` guard animations & Lenis (`emulateMedia` not exposed in sandbox browser) | **PARTIAL** | `src/styles/index.css`, `src/hooks/useReducedMotion.js` |
| **QA-14** | Lighthouse Final Audit (`http://localhost:4173`) | Scores >= 90 across Performance, Accessibility, Best Practices, SEO | **Performance: 93, Accessibility: 98, Best Practices: 100, SEO: 100** | **PASS** | Headless Chrome Lighthouse CLI (`CLS: 0`, `TBT: 140 ms`) |

---

## Defects Caught & Resolved During Visual Comparison & QA

1. **Tablet (`768×1024`) Header Overflow (`Navbar.jsx`, `EditorialFooter.jsx`):**
   - *Finding:* At `768px`, the inline desktop links (`01. Home`..`06. Contact`) pushed the `00 / 14` badge and sound toggle past the right edge.
   - *Fix:* Raised the inline top navigation breakpoint to `lg:` (`1024px`) so tablets cleanly receive the centered frosted bottom nav bar (`pb-24 lg:pb-10` on footer), then re-verified zero clipping (`736px <= 760px`).
2. **Mobile (`375px`–`430px`) Bottom Nav `"Contact"` Clipping (`Navbar.jsx`):**
   - *Finding:* Tight fixed spacing caused the 6th bottom nav link (`Contact`) to clip visually at `"Contac"` inside `390×844` and `375×667`.
   - *Fix:* Adjusted mobile nav flex justification (`justify-between gap-1 px-1`) and editorial serif link sizing (`text-[13.5px] sm:text-base`), verified unclipped at `430×932`, `390×844`, and `375×667`.
3. **Hero ScrollTheme Reset, Suit `"PROFILE"` Badge Contrast & Mobile Vertical Tag Wrapping (`App.jsx`, `Hero.jsx`, `ProjectsShowcase.jsx`, `CardVisual.jsx`):**
   - *Finding:* Navigating upward missed `theme-1` if Hero lacked `data-scroll-theme="theme-1"`, the `PROFILE` tag blended against the black suit, `WEB · UI/UX · QA` wrapped onto 2 columns on `390px`, and `ProjectsShowcase` used a dark card box for the light collector redesign.
   - *Fix:* Added `data-scroll-theme="theme-1"` and `ScrollTrigger` `onToggle` + refresh listeners, added an opaque light pill frame on `PROFILE`, enforced `whitespace-nowrap` on the vertical tag cell, harmonized `SaxaShowcaseVisual` to light collector cards, and added `imgRef.current?.complete` load check in `CardVisual.jsx`.
4. **Lighthouse WCAG Color Contrast on Muted Labels (`ProjectsShowcase.jsx`, `ExperienceCard.jsx`, `src/styles/index.css`):**
   - *Finding:* Lighthouse flagged `color-contrast` on `#C99A00` / `#7D7D7D` small mono labels on `#FFFFFF` / `#F6F5F1` (initial Accessibility `96`).
   - *Fix:* Darkened small light-surface accent labels to `#7A5C00` and updated `--ink-muted` across themes (`#595959`, `#385a6b`, `#6e3330`, `#54524d`). Re-measured Lighthouse Accessibility **`100`** (`99 / 100 / 100 / 100`).

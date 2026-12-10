# Rachry Technologies website enhancement

The existing React, React Router and Vite project now prerenders 11 public pages and a 404 with the cinematic design. The work was built and tested locally on 9 December 2026.

## Page treatments

| Page | Main interaction or design change |
| --- | --- |
| Home | Split headline, draggable chrome knot, course and service links, reactive lighting, technology marquee and keyboard-operable horizontal card rail |
| About | Layered identity mark, founder shortcut, portrait reveal and responsive founder photograph |
| Our Strategy | Floating stack of plates and a sticky introduction alongside the three pillars on wider screens |
| Software & IT | Circuit sculpture and interactive service cards |
| Creative & Design | Petal sculpture with slower rotation and staggered section reveals |
| Digital Marketing | Wave sculpture with an angled orbit and a scroll-revealed process |
| Student Zone | Folded loop sculpture, keyboard-accessible résumé file selection and an email draft handoff |
| Internship | Animated count of the 12 actual domains, program and application shortcuts, visible focus and completion feedback |
| Contact | Signal rings, direct enquiry shortcut, focus feedback, validation and a success state following provider acceptance |
| Privacy Policy | Expandable section index, anchored clauses and a vertical reading guide |
| Terms & Conditions | Expandable section index and numbered clauses separated by horizontal rules |
| 404 | Interrupted rings, animated headline and a return-home link |

The shared layer adds a first-visit navigation logo reveal, route wipe, scroll progress, cursor labels, magnetic controls, pointer-following lighting and a click ripple. Desktop smooth scrolling uses Lenis and GSAP ScrollTrigger on one animation clock. Touch input uses native scrolling. The sculptures use images rendered from 3D geometry, with CSS perspective and pointer or keyboard rotation.

## Media and performance

| Asset | Original | Delivered version |
| --- | ---: | ---: |
| Homepage film, desktop | 11,310,356 bytes | 526,059 bytes (95.3% smaller) |
| Homepage film, mobile or tablet | 11,310,356 bytes | 196,374 bytes (98.3% smaller) |
| Navigation wordmark | 94.8 KB | 9.7 KB |
| Founder portrait | 1.97 MB | 13.8 KB |

The homepage films preserve the full 30-second loop and use an 8.9 KB first-frame image. Desktop browsers have the original MP4 as a compatibility fallback. The four service films have compact desktop encodes. Offscreen and background-tab videos pause. Reduced-motion preferences suppress decorative video playback, scroll smoothing, custom cursors and animated headings. Small sculptures range from 29 to 39 KB. The existing Inter font is served locally with its OFL license.

## Verification

- The production build verifies prerendered content, one H1 per public page, unique page titles and descriptions, canonical URLs, JSON-LD, social metadata, sitemap, robots, internal links, anchors and responsive homepage video byte budgets.
- The HTTP suite checks the 11 public URLs, redirects and real 404 responses for missing pages and the explicit error page.
- The browser checks cover Chrome at 1440 × 900, 768 × 1024 and 390 × 844. They check image loading, horizontal overflow, heading motion, responsive video selection, mobile menu and Escape, keyboard menu operation, the skip link, route navigation, card scrolling, pointer and keyboard sculpture rotation, legal anchors and reduced motion.
- Contact form checks exercise required fields, a rejected request, retained input and a successful retry. Internship checks exercise domain preselection, the email-only plan, validation and a simulated Google Forms submission. Résumé checks exercise keyboard file selection and the resulting email draft.
- Production provider responses were simulated locally. Actual inbox receipt, Google indexing and real-device Safari or Firefox behavior require separate verification.

## Build and lab results

The production build, lint, all seven unit tests and both SEO verification scripts passed. The final Chrome run passed all 36 viewport/route combinations without page-width overflow or uncaught application errors.

The local production homepage scored **83/100 for performance** and **100/100 for accessibility** in Lighthouse 13.7 mobile emulation. First Contentful Paint was 1.4 s, Largest Contentful Paint was 4.8 s, Total Blocking Time was 0 ms and Cumulative Layout Shift was 0. The largest paint is the remaining measured performance limitation. The audit blocked analytics requests. Hosting, network conditions and device hardware will affect field results.

## Modified files

Paths below are relative to the project root and cover the cinematic implementation and its verification.

| Area | Files |
| --- | --- |
| Application and dependencies | `package.json`, `package-lock.json`, `index.html`, `src/main.jsx`, `src/index.css` |
| Motion and artwork components under `src/components/animations/` | `CardRail.jsx`, `ChapterMark.jsx`, `CountReel.jsx`, `MotionTitle.jsx`, `Sculpture.jsx`, `StageFilm.jsx`, `motion.css`, `rail.css`, `pointer.js`, `runtime.js`, `scrollDriver.js`, `useMotionScroll.js` |
| Layout under `src/components/layout/` | `CinematicMotion.jsx`, `Layout.jsx`, `Navbar.jsx`, `Footer.jsx`, `ScrollToTop.jsx` |
| Homepage and shared sections | `src/components/home/Hero.jsx`, `About.jsx`, `Services.jsx`, `Technologies.jsx`, `WhyRachry.jsx`, `src/components/shared/Process.jsx` |
| Company, contact and legal pages under `src/pages/` | `AboutUs.jsx`, `OurStrategy.jsx`, `Contact.jsx`, `PrivacyPolicy.jsx`, `TermsConditions.jsx`, `NotFound.jsx` |
| Service pages under `src/pages/services/` | `SoftwareIT.jsx`, `CreativeDesign.jsx`, `DigitalMarketing.jsx`, `StudentZone.jsx` |
| Internship under `src/features/internship/` | `InternshipPage.jsx`, `ApplicationForm.jsx` |
| Artwork and fonts | `src/assets/sculptures/{knot,circuit,bloom,signal,relay}.webp` and their `-small.webp` variants, `src/assets/rachry-wordmark.webp`, `src/assets/founder-portrait.webp`, `public/fonts/inter-latin.woff2`, `public/fonts/OFL.txt` |
| Films under `src/assets/videos/` | `hero-bg-studio.webm`, `hero-bg-mobile.webm`, `hero-bg-poster.webp`, `It-studio.webm`, `Creations-studio.webm`, `Digitalmarketing-studio.webm`, `Students-studio.webm` |
| Rendering and verification under `scripts/` | `render-sculptures.py`, `preview.mjs`, `verify-build.mjs`, `verify-http.mjs` |

## Run locally

From the project root, run `npm run dev` for development. Use `npm run build` followed by `npm run preview` for the production preview. Run `npm test`, `npm run lint` and `npm run test:seo` for repeatable checks.

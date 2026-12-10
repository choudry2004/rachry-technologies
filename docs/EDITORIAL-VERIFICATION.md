# Editorial redesign verification

## Scope

The existing React, Vite and static prerender project serves 11 public routes and a custom 404. Public page copy was compared with the pre-redesign HTML. All twelve main-content comparisons retained the original words in order. The local preview returned 200 for each public route and 404 for an unknown URL.

## Route review

| View               | Main change                                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Home               | Two-line display headline, interactive sculpture and responsive film, linked service index, technology and process rails.       |
| About              | Identity chapter, founder portrait and structured founder information, company details and service principles.                  |
| Our Strategy       | Layered opening artwork, a desktop sticky chapter and a keyboard-accessible process rail.                                       |
| Contact            | Contact chapter and registered office details lead into a labelled enquiry form with inline errors, retry and success feedback. |
| Internship         | Programme chapter, animated domain count, fee and duration details, FAQs and application form.                                  |
| Software & IT      | Circuit sculpture and a service catalogue covering development, automation, maintenance and business systems.                   |
| Creative & Design  | Sculptural opening and service groups for design, presentation, social, print and video.                                        |
| Digital Marketing  | Service groups for acquisition, analytics, local search and content, with the existing enquiry links.                           |
| Student Zone       | Project, documentation and training catalogue, internship link and resume enquiry flow.                                         |
| Privacy Policy     | Clause headings, expandable contents and original anchors within a shared legal reading layout.                                 |
| Terms & Conditions | The same legal reading layout with its own contents, clauses and metadata.                                                      |
| 404                | A dedicated recovery page with the home action, noindex metadata and HTTP 404.                                                  |

## Source changes

| Area          | Principal files                                                                                                                                                                           |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design system | `src/styles/{tokens,reset,typography,utilities,editorial,global}.css`, `src/components/layout/masthead.css`, `src/components/sections/{hero,chapters}.css`, `public/fonts/`               |
| UI and shell  | `src/components/ui/`, `src/components/layout/{PageShell,Navbar,MenuOverlay,Footer,Preloader,PageTransition}.jsx`                                                                          |
| Motion        | `src/components/animations/`, `src/hooks/useMediaQuery.js`, `src/hooks/useReducedMotion.js`                                                                                               |
| Page content  | `src/pages/`, `src/data/`, `src/components/sections/`, including `ServiceCatalogue`, `ServiceHero`, `FeatureList`, `ProcessTimeline` and `LegalDocument`                                  |
| Forms         | `src/components/forms/`, `src/hooks/{useContactForm,useInternshipForm}.js`, `src/data/form-fields.js`, `src/lib/contact-validation.js`                                                    |
| Build and QA  | `scripts/{generate-seo,preview,verify-build,check-no-arrows}.mjs`, `tests/{primitives,no-arrows}.test.js`, `vite.config.js`, `eslint.config.js`, Prettier configuration and npm manifests |
| Documentation | `README.md`, `docs/ARCHITECTURE.md`, `docs/TYPE-AND-ICONS.md`, this report                                                                                                                |

The old App and index stylesheets, unused SEO wrapper and template SVGs were removed. Route files and public copy moved into route directories and structured data modules. Four repeated service catalogue components were replaced by one parameterised section. The development styleguide shows UI primitives, motion samples, and an optional live preview of each composition.

## Verification results

- Formatting, ESLint, client and server builds, prerendering, the arrow guard and all 14 unit tests passed.
- Each view was opened using Chromium at 1440 × 900, 820 × 1180 and 390 × 844. Checks covered headings, local fonts, images, horizontal overflow and client exceptions.
- Interaction checks covered keyboard navigation, the modal menu and focus restoration, native disclosures, horizontal rails, the development styleguide, reduced motion, contact validation and provider failure/retry/success, internship application and resume email preparation.
- Production checks covered titles, descriptions, canonical URLs, social metadata, structured data, internal links, local assets, robots, sitemap and 404 indexing. The styleguide was confirmed available on the development server and returns 404 on the production preview.
- The homepage selects a 526 KB desktop or 196 KB mobile WebM. The original film remains available as a format fallback. A responsive image preload and self-hosted fonts support the first render.
- The final mobile homepage Lighthouse run on the compressed local preview scored 100 performance, 100 accessibility, 100 best practices and 100 SEO, with a 1.3 s largest contentful paint and zero cumulative layout shift. The run used simulated mobile throttling and blocked the external tag-manager request. Measurements apply to this build and test environment.
- Form-provider responses were simulated. Live email delivery, field performance and production hosting require a deployment. No external enquiry or application was sent.

# Architecture

## Runtime and content

React Router uses the registry in `src/config/routes.jsx`. The same component tree serves the Vite client and the static renderer in `src/entry-server.jsx`. The renderer waits for lazy route components before generating HTML. React hydrates that HTML on ordinary page loads.

| Directory                    | Responsibility                                                                               |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| `src/pages/`                 | Public route composition and the development styleguide                                      |
| `src/data/`                  | Company information, navigation, homepage content, internship catalogue and SEO records      |
| `src/data/copy/`             | Page copy, lists, legal clauses and service-specific media selections                        |
| `src/components/ui/`         | Ref-forwarding semantic primitives, buttons, icons and native disclosures, tabs and dialogs  |
| `src/components/sections/`   | Shared service hero, feature list, legal reader, process rail and route-specific sections    |
| `src/components/layout/`     | Page shell, masthead, modal navigation, footer and brand signature and route transitions     |
| `src/components/forms/`      | Contact, internship and resume forms with labelled field controls                            |
| `src/components/animations/` | Masked headings, media playback, counter, sculpture, pointer and lazily loaded scroll driver |
| `src/features/internship/`   | Application state, programme configuration, validation and submission adapter                |
| `src/hooks/`, `src/lib/`     | Contact state, SEO updates, analytics, conversion and provider integration                   |
| `src/styles/`                | Design tokens, local fonts, reset, typography, layout and shared control styling             |
| `scripts/`, `tests/`         | Prerendering, HTTP/SEO verification, artwork guard and regression tests                      |

## Design system

Instrument Serif renders headings and Inter renders text and controls. Both are self-hosted under `public/fonts/` with their licenses. Surfaces use `--paper` and `--canvas`. Text uses `--ink` and `--muted`. Cobalt `--accent` supplies `--icon-color`; `--tint` is its pale companion. The footer scopes these tokens for its contrast band. Fluid type roles use `--fs-*`, and shared layout uses `--gutter`, `--gap`, `--section` and `--container`. Shared layout, hero and chapter styling lives alongside the components in masthead.css, hero.css and chapters.css. The home composition uses twelve columns, while narrower screens stack the text and media. Tailwind utilities compose local spacing and grids.

## Extending the site

**A new page** needs a copy module, a thin page component and a registry entry. Add the SEO record in `src/data/seo.js` so prerendered HTML, canonical URLs and the sitemap agree. The build checks the registries against each other. Register development-only tools inside the `import.meta.env.DEV` branch in App.

**A new section** receives structured data as props. Use the UI barrel for the semantic section, container, heading, card, icon and action controls. Keep form state and external services outside presentation components. Use PascalCase filenames for components, camelCase for hooks with a `use` prefix and kebab-case for styles. Use the `@/` alias in bundled components and relative ESM imports for modules executed directly by Node.

**A new animation** can compose Reveal, Parallax, Magnetic, TiltCard and SpotlightCard from the animation barrel. Each shares a single site-wide runtime. Lower-level integrations can reuse the existing `data-reveal`, `data-tilt`, `data-stage` or `data-cursor` behavior. The runtime observes new route content. Register cleanup for event listeners, observers, animation frames and GSAP triggers. The server renders readable content before motion starts. Use transform and opacity, respect reduced motion, and keep pointer tracking off touch devices.

**Arrow artwork is prohibited.** Use labelled previous/next controls, a plus/minus disclosure, text links or numeric indices. `scripts/check-no-arrows.mjs` scans source, public files and built client output. Keyboard event names for native navigation are valid. Review new raster artwork visually as part of route QA.

## Verification

Run `npm run verify` before deployment. Review Home, About, Strategy, Contact, Internship, all four service pages, both legal documents and the 404 view at desktop, tablet and phone widths. Exercise the modal menu with keyboard and touch, native form validation, provider failure and reduced motion. Use mocked providers for local test submissions.

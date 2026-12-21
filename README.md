# Rachry Technologies

A React and Vite studio website with statically rendered HTML for each public URL. Node.js 22.12 or later is required.

Official website: https://www.rachrytechnologies.com/

## Local setup

```sh
npm ci
npm run dev
```

The development server prints its local URL. Open `/styleguide` there to inspect the primitives and interaction states.

## Checks and production

| Script                    | Purpose                                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------- |
| `npm run format`          | Apply the repository’s Prettier configuration                                                  |
| `npm run lint`            | Check JavaScript, JSX and import ordering with ESLint                                          |
| `npm test`                | Run the Node tests and arrow guard                                                             |
| `npm run build`           | Build client and server bundles, prerender pages, verify SEO and scan the production artifacts |
| `npm run check:no-arrows` | Check source, public files and existing client artifacts for arrow artwork                     |
| `npm run check:seo`       | Verify metadata, structured data, links, HTTP status and redirects from the latest build       |
| `npm run verify`          | Run formatting checks, lint, production build, tests and local SEO checks                      |
| `npm run preview`         | Serve the existing production build on port 4173                                               |

Deploy the contents of `dist/` after verification. On Vercel use `npm run build` as the build command and `dist` as the output directory. The existing clean-URL configuration serves the prerendered HTML. The host must return `404.html` with HTTP 404 for unknown paths. The server build in `dist-ssr/` is a build-time dependency only. To check the deployed domain, run `npm run test:live`.

See [Architecture](docs/ARCHITECTURE.md) for the content model, tokens and extension points.

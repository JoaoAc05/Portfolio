# João A. Cordeiro — Portfolio 2.0.1

Bilingual portfolio about software engineering, innovation, process improvement and applied education. Backend is a specialization, not a limit on the work presented here.

**Production domain (planned):** [joaoac.com.br](https://joaoac.com.br)

## Technology and architecture

- React 19, TypeScript and Vite.
- Fully static delivery: the build generates each localized page in HTML, including project and article details. The browser hydrates only the interactive interface; no Express server or cold start is required.
- EN and PT-BR, with explicit locale URLs. English is the default unless the browser advertises Portuguese or the visitor has saved a language preference. The language switch preserves the current page and stores the preference locally. No translation API or IP geolocation is used.
- SEO: localized canonical URLs, hreflang, page-specific metadata, Open Graph, generated sitemap, robots.txt and legacy route redirects.
- Genuine screenshots from live projects, on-demand website previews, responsive layouts, light/dark theme, keyboard navigation and reduced-motion support.
- No contact database or mail service: the form opens a draft in the visitor's email client. It does not claim to send a message.

## Run locally

Node.js 24 and pnpm 11.25.0 (the version is pinned in package.json):

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Check, test and build:

```bash
pnpm format:check
pnpm check
pnpm test
pnpm build
node --experimental-strip-types scripts/verify-build.mjs
pnpm preview
```

Open the address displayed by Vite. The default production base is `/`. To simulate repository-based Pages locally, build with `BASE_PATH=/Portfolio/ pnpm build` (PowerShell: `$env:BASE_PATH='/Portfolio/'; pnpm build`). Reset the variable before building for the custom domain.

## GitHub Pages migration

1. Back up your current branch. On a new migration branch, replace the previous tracked source with this complete project, including the hidden `.github` directory and lockfile. Keep the existing repository's `.git` directory, history and license. Remove the legacy server, UI files and lockfiles that are no longer part of the new source. Do not copy `node_modules`, `dist` or `.prerender`.
2. Run the checks and preview locally. Commit and merge into `main` when satisfied.
3. In the repository, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` runs checks, builds and verifies the static pages, generates SEO files and publishes `dist` on every push to main. It can also be run manually.
5. Configure `joaoac.com.br` as the custom domain in **Settings → Pages** after completing GitHub's required verification and DNS setup. The generated CNAME is provided, but it is not a substitute for the repository setting. Set apex DNS records and optionally the `www` CNAME according to GitHub's current instructions, and enable HTTPS when available. See [GitHub Pages custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages).
6. When the custom domain is configured, rerun the workflow. `configure-pages` provides the correct base path automatically. The site also supports a project path such as `/Portfolio/` during testing; canonical metadata targets the intended production domain.
7. Only retire the Render deployment once GitHub Pages and the custom domain load correctly, including deep routes.

## Content management

- `client/src/data/content.ts`: Portuguese originals, project URLs, technologies, categories, status, experience, education and articles.
- `client/src/data/content.en.ts`: English translations keyed by the same IDs. Add matching entries when creating new items.
- `client/src/data/localized.ts`: localized data accessors and public contact information.
- `client/src/routes.ts`: localized paths and routing utilities.
- `client/public/images/`: optimized original portrait and screenshots of landing pages.
- `scripts/prerender.mjs`: generates all localized routes, sitemap, metadata and legacy aliases. Project and article IDs remain stable.

The order of projects in `projectsData` determines their order within each category. Set `isFeatured: true` for the projects to display on the home page. Projects in the `web` category appear in a responsive horizontal carousel on the projects page; other categories retain their grids.

For landing pages, update `demoUrl` to the company's eventual own domain. For projects with a separate published application, set `demoUrl` to the final subdomain and `repositoryUrl` to the repository, if public. An interactive preview embeds the live website only after activation; if the external host blocks framing or navigation, the original-site link remains available.

For scientific publications, set `type: "article"`, `originalLanguage: "pt"` or `"en"`, `englishAbstract`, and the source text in `content`. The manuscript body remains in the original language in both locale routes. The English abstract will be displayed in the English summary and can be shown on the Portuguese page. Add optional translated metadata in `content.en.ts`. For general technical discussions use `type: "discussion"` and supply a full English translation.

## Routes

| English           | Português         |
| ----------------- | ----------------- |
| /en/              | /pt/              |
| /en/projects/     | /pt/projetos/     |
| /en/projects/:id/ | /pt/projetos/:id/ |
| /en/experience/   | /pt/profissional/ |
| /en/education/    | /pt/formacao/     |
| /en/articles/     | /pt/artigos/      |
| /en/articles/:id/ | /pt/artigos/:id/  |
| /en/contact/      | /pt/contato/      |

Existing unprefixed Portuguese paths are generated as redirects to their equivalent Portuguese pages.

## Release notes — 2.0

- New professional narrative and visual identity, with typographic wordmark.
- Selected work categorized by technical and digital experience; detailed case studies and project filters.
- Three published landing pages with authentic screenshots and interactive live previews.
- Separate academic, professional and writing sections.
- Static architecture with automatic Pages deployment and multilingual SEO.

## Release notes — 2.0.1

- Localized country labels (Brazil in English, Brasil in Portuguese) and removed the footer technology attribution.
- Added Google PageSpeed Insights reports for Orcontec and Serigraff, based on screenshots dated December 27, 2026. No results are shown for projects without a supplied report.
- Formatted source code and added Prettier commands for consistent future changes.
- Explicitly approved the esbuild installation script through `pnpm-workspace.yaml` for pnpm 11.

## Maintaining PageSpeed results and code style

The optional `pageSpeed` property in `client/src/data/content.ts` stores the test date and numeric mobile/desktop scores once, shared by both languages. Edit this property when a new PageSpeed Insights report is available; leave it undefined for projects with no verified report. The reusable `PageSpeedMetrics.tsx` component handles localization and display.

Run `pnpm format` before committing changes. Run `pnpm format:check` to verify formatting without editing files. Generated build files and the generated pnpm lockfile are excluded from formatting.

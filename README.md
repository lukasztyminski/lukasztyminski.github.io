# lukasztyminski.github.io

My personal site: https://lukasztyminski.github.io (Polish) and https://lukasztyminski.github.io/en/ (English).

Built with Astro and no client-side framework. The only JavaScript is the variable-font effect on the name in the hero and the nav border on scroll.

## Local development

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # astro check + build to dist/
pnpm lint
```

## Where things live

- `src/data/profile.ts`: contact details, experience (`JOBS`), projects (`PROJECTS`), stack
- `src/i18n/ui.ts`: all PL/EN copy and date formatting
- `src/components/`: page sections, assembled in `Home.astro`
- `src/scripts/name-effect.ts`: variable-font effect on the name
- `public/fonts/`: self-hosted Bricolage Grotesque and Public Sans (SIL OFL 1.1)

## Deployment

Pushing to `main` runs `.github/workflows/deployAtempt.yml` (lint, type check, build, GitHub Pages).
The workflow also rebuilds the site on the 1st of every month so years of experience and role durations stay current.

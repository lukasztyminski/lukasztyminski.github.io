# lukasztyminski.github.io

Strona o mnie: https://lukasztyminski.github.io (PL) i https://lukasztyminski.github.io/en/ (EN).

Astro, zero frameworka po stronie klienta. Jedyny JS to efekt na nazwisku w hero i ramka nawigacji przy scrollu.

## Praca lokalnie

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # astro check + build do dist/
pnpm lint
```

## Gdzie co jest

- `src/data/profile.ts`: kontakt, doświadczenie (`JOBS`), projekty (`PROJECTS`), stack
- `src/i18n/ui.ts`: wszystkie teksty PL/EN i formatowanie dat
- `src/components/`: sekcje strony, `Home.astro` składa całość
- `src/scripts/name-effect.ts`: efekt fontu zmiennego na nazwisku
- `public/fonts/`: Bricolage Grotesque i Public Sans hostowane lokalnie (SIL OFL 1.1)

## Deploy

Push na `main` uruchamia `.github/workflows/deployAtempt.yml` (lint, check, build, GitHub Pages).
Workflow przebudowuje też stronę 1. dnia każdego miesiąca, żeby staż i czas trwania stanowisk były aktualne.

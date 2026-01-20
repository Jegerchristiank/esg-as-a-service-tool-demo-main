# EAAS-Typescript

ESG-as-a-Service (ESG reporting platform)

## Repository docs

- [Baseline quality metrics](docs/quality/baseline.md)
- [Architectural decision records](docs/adr)
- [Migrations](docs/migrations)
- Runbooks
  - [Runbook-overblik](docs/runbooks/overview.md)
  - [B1 Scope 2 elforbrug](docs/runbooks/module-b1.md)
  - [C10 upstream leasede aktiver](docs/runbooks/module-c10.md)
  - [D1 Metode & governance](docs/runbooks/module-d1.md)
  - [Publishing](docs/runbooks/publishing.md)
- [Changelog](CHANGELOG.md)
- [Modulreferencer](docs/modules)

## Prerequisites (copy/paste)

1. Skriv dette i terminalen:

```
curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm install 20
nvm use 20
nvm alias default 20
node -v
```

2. Skriv dette i terminalen:

```
corepack enable
corepack prepare pnpm@10.17.1 --activate
pnpm -v
```

## Run locally (copy/paste)

1. Skriv dette i terminalen fra repo-roden:

```
pnpm install
pnpm approve-builds
```

2. Start både backend og frontend:

```
pnpm dev
```

3. Åbn `http://localhost:3000` i din browser. Backend kører på `http://localhost:4010`.

Standard-start bruger lokal filopbevaring for backend (`apps/backend/data/wizard-store.json`). Hvis du vil bruge PostgreSQL, sæt `PERSISTENCE_DATABASE_URL` og følg `docs/runbooks/persistence.md`.

## Workspace commands

### Backend (`apps/backend`)

- `pnpm --filter @org/backend build` – compile `src` into `dist/`.
- `pnpm --filter @org/backend dev` – run `tsx watch src/server.ts`.
- `pnpm --filter @org/backend start` – run the compiled server (production mode).
- `pnpm --filter @org/backend test` – `vitest run`.
- `pnpm --filter @org/backend lint` – `eslint --ext .ts src`.
- `pnpm --filter @org/backend typecheck` – `tsc --noEmit`.

### Frontend (`apps/web`)

- `pnpm --filter @org/web dev` – starts `next dev`.
- `pnpm --filter @org/web build` – builds the production site.
- `pnpm --filter @org/web start` – serves the compiled `.next` output.
- `pnpm --filter @org/web test` – `vitest run --passWithNoTests`.
- `pnpm --filter @org/web lint` – `next lint`.
- `pnpm --filter @org/web typecheck` – `tsc --project tsconfig.json --noEmit`.

## Quality gates

- `pnpm -w run lint`
- `pnpm -w run typecheck`
- `pnpm -w run test`
- `pnpm -w run build`
- `pnpm run format` (or `pnpm run format:check` to verify without writing)

These are the same commands executed by CI, so run them before committing any release-ready changes.

## GitHub checks

- The [`Validate`](.github/workflows/validate.yml) workflow runs `lint`, `typecheck`, `test`, and `build` via `pnpm -w run <task>` on every pull request.
- The [`Publish`](.github/workflows/publish.yml) workflow runs atop `Validate` and publishes packages when a release is tagged.
- Both workflows set `CI=true` and disable telemetry for parity with local runs.

## Moduloverblik

- Scope 2-modulerne B1–B11 er fuldt implementeret med beregninger, UI og tests.
- Scope 1-modulerne A1–A4 håndterer dynamisk registrering af brændsel, proces og kølemidler med tilhørende beregninger og UI.
- Scope 3-modulerne C10–C15 dækker schema, beregning, UI og tests for upstream/downstream aktiver, franchising, investeringer, behandling og øvrige screeningskategorier.
- Governance-modulet D1 beregner en governance-score baseret på organisatorisk afgrænsning, Scope 2-metode, Scope 3-screening, datakvalitet og strategibeskrivelser.

## Publishing

- Se [publish-runbooken](docs/runbooks/publishing.md) for at generere en midlertidig `~/.npmrc`, når du skal udgive pakker.
- Almindelig udvikling kræver ikke et GitHub Packages token; adgangen konfigureres alene under release.

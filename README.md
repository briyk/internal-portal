# Internal Portal

Bilingual (Arabic/English) government services hub.

| Path | What |
|---|---|
| `apps/api` | Spring Boot backend (Java 21, Gradle) |
| `apps/web` | Next.js frontend (TypeScript, pnpm) |
| `api-contract` | OpenAPI contract, the source of the frontend's API types |
| `.claude/agents` | Agent team role definitions |
| `docker-compose.yml` | PostgreSQL for local development |

Project documents (phase plan, architecture, decisions, glossary, backlog) are
kept in the "Internal Portal" Claude project, which is their single source.

## Requirements
JDK 21, Node.js 22+, pnpm 10+, Docker Desktop.

## Run locally
```
docker compose up -d

cd apps/api
gradlew.bat bootRun

cd apps/web
pnpm install
pnpm dev
```
The web app runs on http://localhost:3000 and the API on http://localhost:8081.

## Checks
```
cd apps/api
gradlew.bat spotlessCheck checkstyleMain checkstyleTest test

cd apps/web
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm e2e
```

## Branch and pull request flow
`main` is protected: no direct pushes. Every change goes through a pull request.

1. Branch from `main`: `feat/...`, `fix/...`, `chore/...`, `ci/...`, `docs/...`.
2. Commit with Conventional Commits and push the branch.
3. Open a pull request. The title must also follow Conventional Commits.
4. CI runs the `api` and `web` jobs. Both must pass before merging.
5. Squash-merge. The branch is deleted automatically.

Dependabot opens grouped update pull requests every Monday. Patch and minor
updates are merged by the `dependabot-merge` CI job, which runs only after the
`api` and `web` jobs pass. Major updates wait for review.

## API contract and mock API
`api-contract/openapi.yaml` is the contract. After changing it, run
`pnpm api:generate` in `apps/web`; CI fails if the generated types are stale.

Until the backend implements the contract, the web app serves it itself from
an in-memory mock under `/api/v1`. The mock is on in `pnpm dev`, and in a
production build only when `PORTAL_ENABLE_MOCK_API=true`. Setting
`PORTAL_API_URL` at build time proxies `/api/v1` to a real backend instead.

Mock users, all with the development password `portal`:

| Username | Roles |
|---|---|
| `a.almansoori` | Employee |
| `s.alkaabi` | Employee, Manager |
| `n.alali` | Employee, HR Officer |
| `admin` | Administrator |
| `k.visitor` | none |

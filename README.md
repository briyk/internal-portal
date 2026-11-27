# Internal Portal

Bilingual (Arabic/English) government services hub.

| Path | What |
|---|---|
| `apps/api` | Spring Boot backend (Java 21, Gradle) |
| `apps/web` | Next.js frontend (TypeScript, pnpm) |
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

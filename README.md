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

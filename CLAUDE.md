# Internal Portal

The full rules for this repository are the project instructions of the
"Internal Portal" Claude project. The phase plan, architecture, decision
records, glossary, and backlog are documents in that project.

Essentials:
- Stack: Next.js + TypeScript strict in apps/web; Spring Boot + Java 21 in apps/api; PostgreSQL.
- Hexagonal modules: web -> application -> domain <- infrastructure. No framework imports in domain or application.
- External systems only through ports, each with a mock adapter.
- Every user-facing string exists in Arabic and English. Logical CSS properties only.
- Desktop-first: 1280px to 2560px, baseline 1366x768.
- Write no comments except a one-line "why" for code that would look like a bug.
- Every feature goes through the agent team in .claude/agents and ships with tests.
- Work only on the current phase.

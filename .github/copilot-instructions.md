# Copilot instructions — HBD workspace

Repository state: no source files or instruction files detected in the workspace snapshot. These instructions focus on how an AI agent should quickly discover the project's structure, extract actionable patterns, and produce helpful changes once sources appear.

1) Goal
- Rapidly map the architecture, developer workflows, and integration points so follow-up code edits are safe and consistent.

2) Quick discovery checklist (run immediately)
- Search for language and manifests: `rg --hidden -n "package.json|pyproject.toml|setup.py|requirements.txt|Pipfile|pom.xml|go.mod|Cargo.toml|Gemfile|package-lock.json|pnpm-lock.yaml"`
- Look for entrypoints: `rg -n "main\(|if __name__ == '__main__'|app.listen\(|create_app\(|server.listen"`
- Look for CI/workflows and infra: list `.github/workflows/`, `Dockerfile`, `docker-compose.yml`, `Makefile`.

3) Architecture mapping heuristics
- Identify top-level components by folder names (`src/`, `cmd/`, `services/`, `apps/`, `api/`, `web/`).
- For microservices, map HTTP/gRPC boundaries by searching for `express`, `fastapi`, `flask`, `grpc`, `@grpc`, `net/http` usages.
- Note data flows: search for DB clients (e.g., `psycopg2`, `sqlalchemy`, `pg`, `mongoose`, `typeorm`) and message brokers (`kafka`, `rabbit`, `redis`).

4) Build / test / debug workflows (how to discover)
- If `package.json` exists: prefer `npm ci` for CI installs and `npm test` for tests. Prefer `pnpm`/`yarn` if lock file indicates them.
- If Python detected: prefer `poetry install` if `pyproject.toml` contains `[tool.poetry]`, otherwise `python -m venv .venv && pip install -r requirements.txt`. Run tests with `pytest` if `tests/` or `pytest.ini` found.
- If Dockerfile or compose present, infer local dev run command: `docker-compose up --build` or `docker build && docker run` patterns.
- If nothing is found, ask the maintainer for the canonical build/test commands before committing changes.

5) Project-specific conventions to look for
- Code layout: prefer modifications inside existing `src/` or top-level package directories rather than creating new top-level modules.
- Logging & formatting: inspect for `.prettierrc`, `pyproject.toml` (black/isort), `eslint` rules — match existing formatting choices.
- Tests: follow existing test directory names and assertion style (unittest vs pytest vs jest).

6) Integration & external dependencies
- Check `requirements*`, `package.json`, `go.mod`, `Cargo.toml` for pinned versions. Prefer minimal, non-breaking upgrades in PRs.
- Check `.github/workflows/*` to understand CI gates and required checks (lint, test matrix, release jobs).

7) When merging with existing `.github/copilot-instructions.md`
- Preserve any maintainer-provided examples (commands, common PR templates). If the repo already documents exact build/test commands, prefer those over heuristics above.

8) If repository is empty (current snapshot)
- Add this file as a template and request the maintainers to paste: primary language, canonical build/test commands, service entrypoints, and any nonstandard workflows. Use that to refine these instructions.

9) Ask maintainers (include as PR checklist)
- What is the primary language and top-level entrypoint?
- Exact local dev bootstrap commands (install, build, test).
- Any required environment variables or secrets for running tests locally.

If anything here is unclear or you want me to prefer different heuristics (e.g., always use `poetry` for Python), tell me and I'll update this file.

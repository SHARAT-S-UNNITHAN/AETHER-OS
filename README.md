# AETHER OS

> The Intelligent Engineering Operating System - a Next.js dashboard for live repository and dependency health.

AETHER OS is a self-hosted Next.js application that turns real local `git` and `npm audit` output into an at-a-glance engineering dashboard for individuals and small teams.

## Features

- **Dashboard** (`/dashboard`) - engineering health score built from pending changes and dependency vulnerabilities.
- **Repositories** (`/dashboard/repositories`) - current branch, uncommitted changes, and the most recent commits.
- **Security Center** (`/dashboard/security`) - `npm audit` findings grouped by severity with a computed threat score.
- **JSON API** - `/api/git` and `/api/security` expose the same data for scripts and integrations.

## How it works

The dashboard runs on the machine that hosts the app. Server components call `git status`, `git branch`, `git log` and `npm audit --json` through `src/lib/sys.ts`, then render the results. Nothing is sent to a third party.

> **Run it only on a machine and repository you trust.** The pages execute local shell commands (`git` and `npm`) in the directory where the server was started.

## Tech stack

- Next.js 16 (App Router, React 19, server components)
- TypeScript
- Tailwind CSS 4
- Framer Motion and Lucide icons

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000> and start the app from the repository directory you want to inspect.

## API

| Endpoint | Description |
| --- | --- |
| `GET /api/git` | Current branch, uncommitted changes, and 5 most recent commits |
| `GET /api/security` | Raw `npm audit --json` output |

## Roadmap

The sidebar already links to planned modules - AI Terminal, Monitoring, and Team. They are not implemented yet.

## License

MIT - see [LICENSE](LICENSE).

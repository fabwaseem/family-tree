# Contributing to LaunchKit

Thank you for your interest in contributing! This guide covers the conventions and workflow for this project.

## Getting Started

1. Fork and clone the repository
2. Copy `.env.example` to `.env` and fill in values
3. Run `npm install`
4. Set up the database: `npx prisma migrate dev`
5. Start the dev server: `npm run dev`

## Branch Naming

Use descriptive prefixes:

- `feat/short-description` -- new features
- `fix/short-description` -- bug fixes
- `refactor/short-description` -- code restructuring
- `docs/short-description` -- documentation only
- `chore/short-description` -- tooling, deps, CI

## Commit Messages

This project uses [Conventional Commits](https://www.conventionalcommits.org/) enforced by commitlint.

```
type(scope): short description

Optional longer body explaining the "why".
```

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`, `ci`, `build`

**Examples:**

```
feat(auth): add email verification flow
fix(dashboard): correct chart date formatting
chore(deps): update Prisma to v7.9
```

## Code Style

- **TypeScript** -- strict mode enabled, no `any` unless justified
- **Formatting** -- Prettier runs automatically via lint-staged on commit
- **Linting** -- ESLint with Next.js + Prettier configs
- **Imports** -- sorted automatically by Prettier plugin (react > next > third-party > @/ aliases > relative)

Run `npm run check` to verify everything passes before pushing.

## Available Scripts

| Script              | Description                         |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Start development server            |
| `npm run build`     | Production build                    |
| `npm run lint`      | Run ESLint                          |
| `npm run format`    | Format with Prettier                |
| `npm run typecheck` | TypeScript type checking            |
| `npm run knip`      | Detect unused code/deps             |
| `npm run check`     | Run typecheck + lint + format check |
| `npm run test:e2e`  | Run Playwright end-to-end tests     |

## Adding UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/). To add a new component:

```bash
npx shadcn@latest add <component-name>
```

Components are added to `components/ui/` and can be customized freely.

## Database Changes

1. Edit `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name describe-your-change`
3. Commit both the schema change and generated migration

## Pull Requests

- Keep PRs focused on a single concern
- Include a clear description of what and why
- Ensure `npm run check` passes
- Add tests for new functionality when practical

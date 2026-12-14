# Kinora

A Next.js 16 SaaS starter with a family-history product skin: marketing landing page, authentication and a dashboard shell. The dashboard screens run on sample data, so it is a front-end and auth foundation to build a family-tree product on, not a finished tree builder.

## Tech Stack

- **Framework** -- Next.js 16 (App Router, Turbopack)
- **Language** -- TypeScript (strict mode)
- **Auth** -- Better Auth (email/password, Google OAuth, rate limiting, session caching)
- **Database** -- PostgreSQL via Prisma ORM (v7, driver adapter)
- **UI** -- shadcn/ui, Tailwind CSS v4, Phosphor Icons, Framer Motion
- **Forms** -- React Hook Form + Zod validation
- **Data** -- TanStack Table, Recharts
- **Testing** -- Playwright (e2e)
- **Tooling** -- ESLint, Prettier, Husky, commitlint, lint-staged, Knip

## Features

- Landing page with hero, features, pricing, testimonials and FAQ sections
- Authentication with Better Auth: email and password, Google OAuth, password reset, rate limiting
- Dashboard shell with sidebar navigation, stat cards, charts and data tables (sample data)
- Route protection through `proxy.ts`
- SEO setup: metadata, sitemap, robots.txt, OG images, JSON-LD and a PWA manifest
- Error boundaries at every route group, health check at `/api/health`
- Dark and light theme, skip links and keyboard navigation

## Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL (local or hosted)

### Setup

```bash
# Clone the repository
git clone https://github.com/fabwaseem/family-tree.git
cd family-tree

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database URL and auth secret

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# (Optional) Seed demo data
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── (pages)/
│   │   ├── (landing)/      # Public landing page
│   │   ├── (auth)/         # Login, register, password reset
│   │   └── (dashboard)/    # Protected dashboard routes
│   ├── api/
│   │   ├── auth/[...all]/  # Better Auth handler
│   │   └── health/         # Health check endpoint
│   ├── error.tsx           # Root error boundary
│   ├── global-error.tsx    # Global error boundary
│   ├── not-found.tsx       # 404 page
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # Robots.txt
├── components/
│   ├── auth/               # Auth forms and shell
│   ├── dashboard/          # Dashboard shell, sidebar, charts
│   ├── landing/            # Landing page sections
│   ├── data-table/         # Reusable data table components
│   ├── errors/             # Error and 404 components
│   ├── common/             # Shared components (theme toggle, skip link)
│   ├── providers/          # Context providers
│   ├── seo/                # JSON-LD component
│   └── ui/                 # shadcn/ui primitives
├── lib/
│   ├── auth.ts             # Better Auth server config
│   ├── auth-client.ts      # Better Auth client
│   ├── prisma.ts           # Prisma client singleton
│   ├── env.ts              # Zod environment validation
│   ├── email.ts            # Email transport abstraction
│   ├── logger.ts           # Structured logging
│   ├── monitoring.ts       # Error tracking placeholder
│   ├── rate-limit.ts       # API rate limiting
│   ├── dashboard/          # Dashboard data and navigation
│   ├── seo/                # SEO config, metadata, JSON-LD
│   └── validations/        # Zod schemas
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.ts             # Demo data seeder
│   └── migrations/         # Migration history
├── e2e/                    # Playwright end-to-end tests
├── proxy.ts                # Route protection middleware
└── .github/workflows/      # CI pipeline
```

## Scripts

| Script                 | Description                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start dev server (Turbopack)        |
| `npm run build`        | Production build                    |
| `npm run start`        | Start production server             |
| `npm run lint`         | Run ESLint                          |
| `npm run lint:fix`     | Run ESLint with auto-fix            |
| `npm run format`       | Format with Prettier                |
| `npm run format:check` | Check formatting                    |
| `npm run typecheck`    | TypeScript type checking            |
| `npm run knip`         | Detect unused code and dependencies |
| `npm run check`        | Run typecheck + lint + format check |
| `npm run test:e2e`     | Run Playwright tests                |
| `npm run test:e2e:ui`  | Run Playwright tests with UI        |
| `npm run db:seed`      | Seed database with demo data        |
| `npm run db:migrate`   | Run Prisma migrations               |
| `npm run db:studio`    | Open Prisma Studio                  |

## Environment Variables

See [`.env.example`](.env.example) for all available variables with descriptions.

| Variable               | Required | Description                             |
| ---------------------- | -------- | --------------------------------------- |
| `DATABASE_URL`         | Yes      | PostgreSQL connection string            |
| `BETTER_AUTH_SECRET`   | Yes      | Auth signing secret (32+ chars in prod) |
| `BETTER_AUTH_URL`      | Yes      | App URL for auth callbacks              |
| `GOOGLE_CLIENT_ID`     | No       | Google OAuth client ID                  |
| `GOOGLE_CLIENT_SECRET` | No       | Google OAuth client secret              |
| `NEXT_PUBLIC_SITE_URL` | No       | Public site URL for SEO                 |

## Deployment

The app is designed to deploy to any Node.js hosting platform:

- **Vercel** -- zero-config, just connect your repo
- **Docker** -- use the provided health check at `/api/health` for readiness probes
- **Other** -- `npm run build && npm run start`

Ensure all required environment variables are set in your hosting platform.

## License

MIT, see [LICENSE](LICENSE).

Built by [Waseem Anjum](https://fabwaseem.com).

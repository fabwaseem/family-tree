/** Shared FAQ copy — keep in sync with visible landing content for JSON-LD. */
export const faqItems = [
  {
    question: "Is LaunchKit really free?",
    answer:
      "Yes. LaunchKit is MIT licensed and completely free to use for personal projects, startups, and commercial products.",
  },
  {
    question: "What's included in the starter?",
    answer:
      "Authentication (email + Google OAuth), a commerce dashboard, landing page, Prisma + PostgreSQL, SEO, dark mode, Playwright e2e tests, CI pipeline, Docker support, and full DX tooling.",
  },
  {
    question: "What tech stack does it use?",
    answer:
      "Next.js 16 (App Router), React 19, TypeScript (strict), Prisma ORM, Better Auth, shadcn/ui, Tailwind CSS v4, and Framer Motion.",
  },
  {
    question: "Can I use it for commercial projects?",
    answer:
      "Absolutely. The MIT license allows unrestricted commercial use. No attribution required.",
  },
  {
    question: "How do I deploy it?",
    answer:
      "Push to Vercel for zero-config deployment, use the included Dockerfile for Docker/Kubernetes, or run npm run build && npm run start on any Node.js host.",
  },
] as const;

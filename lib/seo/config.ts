const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.BETTER_AUTH_URL ??
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteConfig = {
  name: "LaunchKit",
  tagline: "Open-source Next.js SaaS starter",
  description:
    "LaunchKit is a free, open-source Next.js SaaS starter with authentication, dashboard, landing page, Prisma ORM, and production-ready tooling — everything you need to ship your SaaS faster.",
  url: siteUrl,
  locale: "en_US",
  language: "en",
  defaultOgImage: "/opengraph-image",
  logoPath: "/opengraph-image",
  keywords: [
    "Next.js starter",
    "SaaS boilerplate",
    "open source",
    "Next.js template",
    "React starter kit",
    "TypeScript",
    "Prisma",
    "Better Auth",
    "shadcn/ui",
    "LaunchKit",
  ],
  links: {
    twitter: "https://twitter.com/fabwaseeem",
    github: "https://github.com/fabwaseem/nextjs-saas-starter",
  },
  contact: {
    email: "support@launchkit.app",
    type: "customer support",
  },
  theme: {
    light: "#ffffff",
    dark: "#09090b",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    bing: process.env.NEXT_PUBLIC_BING_VERIFICATION,
  },
  creator: {
    name: "LaunchKit",
    url: siteUrl,
  },
} as const;

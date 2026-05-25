const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.BETTER_AUTH_URL ??
  "http://localhost:3000"
).replace(/\/$/, "");

export const siteConfig = {
  name: "Kinora",
  tagline: "Map your roots, connect your family",
  description:
    "Kinora is a modern family tree app that helps you build, visualize, and share your family history. Capture stories, preserve memories, and connect generations — all in one beautiful workspace.",
  url: siteUrl,
  locale: "en_US",
  language: "en",
  defaultOgImage: "/opengraph-image",
  logoPath: "/opengraph-image",
  keywords: [
    "family tree",
    "genealogy",
    "family history",
    "ancestry",
    "family tree builder",
    "heritage",
    "pedigree chart",
    "family connections",
    "genealogy app",
    "Kinora",
  ],
  links: {
    twitter: "https://twitter.com/fabwaseeem",
    github: "https://github.com/fabwaseem/kinora",
  },
  contact: {
    email: "support@kinora.app",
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
    name: "Kinora",
    url: siteUrl,
  },
} as const;

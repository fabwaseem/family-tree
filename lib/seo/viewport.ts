import type { Viewport } from "next";

import { siteConfig } from "@/lib/seo/config";

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteConfig.theme.light },
    { media: "(prefers-color-scheme: dark)", color: siteConfig.theme.dark },
  ],
  colorScheme: "dark light",
};

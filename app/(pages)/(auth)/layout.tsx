import type { ReactNode } from "react";

import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Account",
  description: "Sign in or create your Kinora account.",
  noIndex: true,
});

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <main id="main-content">{children}</main>;
}

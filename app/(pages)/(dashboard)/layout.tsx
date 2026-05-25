import { Suspense, type ReactNode } from "react";

import { DashboardLayoutClient } from "@/components/dashboard/dashboard-layout-client";
import { DashboardShellSkeleton } from "@/components/dashboard/dashboard-shell-skeleton";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Dashboard",
  description: "LaunchKit commerce dashboard for managing your store.",
  path: "/dashboard",
  noIndex: true,
});

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardShellSkeleton />}>
      <DashboardLayoutClient>{children}</DashboardLayoutClient>
    </Suspense>
  );
}

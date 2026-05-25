"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { getDashboardBreadcrumbs } from "@/lib/dashboard/breadcrumbs";

export function DashboardLayoutClient({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const segments = getDashboardBreadcrumbs(pathname);

  return <DashboardShell segments={segments}>{children}</DashboardShell>;
}

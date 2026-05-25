"use client";

import dynamic from "next/dynamic";

import { ChartSkeleton } from "@/components/dashboard/chart-skeleton";
import type { revenueChartData } from "@/lib/dashboard/data";

const RevenueChart = dynamic(
  () =>
    import("@/components/dashboard/revenue-chart").then(
      (module) => module.RevenueChart,
    ),
  {
    loading: () => <ChartSkeleton />,
    ssr: false,
  },
);

type DynamicRevenueChartProps = {
  data: typeof revenueChartData;
};

export function DynamicRevenueChart({ data }: DynamicRevenueChartProps) {
  return <RevenueChart data={data} />;
}

"use client";

import dynamic from "next/dynamic";

import { ChartSkeleton } from "@/components/dashboard/chart-skeleton";
import type { growthChartData } from "@/lib/dashboard/data";

const GrowthChart = dynamic(
  () =>
    import("@/components/dashboard/growth-chart").then((module) => module.GrowthChart),
  {
    loading: () => <ChartSkeleton />,
    ssr: false,
  },
);

type DynamicGrowthChartProps = {
  data: typeof growthChartData;
};

export function DynamicGrowthChart({ data }: DynamicGrowthChartProps) {
  return <GrowthChart data={data} />;
}

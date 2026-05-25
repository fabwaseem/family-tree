"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { growthChartData } from "@/lib/dashboard/data";

const chartConfig = {
  members: {
    label: "Members",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

type GrowthChartProps = {
  data: typeof growthChartData;
};

export function GrowthChart({ data }: GrowthChartProps) {
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-[280px] w-full">
      <BarChart data={data} margin={{ left: 0, right: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} width={48} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="members" fill="var(--color-members)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}

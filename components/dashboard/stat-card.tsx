import { ArrowDownIcon, ArrowUpIcon } from "@phosphor-icons/react/ssr";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
};

export function StatCard({ label, value, change, trend }: StatCardProps) {
  return (
    <Card size="sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="font-heading text-2xl font-semibold tracking-tight">{value}</p>
        {change ? (
          <p
            className={cn(
              "flex items-center gap-1 text-xs font-medium",
              trend === "down" ? "text-destructive" : "text-primary",
            )}
          >
            {trend === "down" ? (
              <ArrowDownIcon className="size-3.5" />
            ) : (
              <ArrowUpIcon className="size-3.5" />
            )}
            {change} vs last month
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

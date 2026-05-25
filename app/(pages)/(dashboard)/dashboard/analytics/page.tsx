import { DynamicRevenueChart } from "@/components/dashboard/dynamic-revenue-chart";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { overviewStats, revenueChartData } from "@/lib/dashboard/data";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("analytics");

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Deep dive into traffic, conversion, and revenue trends."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue trend</CardTitle>
            <CardDescription>6-month performance</CardDescription>
          </CardHeader>
          <CardContent>
            <DynamicRevenueChart data={revenueChartData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top channels</CardTitle>
            <CardDescription>Traffic sources this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Organic search", value: "42%" },
              { name: "Paid ads", value: "28%" },
              { name: "Email", value: "18%" },
              { name: "Direct", value: "12%" },
            ].map((channel) => (
              <div
                key={channel.name}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-3"
              >
                <span className="text-sm font-medium">{channel.name}</span>
                <span className="text-sm text-muted-foreground">{channel.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

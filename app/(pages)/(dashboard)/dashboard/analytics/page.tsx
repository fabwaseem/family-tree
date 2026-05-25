import { DynamicGrowthChart } from "@/components/dashboard/dynamic-growth-chart";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  generationBreakdown,
  growthChartData,
  overviewStats,
} from "@/lib/dashboard/data";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("analytics");

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Explore your family demographics and tree growth over time."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tree growth</CardTitle>
            <CardDescription>Members and stories over 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <DynamicGrowthChart data={growthChartData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Generation breakdown</CardTitle>
            <CardDescription>Members per generation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {generationBreakdown.map((gen) => (
              <div
                key={gen.generation}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">{gen.generation}</p>
                  <p className="text-xs text-muted-foreground">{gen.decade}</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {gen.count} members
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

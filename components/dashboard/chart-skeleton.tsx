import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type ChartSkeletonProps = {
  className?: string;
};

export function ChartSkeleton({ className }: ChartSkeletonProps) {
  return (
    <Skeleton className={cn("aspect-auto h-[280px] w-full rounded-xl", className)} />
  );
}

import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type SectionSkeletonProps = {
  className?: string;
};

export function SectionSkeleton({ className }: SectionSkeletonProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:py-28",
        className,
      )}
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-10 w-full max-w-md" />
        <Skeleton className="h-4 w-full max-w-lg" />
      </div>
      <Skeleton className="mt-12 h-64 w-full rounded-2xl sm:mt-16" />
    </div>
  );
}

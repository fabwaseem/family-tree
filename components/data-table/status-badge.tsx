import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const variants = {
  pending: "bg-chart-4/15 text-chart-4",
  processing: "bg-primary/15 text-primary",
  shipped: "bg-chart-2/15 text-chart-2",
  delivered: "bg-chart-1/15 text-foreground",
  cancelled: "bg-destructive/15 text-destructive",
  active: "bg-primary/15 text-primary",
  draft: "bg-muted text-muted-foreground",
  archived: "bg-secondary text-secondary-foreground",
  inactive: "bg-muted text-muted-foreground",
  scheduled: "bg-chart-3/15 text-chart-3",
} as const;

type StatusBadgeProps = {
  status: keyof typeof variants;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent capitalize", variants[status], className)}
    >
      {status}
    </Badge>
  );
}

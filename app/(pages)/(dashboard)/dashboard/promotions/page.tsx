import { PageHeader } from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/data-table/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { promotions } from "@/lib/dashboard/data";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("promotions");

export default function PromotionsPage() {
  return (
    <>
      <PageHeader
        title="Promotions"
        description="Create and manage discount codes and campaigns."
        actions={<Button>Create promotion</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {promotions.map((promo) => (
          <Card key={promo.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base">{promo.name}</CardTitle>
                <StatusBadge status={promo.status} />
              </div>
              <CardDescription>
                Code: <span className="font-mono font-medium">{promo.code}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Discount:</span>{" "}
                {promo.discount}
              </p>
              <p>
                <span className="text-muted-foreground">Uses:</span> {promo.uses}
              </p>
              <p>
                <span className="text-muted-foreground">Ends:</span> {promo.endsAt}
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="w-full">
                Edit
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
}

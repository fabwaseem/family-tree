import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("settings-billing");

export default function SettingsBillingPage() {
  return (
    <>
      <PageHeader
        title="Billing"
        description="Manage your subscription and payment method."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current plan</CardTitle>
            <CardDescription>You are on the Pro plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-heading text-2xl font-semibold">$9/mo</span>
              <Badge>Family</Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Unlimited family members, collaborative editing, and priority support.
            </p>
            <Button variant="outline">Change plan</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Payment method</CardTitle>
            <CardDescription>Visa ending in 4242</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">Update payment method</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

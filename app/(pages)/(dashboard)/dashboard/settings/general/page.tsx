import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("settings-general");

export default function SettingsGeneralPage() {
  return (
    <>
      <PageHeader
        title="General settings"
        description="Store profile and default preferences."
      />
      <Card>
        <CardHeader>
          <CardTitle>Store details</CardTitle>
          <CardDescription>Information shown on invoices and emails</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="storeName">Store name</Label>
            <Input id="storeName" defaultValue="LaunchKit Commerce" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="supportEmail">Support email</Label>
            <Input
              id="supportEmail"
              type="email"
              defaultValue="support@launchkit.app"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">Currency</Label>
            <Input id="currency" defaultValue="USD" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              defaultValue="Modern SaaS commerce starter powered by LaunchKit."
              rows={3}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save changes</Button>
        </CardFooter>
      </Card>
    </>
  );
}

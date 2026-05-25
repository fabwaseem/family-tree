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
        description="Profile and default preferences."
      />
      <Card>
        <CardHeader>
          <CardTitle>Account details</CardTitle>
          <CardDescription>
            Information shown on your profile and shared trees
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="storeName">Display name</Label>
            <Input id="storeName" defaultValue="My Family Tree" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="supportEmail">Contact email</Label>
            <Input id="supportEmail" type="email" defaultValue="support@kinora.app" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">Timezone</Label>
            <Input id="currency" defaultValue="UTC" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              defaultValue="Our family tree, built and maintained with Kinora."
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

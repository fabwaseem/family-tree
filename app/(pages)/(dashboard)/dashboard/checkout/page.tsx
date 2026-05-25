import { PageHeader } from "@/components/dashboard/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const privacySettings = [
  {
    title: "Public profile",
    description: "Allow others to find and view your family tree.",
    enabled: false,
  },
  {
    title: "Collaboration invites",
    description: "Let family members invite others to contribute.",
    enabled: true,
  },
  {
    title: "Email notifications",
    description: "Get notified when someone adds to or edits the tree.",
    enabled: true,
  },
];

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        title="Privacy & sharing"
        description="Control who can see and edit your family tree."
      />
      <Card>
        <CardHeader>
          <CardTitle>Sharing settings</CardTitle>
          <CardDescription>
            Configure privacy and notification preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {privacySettings.map((setting) => (
            <div
              key={setting.title}
              className="flex items-center justify-between gap-4 rounded-lg border border-border p-4"
            >
              <div className="space-y-1">
                <Label className="text-base">{setting.title}</Label>
                <p className="text-sm text-muted-foreground">{setting.description}</p>
              </div>
              <Switch defaultChecked={setting.enabled} />
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
}

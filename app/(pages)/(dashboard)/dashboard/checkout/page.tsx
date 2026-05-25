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
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("checkout");

const checkoutSettings = [
  {
    title: "Guest checkout",
    description: "Allow customers to purchase without an account.",
    enabled: true,
  },
  {
    title: "Express payments",
    description: "Enable Apple Pay and Google Pay at checkout.",
    enabled: true,
  },
  {
    title: "Abandoned cart emails",
    description: "Send recovery emails after 1 hour of inactivity.",
    enabled: false,
  },
];

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        title="Checkout"
        description="Configure checkout flow and payment options."
      />
      <Card>
        <CardHeader>
          <CardTitle>Checkout settings</CardTitle>
          <CardDescription>
            Sample configuration for your commerce storefront
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {checkoutSettings.map((setting) => (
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

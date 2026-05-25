import { PageHeader } from "@/components/dashboard/page-header";
import { customerColumns } from "@/components/dashboard/tables/customer-columns";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import { customers } from "@/lib/dashboard/data";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("customers");

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Customers"
        description="View customer profiles and purchase history."
        actions={<Button>Import</Button>}
      />
      <DataTable
        columns={customerColumns}
        data={customers}
        searchKey="name"
        searchPlaceholder="Search customers…"
      />
    </>
  );
}

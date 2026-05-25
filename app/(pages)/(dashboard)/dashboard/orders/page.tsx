import { PageHeader } from "@/components/dashboard/page-header";
import { orderColumns } from "@/components/dashboard/tables/order-columns";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import { orders } from "@/lib/dashboard/data";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("orders");

export default function OrdersPage() {
  return (
    <>
      <PageHeader
        title="Orders"
        description="Manage and fulfill customer orders."
        actions={<Button>Export</Button>}
      />
      <DataTable
        columns={orderColumns}
        data={orders}
        searchKey="customer"
        searchPlaceholder="Search customers…"
      />
    </>
  );
}

import { PageHeader } from "@/components/dashboard/page-header";
import { productColumns } from "@/components/dashboard/tables/product-columns";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/dashboard/data";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("products");

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        description="Catalog, pricing, and inventory for your store."
        actions={<Button>Add product</Button>}
      />
      <DataTable
        columns={productColumns}
        data={products}
        searchKey="name"
        searchPlaceholder="Search products…"
      />
    </>
  );
}

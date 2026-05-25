const segmentLabels: Record<string, string> = {
  dashboard: "Overview",
  analytics: "Analytics",
  orders: "Orders",
  products: "Products",
  customers: "Customers",
  inventory: "Inventory",
  promotions: "Promotions",
  checkout: "Checkout",
  settings: "Settings",
  general: "General",
  billing: "Billing",
  team: "Team",
};

export function getDashboardBreadcrumbs(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  const segments: { label: string; href?: string }[] = [];

  if (parts[0] !== "dashboard") {
    return [{ label: "Overview", href: "/dashboard" }];
  }

  let path = "";
  for (let i = 0; i < parts.length; i++) {
    path += `/${parts[i]}`;
    const key = parts[i]!;
    const label = segmentLabels[key] ?? key;
    const isLast = i === parts.length - 1;
    segments.push({
      label,
      href: isLast ? undefined : path,
    });
  }

  return segments;
}

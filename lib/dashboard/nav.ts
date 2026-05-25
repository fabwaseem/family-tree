import {
  ChartLineUpIcon,
  GearSixIcon,
  SquaresFourIcon,
  TreeStructureIcon,
  UsersThreeIcon,
  type Icon,
} from "@phosphor-icons/react";

export type DashboardNavSubItem = {
  title: string;
  href: string;
};

export type DashboardNavItem = {
  title: string;
  icon: Icon;
  badge?: string;
  href?: string;
  items?: DashboardNavSubItem[];
};

export type DashboardNavGroup = {
  label?: string;
  items: DashboardNavItem[];
};

export const dashboardNav: DashboardNavGroup[] = [
  {
    items: [
      { title: "Overview", href: "/dashboard", icon: SquaresFourIcon },
      { title: "Family Tree", href: "/dashboard/tree", icon: TreeStructureIcon },
      { title: "Members", href: "/dashboard/members", icon: UsersThreeIcon },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Analytics", href: "/dashboard/analytics", icon: ChartLineUpIcon },
    ],
  },
  {
    label: "Account",
    items: [
      {
        title: "Settings",
        icon: GearSixIcon,
        items: [
          { title: "General", href: "/dashboard/settings/general" },
          { title: "Billing", href: "/dashboard/settings/billing" },
          { title: "Team", href: "/dashboard/settings/team" },
        ],
      },
    ],
  },
];

export const dashboardBrand = {
  name: "Kinora",
  plan: "Family Tree",
};

export function isNavPathActive(pathname: string, href: string) {
  if (href === "/dashboard") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isNavItemActive(pathname: string, item: DashboardNavItem) {
  if (item.href) {
    return isNavPathActive(pathname, item.href);
  }
  return item.items?.some((sub) => isNavPathActive(pathname, sub.href)) ?? false;
}

export function getNavItemHref(item: DashboardNavItem) {
  return item.href ?? item.items?.[0]?.href ?? "/dashboard";
}

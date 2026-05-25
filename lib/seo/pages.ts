import { createPageMetadata } from "@/lib/seo/metadata";

export const homeMetadata = createPageMetadata({
  title: "Modern SaaS platform to grow your product",
  description:
    "Ship faster with LaunchKit — analytics, commerce tools, automation, and enterprise-grade security in one workspace.",
  path: "/",
});

const authPages = {
  login: {
    title: "Sign in",
    description:
      "Sign in to your LaunchKit account to access your dashboard and workspace.",
    path: "/login",
  },
  register: {
    title: "Create account",
    description: "Create your LaunchKit account and start building in minutes.",
    path: "/register",
  },
  "forgot-password": {
    title: "Forgot password",
    description: "Reset your LaunchKit account password securely via email.",
    path: "/forgot-password",
  },
  "reset-password": {
    title: "Reset password",
    description: "Choose a new password for your LaunchKit account.",
    path: "/reset-password",
  },
} as const;

export type AuthPageKey = keyof typeof authPages;

export function getAuthMetadata(page: AuthPageKey) {
  const config = authPages[page];
  return createPageMetadata({ ...config, noIndex: true });
}

const dashboardPages = {
  overview: {
    title: "Dashboard overview",
    description:
      "Monitor store performance, revenue, and key commerce metrics at a glance.",
    path: "/dashboard",
  },
  analytics: {
    title: "Analytics",
    description: "Track traffic, conversions, and revenue trends across your store.",
    path: "/dashboard/analytics",
  },
  orders: {
    title: "Orders",
    description: "View and manage customer orders, fulfillment status, and payments.",
    path: "/dashboard/orders",
  },
  products: {
    title: "Products",
    description: "Manage your product catalog, pricing, and availability.",
    path: "/dashboard/products",
  },
  customers: {
    title: "Customers",
    description: "Browse customer profiles, segments, and lifetime value insights.",
    path: "/dashboard/customers",
  },
  inventory: {
    title: "Inventory",
    description: "Track stock levels, warehouses, and low-inventory alerts.",
    path: "/dashboard/inventory",
  },
  promotions: {
    title: "Promotions",
    description: "Create and manage discount codes, campaigns, and promotional offers.",
    path: "/dashboard/promotions",
  },
  checkout: {
    title: "Checkout",
    description: "Configure checkout flows, payment methods, and conversion settings.",
    path: "/dashboard/checkout",
  },
  "settings-general": {
    title: "General settings",
    description: "Update store profile, branding, and regional preferences.",
    path: "/dashboard/settings/general",
  },
  "settings-billing": {
    title: "Billing settings",
    description: "Manage subscription plans, invoices, and payment details.",
    path: "/dashboard/settings/billing",
  },
  "settings-team": {
    title: "Team settings",
    description: "Invite teammates and manage roles and permissions.",
    path: "/dashboard/settings/team",
  },
} as const;

export type DashboardPageKey = keyof typeof dashboardPages;

export function getDashboardMetadata(page: DashboardPageKey) {
  const config = dashboardPages[page];
  return createPageMetadata({ ...config, noIndex: true });
}

export const publicRoutes = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
] as const;

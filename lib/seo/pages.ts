import { createPageMetadata } from "@/lib/seo/metadata";

export const homeMetadata = createPageMetadata({
  title: "Build your family tree and connect generations",
  description:
    "Kinora helps you map your ancestry, preserve family stories, and discover connections across generations — all in one beautiful workspace.",
  path: "/",
});

const authPages = {
  login: {
    title: "Sign in",
    description:
      "Sign in to your Kinora account to access your family tree and dashboard.",
    path: "/login",
  },
  register: {
    title: "Create account",
    description: "Create your Kinora account and start building your family tree.",
    path: "/register",
  },
  "forgot-password": {
    title: "Forgot password",
    description: "Reset your Kinora account password securely via email.",
    path: "/forgot-password",
  },
  "reset-password": {
    title: "Reset password",
    description: "Choose a new password for your Kinora account.",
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
      "View your family tree stats, recent activity, and key insights at a glance.",
    path: "/dashboard",
  },
  analytics: {
    title: "Analytics",
    description:
      "Explore family demographics, generational insights, and tree growth over time.",
    path: "/dashboard/analytics",
  },
  tree: {
    title: "Family Tree",
    description:
      "View and edit your interactive family tree with the visual tree builder.",
    path: "/dashboard/tree",
  },
  members: {
    title: "Members",
    description:
      "Browse and manage all family members, their profiles, and connections.",
    path: "/dashboard/members",
  },
  "settings-general": {
    title: "General settings",
    description: "Update your profile, display preferences, and account details.",
    path: "/dashboard/settings/general",
  },
  "settings-billing": {
    title: "Billing settings",
    description: "Manage your subscription plan, invoices, and payment details.",
    path: "/dashboard/settings/billing",
  },
  "settings-team": {
    title: "Team settings",
    description: "Invite family members to collaborate and manage their permissions.",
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

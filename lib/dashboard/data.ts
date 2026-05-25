export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type ProductStatus = "active" | "draft" | "archived";

export type Order = {
  id: string;
  customer: string;
  email: string;
  total: number;
  items: number;
  status: OrderStatus;
  createdAt: string;
};

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  updatedAt: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  orders: number;
  spent: number;
  joinedAt: string;
  status: "active" | "inactive";
};

export const overviewStats = [
  { label: "Revenue", value: "$48,290", change: "+12.4%", trend: "up" as const },
  { label: "Orders", value: "1,284", change: "+8.1%", trend: "up" as const },
  { label: "Customers", value: "892", change: "+3.2%", trend: "up" as const },
  { label: "Conversion", value: "3.8%", change: "-0.4%", trend: "down" as const },
];

export const revenueChartData = [
  { month: "Jan", revenue: 4200, orders: 320 },
  { month: "Feb", revenue: 5100, orders: 380 },
  { month: "Mar", revenue: 4800, orders: 350 },
  { month: "Apr", revenue: 6200, orders: 440 },
  { month: "May", revenue: 7100, orders: 510 },
  { month: "Jun", revenue: 6800, orders: 490 },
];

export const orders: Order[] = [
  {
    id: "ORD-1042",
    customer: "Sarah Chen",
    email: "sarah@nexuslabs.io",
    total: 248.5,
    items: 3,
    status: "processing",
    createdAt: "2026-05-24T09:12:00Z",
  },
  {
    id: "ORD-1041",
    customer: "Marcus Webb",
    email: "marcus@flowstack.dev",
    total: 1299.0,
    items: 1,
    status: "shipped",
    createdAt: "2026-05-24T08:45:00Z",
  },
  {
    id: "ORD-1040",
    customer: "Elena Rodriguez",
    email: "elena@vaultify.com",
    total: 89.99,
    items: 2,
    status: "delivered",
    createdAt: "2026-05-23T18:20:00Z",
  },
  {
    id: "ORD-1039",
    customer: "James Okonkwo",
    email: "james@bright.co",
    total: 456.75,
    items: 5,
    status: "pending",
    createdAt: "2026-05-23T14:05:00Z",
  },
  {
    id: "ORD-1038",
    customer: "Priya Sharma",
    email: "priya@orbitmail.com",
    total: 72.0,
    items: 1,
    status: "cancelled",
    createdAt: "2026-05-23T11:30:00Z",
  },
  {
    id: "ORD-1037",
    customer: "Tom Bradley",
    email: "tom@craftworks.io",
    total: 312.4,
    items: 4,
    status: "delivered",
    createdAt: "2026-05-22T16:55:00Z",
  },
];

export const products: Product[] = [
  {
    id: "PRD-001",
    name: "Pro Workspace Plan",
    sku: "LCH-PRO-01",
    category: "Subscription",
    price: 49,
    stock: 9999,
    status: "active",
    updatedAt: "2026-05-20",
  },
  {
    id: "PRD-002",
    name: "Analytics Add-on",
    sku: "LCH-ANA-02",
    category: "Add-on",
    price: 19,
    stock: 9999,
    status: "active",
    updatedAt: "2026-05-18",
  },
  {
    id: "PRD-003",
    name: "Enterprise Suite",
    sku: "LCH-ENT-03",
    category: "Subscription",
    price: 299,
    stock: 500,
    status: "active",
    updatedAt: "2026-05-15",
  },
  {
    id: "PRD-004",
    name: "Legacy Starter",
    sku: "LCH-STR-04",
    category: "Subscription",
    price: 9,
    stock: 0,
    status: "archived",
    updatedAt: "2026-04-02",
  },
  {
    id: "PRD-005",
    name: "API Credits Pack",
    sku: "LCH-API-05",
    category: "Credits",
    price: 99,
    stock: 1200,
    status: "draft",
    updatedAt: "2026-05-22",
  },
];

export const customers: Customer[] = [
  {
    id: "CUS-201",
    name: "Sarah Chen",
    email: "sarah@nexuslabs.io",
    orders: 24,
    spent: 4820,
    joinedAt: "2025-11-03",
    status: "active",
  },
  {
    id: "CUS-202",
    name: "Marcus Webb",
    email: "marcus@flowstack.dev",
    orders: 18,
    spent: 3290,
    joinedAt: "2025-12-14",
    status: "active",
  },
  {
    id: "CUS-203",
    name: "Elena Rodriguez",
    email: "elena@vaultify.com",
    orders: 31,
    spent: 7150,
    joinedAt: "2025-08-21",
    status: "active",
  },
  {
    id: "CUS-204",
    name: "James Okonkwo",
    email: "james@bright.co",
    orders: 6,
    spent: 890,
    joinedAt: "2026-02-10",
    status: "inactive",
  },
];

export const promotions = [
  {
    id: "PROMO-01",
    name: "Summer Launch 20%",
    code: "SUMMER20",
    discount: "20%",
    status: "active" as const,
    uses: 142,
    endsAt: "2026-06-30",
  },
  {
    id: "PROMO-02",
    name: "First Order",
    code: "WELCOME10",
    discount: "$10",
    status: "active" as const,
    uses: 890,
    endsAt: "2026-12-31",
  },
  {
    id: "PROMO-03",
    name: "Enterprise Trial",
    code: "ENT30",
    discount: "30 days",
    status: "scheduled" as const,
    uses: 0,
    endsAt: "2026-07-15",
  },
];

export const inventoryAlerts = [
  { sku: "LCH-STR-04", name: "Legacy Starter", stock: 0, threshold: 10 },
  { sku: "LCH-API-05", name: "API Credits Pack", stock: 1200, threshold: 500 },
  { sku: "LCH-ENT-03", name: "Enterprise Suite", stock: 500, threshold: 200 },
];

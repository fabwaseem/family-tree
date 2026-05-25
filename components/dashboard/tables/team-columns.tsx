"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { StatusBadge } from "@/components/data-table/status-badge";

export type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
};

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah@launchkit.app",
    role: "Owner",
    status: "active",
  },
  {
    id: "2",
    name: "Marcus Webb",
    email: "marcus@launchkit.app",
    role: "Admin",
    status: "active",
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    email: "elena@launchkit.app",
    role: "Support",
    status: "active",
  },
];

export const teamColumns: ColumnDef<TeamMember>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Member" />,
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.getValue("name")}</p>
        <p className="text-xs text-muted-foreground">{row.original.email}</p>
      </div>
    ),
  },
  { accessorKey: "role", header: "Role" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
];

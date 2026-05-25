"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { StatusBadge } from "@/components/data-table/status-badge";
import type { RecentActivity } from "@/lib/dashboard/data";

export const activityColumns: ColumnDef<RecentActivity>[] = [
  {
    accessorKey: "member",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Member" />,
    cell: ({ row }) => (
      <span className="font-medium text-foreground">{row.getValue("member")}</span>
    ),
  },
  {
    accessorKey: "action",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Action" />,
  },
  {
    accessorKey: "detail",
    header: "Detail",
  },
  {
    accessorKey: "date",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Date" />,
    cell: ({ row }) => format(new Date(row.getValue("date")), "MMM d, yyyy"),
  },
];

"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { StatusBadge } from "@/components/data-table/status-badge";
import type { FamilyMember } from "@/lib/dashboard/data";

export const memberColumns: ColumnDef<FamilyMember>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.getValue("name")}</p>
        <p className="text-xs text-muted-foreground">{row.original.relationship}</p>
      </div>
    ),
  },
  {
    accessorKey: "birthPlace",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Birthplace" />
    ),
  },
  {
    accessorKey: "status",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    cell: ({ row }) => <StatusBadge status={row.getValue("status")} />,
  },
  {
    accessorKey: "birthYear",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Birth year" />
    ),
  },
  {
    accessorKey: "addedAt",
    header: ({ column }) => <DataTableColumnHeader column={column} title="Added" />,
  },
];

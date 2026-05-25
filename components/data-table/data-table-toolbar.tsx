"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import type { Table } from "@tanstack/react-table";

import { Input } from "@/components/ui/input";

type DataTableToolbarProps<TData> = {
  table: Table<TData>;
  searchKey?: string;
  searchPlaceholder?: string;
};

export function DataTableToolbar<TData>({
  table,
  searchKey,
  searchPlaceholder = "Search…",
}: DataTableToolbarProps<TData>) {
  if (!searchKey) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <div className="relative w-full max-w-sm">
        <MagnifyingGlassIcon className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={searchPlaceholder}
          value={(table.getColumn(searchKey)?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn(searchKey)?.setFilterValue(event.target.value)
          }
          className="h-9 pl-9"
        />
      </div>
    </div>
  );
}

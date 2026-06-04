"use client";

import { tables } from "@/lib/mock-data";
import type { TableStatus } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const statusVariant: Record<TableStatus, "brand" | "purple" | "success" | "gray"> = {
  occupied: "brand",
  reserved: "purple",
  "bill-requested": "success",
  free: "gray",
};

const statusLabel: Record<TableStatus, string> = {
  occupied: "Occupied",
  reserved: "Reserved",
  "bill-requested": "Bill",
  free: "Free",
};

const borderColors: Record<TableStatus, string> = {
  occupied: "border-brand/40 bg-brand-light/30 dark:bg-brand-light/10",
  reserved: "border-purple/30 bg-purple-bg/50 dark:bg-purple-bg/20",
  "bill-requested": "border-success/30 bg-success-bg/50 dark:bg-success-bg/20",
  free: "border-black/10 bg-white dark:border-white/10 dark:bg-[#1a1a1a]",
};

export function TableGrid() {
  const displayTables = tables.slice(0, 10);

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Tables</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {displayTables.map((table) => (
          <button
            key={table.id}
            type="button"
            className={cn(
              "rounded-lg border-[0.5px] p-3 text-left transition-transform hover:scale-[1.02]",
              borderColors[table.status]
            )}
          >
            <p className="font-display text-lg font-semibold">T{table.number}</p>
            <Badge variant={statusVariant[table.status]} className="mt-2">
              {statusLabel[table.status]}
            </Badge>
            {table.currentPax !== undefined && (
              <p className="mt-2 text-xs text-[#6b6b6b] dark:text-gray-400">
                {table.currentPax} guests
              </p>
            )}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#6b6b6b] dark:text-gray-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brand" /> Occupied
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-purple" /> Reserved
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-success" /> Bill requested
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-600" /> Free
        </span>
      </div>
    </Card>
  );
}

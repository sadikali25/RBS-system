"use client";

import type { Table } from "@/lib/types";
import { cn } from "@/lib/utils";

interface FloorCanvasProps {
  tables: Table[];
  selectedId: string | null;
  onSelect: (table: Table) => void;
}

const statusStyles: Record<Table["status"], string> = {
  free: "bg-black/5 text-[#6b6b6b] dark:bg-white/10",
  occupied: "bg-brand-light text-brand-dark border-brand/30",
  reserved: "bg-purple-bg text-purple border-purple/30",
  "bill-requested": "bg-success-bg text-success border-success/30",
};

export function FloorCanvas({ tables, selectedId, onSelect }: FloorCanvasProps) {
  return (
    <div className="grid grid-cols-4 gap-4 p-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
      {tables.map((table) => {
        const size =
          table.capacity >= 6 ? "h-24 w-24" : table.capacity >= 4 ? "h-20 w-20" : "h-16 w-16";
        return (
          <button
            key={table.id}
            type="button"
            onClick={() => onSelect(table)}
            className={cn(
              "flex flex-col items-center justify-center rounded-xl border-[0.5px] transition-transform hover:scale-105",
              size,
              statusStyles[table.status],
              selectedId === table.id && "ring-2 ring-brand"
            )}
          >
            <span className="font-display text-lg font-semibold">T{table.number}</span>
            {table.currentPax !== undefined && (
              <span className="text-xs">{table.currentPax} pax</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

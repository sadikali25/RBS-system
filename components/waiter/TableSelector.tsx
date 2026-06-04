"use client";

import type { Table } from "@/lib/types";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

interface TableSelectorProps {
  tables: Table[];
  floor: "A" | "B" | "T";
  onFloorChange: (floor: "A" | "B" | "T") => void;
  selectedTableId: string | null;
  onSelectTable: (tableId: string) => void;
  cartCounts: Record<string, number>;
}

const floorLabels = { A: "Floor A", B: "Floor B", T: "Terrace" };

export function TableSelector({
  tables,
  floor,
  onFloorChange,
  selectedTableId,
  onSelectTable,
  cartCounts,
}: TableSelectorProps) {
  const floorTables = tables.filter((t) => t.floor === floor);

  return (
    <div className="flex h-full flex-col border-r border-black/10 bg-white dark:border-white/10 dark:bg-[#1a1a1a]">
      <div className="border-b border-black/10 p-4 dark:border-white/10">
        <h2 className="font-display text-lg font-semibold">Mezzanine</h2>
        <p className="text-xs text-success">● Service active</p>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-brand-light/50 p-2 dark:bg-brand-light/10">
          <Avatar initials="RS" size="sm" />
          <div>
            <p className="text-sm font-medium">Rahul Sharma</p>
            <p className="text-xs text-[#6b6b6b]">Waiter</p>
          </div>
        </div>
      </div>
      <div className="flex border-b border-black/10 dark:border-white/10">
        {(["A", "B", "T"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => onFloorChange(f)}
            className={cn(
              "flex-1 px-2 py-2 text-xs font-medium",
              floor === f
                ? "border-b-2 border-brand text-brand"
                : "text-[#6b6b6b]"
            )}
          >
            {floorLabels[f]}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {floorTables.map((table) => {
          const isSelected = selectedTableId === table.id;
          const isOccupied = table.status === "occupied";
          const hasCart = (cartCounts[table.id] ?? 0) > 0;
          let dotColor = "bg-gray-400";
          if (isSelected) dotColor = "bg-orange-500";
          else if (hasCart) dotColor = "bg-amber-500";
          else if (isOccupied) dotColor = "bg-danger";
          else dotColor = "bg-success";

          return (
            <button
              key={table.id}
              type="button"
              disabled={isOccupied && !isSelected}
              onClick={() => onSelectTable(table.id)}
              className={cn(
                "mb-2 flex w-full items-center justify-between rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                isSelected
                  ? "border-brand bg-brand-light/50 dark:bg-brand-light/10"
                  : "border-black/10 hover:bg-black/5 dark:border-white/10",
                isOccupied && !isSelected && "cursor-not-allowed opacity-50"
              )}
            >
              <span>
                T{table.number} · {table.capacity} seats
              </span>
              <div className="flex items-center gap-2">
                {hasCart && (
                  <span className="text-xs text-[#6b6b6b]">{cartCounts[table.id]} items</span>
                )}
                <span className={cn("h-2 w-2 rounded-full", dotColor)} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

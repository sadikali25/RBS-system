"use client";

import { Pencil, Trash2 } from "lucide-react";
import type { InventoryItem } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface InventoryTableProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
}

const statusVariant: Record<InventoryItem["status"], "success" | "warning" | "danger"> = {
  "in-stock": "success",
  "low-stock": "warning",
  "out-of-stock": "danger",
};

export function InventoryTable({ items, onEdit, onDelete }: InventoryTableProps) {
  if (items.length === 0) {
    return (
      <div className="py-16 text-center text-sm text-[#6b6b6b]">
        No inventory items match your filters
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-card border-[0.5px] border-black/10 bg-white dark:border-white/10 dark:bg-[#1a1a1a]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-black/10 text-left text-xs text-[#6b6b6b] dark:border-white/10">
            <th className="px-4 py-3">Item Name</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Unit</th>
            <th className="px-4 py-3">In Stock</th>
            <th className="px-4 py-3">Reorder</th>
            <th className="px-4 py-3">Max</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Supplier</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-black/10 hover:bg-black/[0.02] dark:border-white/10">
              <td className="px-4 py-3 font-medium">{item.name}</td>
              <td className="px-4 py-3">{item.category}</td>
              <td className="px-4 py-3">{item.unit}</td>
              <td className="px-4 py-3">{item.inStock}</td>
              <td className="px-4 py-3">{item.reorderLevel}</td>
              <td className="px-4 py-3">{item.maxStock}</td>
              <td className="px-4 py-3">
                <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
              </td>
              <td className="px-4 py-3 text-[#6b6b6b]">{item.supplier ?? "—"}</td>
              <td className="px-4 py-3">
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => onEdit(item)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onDelete(item)}>
                    <Trash2 className="h-4 w-4 text-danger" />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

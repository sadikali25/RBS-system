import type { InventoryItem } from "@/lib/types";
import { AlertTriangle } from "lucide-react";

interface LowStockAlertProps {
  items: InventoryItem[];
}

export function LowStockAlert({ items }: LowStockAlertProps) {
  const low = items.filter(
    (i) => i.status === "low-stock" || i.status === "out-of-stock"
  );

  if (low.length === 0) return null;

  return (
    <div className="rounded-card border border-warning/30 bg-warning-bg p-4 dark:bg-warning-bg/20">
      <div className="mb-2 flex items-center gap-2 font-medium text-warning">
        <AlertTriangle className="h-5 w-5" />
        Low stock alert
      </div>
      <ul className="space-y-1 text-sm">
        {low.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>: {item.inStock} {item.unit} left (reorder at {item.reorderLevel})
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
import type { Order, OrderStatus } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatCurrency, formatTimeAgo, cn } from "@/lib/utils";

interface OrdersTableProps {
  orders: Order[];
  selectedId: string | null;
  onSelect: (order: Order) => void;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
}

const statusVariant: Record<OrderStatus, "purple" | "warning" | "success" | "gray" | "danger"> = {
  new: "purple",
  preparing: "warning",
  ready: "success",
  served: "gray",
  cancelled: "danger",
};

export function OrdersTable({
  orders,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
}: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-black/10 py-16 text-center dark:border-white/10">
        <p className="font-medium">No orders found</p>
        <p className="mt-1 text-sm text-[#6b6b6b]">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-card border-[0.5px] border-black/10 bg-white dark:border-white/10 dark:bg-[#1a1a1a]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-black/10 text-left text-xs text-[#6b6b6b] dark:border-white/10">
            <th className="px-4 py-3 font-medium">Order ID</th>
            <th className="px-4 py-3 font-medium">Table</th>
            <th className="px-4 py-3 font-medium">Items</th>
            <th className="px-4 py-3 font-medium">Amount</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 font-medium">Time</th>
            <th className="px-4 py-3 font-medium">Waiter</th>
            <th className="px-4 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              onClick={() => onSelect(order)}
              className={cn(
                "cursor-pointer border-b border-black/10 transition-colors hover:bg-brand-light/30 dark:border-white/10 dark:hover:bg-brand-light/10",
                selectedId === order.id && "bg-brand-light/50 dark:bg-brand-light/10"
              )}
            >
              <td className="px-4 py-3 font-medium">{order.id}</td>
              <td className="px-4 py-3">{order.tableName}</td>
              <td className="px-4 py-3">{order.items.length}</td>
              <td className="px-4 py-3">{formatCurrency(order.total)}</td>
              <td className="px-4 py-3">
                <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
              </td>
              <td className="px-4 py-3 text-[#6b6b6b]">{formatTimeAgo(order.createdAt)}</td>
              <td className="px-4 py-3">{order.waiter}</td>
              <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" onClick={() => onSelect(order)}>
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onEdit(order)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => onDelete(order)}>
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

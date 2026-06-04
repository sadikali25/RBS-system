"use client";

import type { Order, OrderStatus } from "@/lib/types";
import { KitchenTicket } from "./KitchenTicket";
import { cn } from "@/lib/utils";

interface KitchenBoardProps {
  orders: Order[];
  onStatusChange: (orderId: string, newStatus: OrderStatus) => void;
}

const columns: { status: OrderStatus; title: string; headerClass: string }[] = [
  { status: "new", title: "New Orders", headerClass: "bg-purple-bg text-purple" },
  { status: "preparing", title: "Preparing", headerClass: "bg-warning-bg text-warning" },
  { status: "ready", title: "Ready to Serve", headerClass: "bg-success-bg text-success" },
];

export function KitchenBoard({ orders, onStatusChange }: KitchenBoardProps) {
  const handleAction = (orderId: string) => {
    const order = orders.find((o) => o.id === orderId);
    if (!order) return;
    const next: Record<OrderStatus, OrderStatus | null> = {
      new: "preparing",
      preparing: "ready",
      ready: "served",
      served: null,
      cancelled: null,
    };
    const newStatus = next[order.status];
    if (newStatus) onStatusChange(orderId, newStatus);
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {columns.map((col) => {
        const colOrders = orders.filter((o) => o.status === col.status);
        return (
          <div key={col.status} className="flex flex-col">
            <div
              className={cn(
                "mb-3 rounded-lg px-4 py-2 text-center text-sm font-semibold",
                col.headerClass
              )}
            >
              {col.title} ({colOrders.length})
            </div>
            <div className="flex flex-col gap-3">
              {colOrders.length === 0 ? (
                <p className="rounded-card border border-dashed border-black/10 py-8 text-center text-sm text-[#6b6b6b] dark:border-white/10">
                  No orders
                </p>
              ) : (
                colOrders.map((order) => (
                  <KitchenTicket
                    key={order.id}
                    order={order}
                    onAction={handleAction}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

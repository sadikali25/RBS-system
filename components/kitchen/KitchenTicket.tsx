"use client";

import type { Order } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { formatTimeAgo, cn } from "@/lib/utils";

interface KitchenTicketProps {
  order: Order;
  onAction: (orderId: string) => void;
}

function getTimerColor(createdAt: string): string {
  const mins = (Date.now() - new Date(createdAt).getTime()) / 60000;
  if (mins < 10) return "text-success";
  if (mins < 20) return "text-warning";
  return "text-danger";
}

export function KitchenTicket({ order, onAction }: KitchenTicketProps) {
  const vegCount = order.items.filter((i) => i.dietary === "veg").reduce((s, i) => s + i.quantity, 0);
  const nonVegCount = order.items.filter((i) => i.dietary === "non-veg").reduce((s, i) => s + i.quantity, 0);

  const actionLabel =
    order.status === "new"
      ? "Start Cooking"
      : order.status === "preparing"
        ? "Mark Ready"
        : "Mark Served";

  const actionVariant =
    order.status === "new" ? "primary" : order.status === "preparing" ? "primary" : "primary";

  return (
    <div className="rounded-card border-[0.5px] border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a]">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <p className="font-display text-2xl font-semibold">{order.tableName}</p>
          <p className="text-xs text-[#6b6b6b] dark:text-gray-400">{order.id}</p>
        </div>
        <span className={cn("text-sm font-medium", getTimerColor(order.createdAt))}>
          {formatTimeAgo(order.createdAt)}
        </span>
      </div>
      <ul className="mb-3 space-y-2">
        {order.items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-2 text-sm">
            <span
              className={cn(
                "h-2 w-2 shrink-0 rounded-full",
                item.dietary === "veg" ? "bg-success" : "bg-danger"
              )}
            />
            <span className="flex-1">{item.name}</span>
            <span className="font-medium">×{item.quantity}</span>
          </li>
        ))}
      </ul>
      <p className="mb-3 text-xs text-[#6b6b6b] dark:text-gray-400">
        {vegCount} Veg · {nonVegCount} Non-veg
      </p>
      <Button
        variant={actionVariant}
        size="sm"
        className="w-full"
        onClick={() => onAction(order.id)}
      >
        {actionLabel}
      </Button>
    </div>
  );
}

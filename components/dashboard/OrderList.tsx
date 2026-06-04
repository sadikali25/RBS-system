"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { orders } from "@/lib/mock-data";
import type { OrderStatus } from "@/lib/types";
import { formatTimeAgo, cn } from "@/lib/utils";

const tabs: { key: OrderStatus | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "preparing", label: "Preparing" },
  { key: "ready", label: "Ready" },
];

const statusVariant: Record<
  OrderStatus,
  "brand" | "warning" | "success" | "gray" | "danger" | "purple"
> = {
  new: "purple",
  preparing: "warning",
  ready: "success",
  served: "gray",
  cancelled: "danger",
};

export function OrderList() {
  const [tab, setTab] = useState<OrderStatus | "all">("all");

  const active = orders.filter((o) =>
    ["new", "preparing", "ready"].includes(o.status)
  );

  const filtered =
    tab === "all"
      ? active.slice(0, 5)
      : active.filter((o) => o.status === tab).slice(0, 5);

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Active orders</h3>
      <div className="mb-4 flex gap-2 border-b border-black/10 dark:border-white/10">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "border-b-2 px-3 py-2 text-sm font-medium transition-colors",
              tab === t.key
                ? "border-brand text-brand"
                : "border-transparent text-[#6b6b6b] hover:text-[#1a1a1a] dark:text-gray-400"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="py-8 text-center text-sm text-[#6b6b6b]">No orders in this status</p>
      ) : (
        <ul className="space-y-3">
          {filtered.map((order) => (
            <li
              key={order.id}
              className="flex items-center justify-between rounded-lg border border-black/10 p-3 dark:border-white/10"
            >
              <div>
                <p className="font-medium">{order.tableName}</p>
                <p className="text-xs text-[#6b6b6b] dark:text-gray-400">
                  {order.items.length} items · {formatTimeAgo(order.createdAt)}
                </p>
              </div>
              <Badge variant={statusVariant[order.status]}>
                {order.status}
              </Badge>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

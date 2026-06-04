"use client";

import { useState, useEffect } from "react";
import { orders as initialOrders } from "@/lib/mock-data";
import { KitchenBoard } from "@/components/kitchen/KitchenBoard";
import type { Order, OrderStatus } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/providers/ToastProvider";

export default function KitchenPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [clock, setClock] = useState("");
  const { showToast } = useToast();

  useEffect(() => {
    const tick = () => {
      setClock(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const active = orders.filter((o) =>
    ["new", "preparing", "ready"].includes(o.status)
  );

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: newStatus, updatedAt: new Date().toISOString() }
          : o
      )
    );
    showToast(`Order moved to ${newStatus}`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border-[0.5px] border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a]">
        <div>
          <h2 className="font-display text-xl font-semibold">Kitchen Display</h2>
          <p className="font-mono text-lg text-brand">{clock}</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="purple">{active.length} active orders</Badge>
          <Badge variant="warning">Avg prep: 14 min</Badge>
        </div>
      </div>
      <KitchenBoard orders={active} onStatusChange={handleStatusChange} />
    </div>
  );
}

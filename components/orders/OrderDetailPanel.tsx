"use client";

import { X, Printer } from "lucide-react";
import type { Order } from "@/lib/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, cn } from "@/lib/utils";

interface OrderDetailPanelProps {
  order: Order | null;
  onClose: () => void;
}

export function OrderDetailPanel({ order, onClose }: OrderDetailPanelProps) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card className="print-bill mt-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold">Order {order.id}</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="mr-1 h-4 w-4" />
            Print Bill
          </Button>
          <button type="button" onClick={onClose} className="p-1">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mb-4 flex flex-wrap gap-4 text-sm">
        <span>Table: <strong>{order.tableName}</strong></span>
        <span>Waiter: {order.waiter}</span>
        <span>Pax: {order.pax}</span>
        <Badge variant="brand">{order.status}</Badge>
      </div>
      <ul className="mb-4 space-y-2 border-b border-black/10 pb-4 dark:border-white/10">
        {order.items.map((item, i) => (
          <li key={i} className="flex justify-between text-sm">
            <span className="flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  item.dietary === "veg" ? "bg-success" : "bg-danger"
                )}
              />
              {item.name} × {item.quantity}
            </span>
            <span>{formatCurrency(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatCurrency(order.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>GST (5%)</span>
          <span>{formatCurrency(order.gst)}</span>
        </div>
        <div className="flex justify-between">
          <span>Service charge (2%)</span>
          <span>{formatCurrency(order.serviceCharge)}</span>
        </div>
        <div className="flex justify-between border-t border-black/10 pt-2 text-base font-semibold dark:border-white/10">
          <span>Total</span>
          <span className="text-brand">{formatCurrency(order.total)}</span>
        </div>
      </div>
      {order.note && (
        <p className="mt-4 text-sm text-[#6b6b6b]">
          <strong>Note:</strong> {order.note}
        </p>
      )}
    </Card>
  );
}

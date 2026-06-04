"use client";

import Link from "next/link";
import { X } from "lucide-react";
import type { Table } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { orders } from "@/lib/mock-data";

interface TableDetailPanelProps {
  table: Table | null;
  onClose: () => void;
  onRequestBill?: (tableId: string) => void;
  onFreeTable?: (tableId: string) => void;
}

export function TableDetailPanel({
  table,
  onClose,
  onRequestBill,
  onFreeTable,
}: TableDetailPanelProps) {
  if (!table) return null;

  const order = table.currentOrderId
    ? orders.find((o) => o.id === table.currentOrderId)
    : null;

  const statusVariant: Record<Table["status"], "gray" | "brand" | "purple" | "success"> = {
    free: "gray",
    occupied: "brand",
    reserved: "purple",
    "bill-requested": "success",
  };

  return (
    <div className="fixed right-0 top-0 z-40 flex h-full w-full max-w-sm flex-col border-l border-black/10 bg-white shadow-none dark:border-white/10 dark:bg-[#1a1a1a] md:relative md:max-w-xs">
      <div className="flex items-center justify-between border-b border-black/10 p-4 dark:border-white/10">
        <h3 className="font-display text-lg font-semibold">T{table.number}</h3>
        <button type="button" onClick={onClose}>
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <p className="text-sm text-[#6b6b6b]">
          Floor {table.floor === "T" ? "Terrace" : table.floor} · {table.capacity} seats
        </p>
        <Badge variant={statusVariant[table.status]} className="mt-2">
          {table.status}
        </Badge>

        {table.status === "occupied" && (
          <div className="mt-6 space-y-4">
            <p className="text-sm">Guests: <strong>{table.currentPax}</strong></p>
            {order && (
              <>
                <p className="text-sm">Order: {order.id}</p>
                <ul className="text-sm text-[#6b6b6b]">
                  {order.items.slice(0, 3).map((i, idx) => (
                    <li key={idx}>{i.name} × {i.quantity}</li>
                  ))}
                </ul>
                <Link href="/orders" className="text-sm text-brand hover:underline">
                  View Full Order
                </Link>
              </>
            )}
            <Button className="w-full" variant="outline" onClick={() => onRequestBill?.(table.id)}>
              Request Bill
            </Button>
            <Button className="w-full" variant="outline" onClick={() => onFreeTable?.(table.id)}>
              Free Table
            </Button>
          </div>
        )}

        {table.status === "reserved" && (
          <div className="mt-6 space-y-4">
            <p className="text-sm">Guest: <strong>{table.reservedFor}</strong></p>
            <p className="text-sm">Time: {table.reservedAt}</p>
            <Button className="w-full">Seat Now</Button>
          </div>
        )}

        {table.status === "free" && (
          <div className="mt-6 flex flex-col gap-2">
            <Link href="/waiter">
              <Button className="w-full">New Order</Button>
            </Link>
            <Link href="/reservations">
              <Button className="w-full" variant="outline">
                Make Reservation
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

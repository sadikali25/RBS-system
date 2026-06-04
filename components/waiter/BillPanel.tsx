"use client";

import { Receipt, Check, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { textareaClassName } from "@/components/ui/FormField";
import { calcOrderTotals, formatCurrency, cn } from "@/lib/utils";

export interface CartLine {
  menuItemId: number;
  name: string;
  quantity: number;
  price: number;
  dietary: "veg" | "non-veg";
}

interface BillPanelProps {
  tableLabel: string | null;
  pax: number;
  cart: CartLine[];
  note: string;
  onNoteChange: (note: string) => void;
  onRemoveItem: (menuItemId: number) => void;
  onPlaceOrder: () => void;
  onClear: () => void;
  onNewOrder: () => void;
  success: { orderId: string; total: number } | null;
}

export function BillPanel({
  tableLabel,
  pax,
  cart,
  note,
  onNoteChange,
  onRemoveItem,
  onPlaceOrder,
  onClear,
  onNewOrder,
  success,
}: BillPanelProps) {
  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const { gst, serviceCharge, total } = calcOrderTotals(subtotal);

  if (success) {
    return (
      <div className="flex h-full flex-col items-center justify-center border-l border-black/10 bg-white p-6 text-center dark:border-white/10 dark:bg-[#1a1a1a]">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success-bg">
          <Check className="h-8 w-8 text-success" />
        </div>
        <h3 className="font-display text-lg font-semibold">Order sent to kitchen!</h3>
        <Badge variant="success" className="mt-2">
          {success.orderId}
        </Badge>
        <p className="mt-4 text-sm text-[#6b6b6b]">
          {tableLabel} · {pax} guests · {formatCurrency(success.total)}
        </p>
        <Button className="mt-6 w-full" onClick={onNewOrder}>
          New Order
        </Button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col border-l border-black/10 bg-white dark:border-white/10 dark:bg-[#1a1a1a]">
      <div className="flex items-center justify-between border-b border-black/10 p-4 dark:border-white/10">
        <h3 className="font-display font-semibold">Bill</h3>
        {cart.length > 0 && (
          <Badge variant="brand">{cart.length}</Badge>
        )}
      </div>
      {tableLabel && (
        <div className="border-b border-black/10 bg-brand-light/30 px-4 py-2 text-sm dark:border-white/10 dark:bg-brand-light/10">
          {tableLabel} · {pax} guests
        </div>
      )}
      <div className="flex-1 overflow-y-auto p-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-[#6b6b6b]">
            <Receipt className="mb-2 h-10 w-10 opacity-40" />
            <p className="text-sm">Add items from menu</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {cart.map((item) => (
              <li key={item.menuItemId} className="flex items-start gap-2 text-sm">
                <span
                  className={cn(
                    "mt-1 h-2 w-2 shrink-0 rounded-full",
                    item.dietary === "veg" ? "bg-success" : "bg-danger"
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-[#6b6b6b]">
                    {item.quantity} × {formatCurrency(item.price)}
                  </p>
                </div>
                <span className="font-medium">
                  {formatCurrency(item.price * item.quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.menuItemId)}
                  className="text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="border-t border-black/10 p-4 dark:border-white/10">
        <textarea
          className={cn(textareaClassName, "mb-4 text-xs")}
          placeholder="Special instructions..."
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
        />
        <div className="mb-4 space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between text-[#6b6b6b]">
            <span>GST 5%</span>
            <span>{formatCurrency(gst)}</span>
          </div>
          <div className="flex justify-between text-[#6b6b6b]">
            <span>Service charge 2%</span>
            <span>{formatCurrency(serviceCharge)}</span>
          </div>
          <div className="flex justify-between border-t border-black/10 pt-2 text-lg font-semibold dark:border-white/10">
            <span>TOTAL</span>
            <span className="text-brand">{formatCurrency(total)}</span>
          </div>
        </div>
        <Button
          className="mb-2 w-full"
          disabled={!tableLabel || cart.length === 0}
          onClick={onPlaceOrder}
        >
          Place Order
        </Button>
        <Button variant="outline" className="w-full" onClick={onClear}>
          Clear Order
        </Button>
      </div>
    </div>
  );
}

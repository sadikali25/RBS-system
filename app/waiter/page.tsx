"use client";

import { useState, useCallback } from "react";
import { tables as initialTables } from "@/lib/mock-data";
import { TableSelector } from "@/components/waiter/TableSelector";
import { MenuGrid } from "@/components/waiter/MenuGrid";
import { BillPanel, type CartLine } from "@/components/waiter/BillPanel";
import type { MenuItem } from "@/lib/types";
import { calcOrderTotals, generateId } from "@/lib/utils";
import { useToast } from "@/providers/ToastProvider";

export default function WaiterPage() {
  const [tables] = useState(initialTables);
  const [floor, setFloor] = useState<"A" | "B" | "T">("A");
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [paxByTable, setPaxByTable] = useState<Record<string, number>>({});
  const [cartsByTable, setCartsByTable] = useState<Record<string, CartLine[]>>({});
  const [notesByTable, setNotesByTable] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<{ orderId: string; total: number } | null>(null);
  const { showToast } = useToast();

  const pax = selectedTableId ? paxByTable[selectedTableId] ?? 2 : 2;
  const cart = selectedTableId ? cartsByTable[selectedTableId] ?? [] : [];
  const note = selectedTableId ? notesByTable[selectedTableId] ?? "" : "";

  const cartCounts = Object.fromEntries(
    Object.entries(cartsByTable).map(([id, items]) => [
      id,
      items.reduce((s, i) => s + i.quantity, 0),
    ])
  );

  const saveCart = useCallback(
    (tableId: string, items: CartLine[]) => {
      setCartsByTable((prev) => ({ ...prev, [tableId]: items }));
    },
    []
  );

  const handleSelectTable = (tableId: string) => {
    setSelectedTableId(tableId);
    setSuccess(null);
    if (!paxByTable[tableId]) {
      setPaxByTable((prev) => ({ ...prev, [tableId]: 2 }));
    }
  };

  const handleAdd = (item: MenuItem) => {
    if (!selectedTableId) return;
    const current = cartsByTable[selectedTableId] ?? [];
    const existing = current.find((c) => c.menuItemId === item.id);
    const updated = existing
      ? current.map((c) =>
          c.menuItemId === item.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      : [
          ...current,
          {
            menuItemId: item.id,
            name: item.name,
            quantity: 1,
            price: item.price,
            dietary: item.dietary,
          },
        ];
    saveCart(selectedTableId, updated);
  };

  const handleUpdateQty = (menuItemId: number, delta: number) => {
    if (!selectedTableId) return;
    const current = cartsByTable[selectedTableId] ?? [];
    const updated = current
      .map((c) =>
        c.menuItemId === menuItemId
          ? { ...c, quantity: c.quantity + delta }
          : c
      )
      .filter((c) => c.quantity > 0);
    saveCart(selectedTableId, updated);
  };

  const tableLabel = selectedTableId
    ? `T${tables.find((t) => t.id === selectedTableId)?.number ?? ""}`
    : null;

  const handlePlaceOrder = () => {
    if (!selectedTableId || cart.length === 0) return;
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const { total } = calcOrderTotals(subtotal);
    const orderId = generateId("ORD");
    setSuccess({ orderId, total });
    saveCart(selectedTableId, []);
    showToast("Order placed successfully", "success");
  };

  const handleClear = () => {
    if (selectedTableId) saveCart(selectedTableId, []);
  };

  const handleNewOrder = () => {
    setSuccess(null);
    setSelectedTableId(null);
  };

  return (
    <div className="-m-4 flex h-[calc(100vh-120px)] flex-col md:-m-6 md:flex-row">
      <div className="h-48 shrink-0 md:h-auto md:w-[200px] lg:block">
        <TableSelector
          tables={tables}
          floor={floor}
          onFloorChange={setFloor}
          selectedTableId={selectedTableId}
          onSelectTable={handleSelectTable}
          cartCounts={cartCounts}
        />
      </div>
      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <MenuGrid
          selectedTable={selectedTableId}
          pax={pax}
          onPaxChange={(n) =>
            selectedTableId &&
            setPaxByTable((prev) => ({ ...prev, [selectedTableId]: n }))
          }
          cart={cart}
          onAdd={handleAdd}
          onUpdateQty={handleUpdateQty}
        />
        <div className="h-80 shrink-0 md:h-auto md:w-[240px]">
          <BillPanel
            tableLabel={tableLabel}
            pax={pax}
            cart={cart}
            note={note}
            onNoteChange={(n) =>
              selectedTableId &&
              setNotesByTable((prev) => ({ ...prev, [selectedTableId]: n }))
            }
            onRemoveItem={(id) => {
              if (!selectedTableId) return;
              const updated = (cartsByTable[selectedTableId] ?? []).filter(
                (c) => c.menuItemId !== id
              );
              saveCart(selectedTableId, updated);
            }}
            onPlaceOrder={handlePlaceOrder}
            onClear={handleClear}
            onNewOrder={handleNewOrder}
            success={success}
          />
        </div>
      </div>
    </div>
  );
}

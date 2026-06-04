"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName, selectClassName, textareaClassName } from "@/components/ui/FormField";
import type { Order, OrderItem } from "@/lib/types";
import { menuItems, tables } from "@/lib/mock-data";
import { calcOrderTotals, generateId, cn } from "@/lib/utils";

interface NewOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (order: Order) => void;
  editingOrder?: Order | null;
}

export function NewOrderModal({
  isOpen,
  onClose,
  onSave,
  editingOrder,
}: NewOrderModalProps) {
  const [tableId, setTableId] = useState("");
  const [waiter, setWaiter] = useState("");
  const [pax, setPax] = useState(2);
  const [note, setNote] = useState("");
  const [selectedMenuId, setSelectedMenuId] = useState("");
  const [qty, setQty] = useState(1);
  const [items, setItems] = useState<OrderItem[]>([]);

  const freeTables = tables.filter((t) => t.status === "free" || editingOrder?.tableId === t.id);

  useEffect(() => {
    if (editingOrder) {
      setTableId(editingOrder.tableId);
      setWaiter(editingOrder.waiter);
      setPax(editingOrder.pax);
      setNote(editingOrder.note ?? "");
      setItems(editingOrder.items);
    } else {
      setTableId("");
      setWaiter("");
      setPax(2);
      setNote("");
      setItems([]);
    }
  }, [editingOrder, isOpen]);

  const addItem = () => {
    const menu = menuItems.find((m) => m.id === Number(selectedMenuId));
    if (!menu) return;
    setItems((prev) => {
      const existing = prev.find((i) => i.menuItemId === menu.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItemId === menu.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          menuItemId: menu.id,
          name: menu.name,
          quantity: qty,
          price: menu.price,
          dietary: menu.dietary,
        },
      ];
    });
    setSelectedMenuId("");
    setQty(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const table = tables.find((t) => t.id === tableId);
    if (!table || items.length === 0) return;
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const totals = calcOrderTotals(subtotal);
    const now = new Date().toISOString();
    const order: Order = {
      id: editingOrder?.id ?? generateId("ORD"),
      tableId: table.id,
      tableName: `T${table.number}`,
      floor: table.floor === "T" ? "Terrace" : `Floor ${table.floor}`,
      items,
      status: editingOrder?.status ?? "new",
      waiter,
      pax,
      note: note || undefined,
      createdAt: editingOrder?.createdAt ?? now,
      updatedAt: now,
      ...totals,
    };
    onSave(order);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingOrder ? "Edit Order" : "New Order"}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Table" required>
            <select
              className={selectClassName}
              value={tableId}
              onChange={(e) => setTableId(e.target.value)}
              required
            >
              <option value="">Select table</option>
              {freeTables.map((t) => (
                <option key={t.id} value={t.id}>
                  T{t.number} (Floor {t.floor})
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Waiter" required>
            <input
              className={inputClassName}
              value={waiter}
              onChange={(e) => setWaiter(e.target.value)}
              required
            />
          </FormField>
          <FormField label="Guest count">
            <input
              type="number"
              min={1}
              max={20}
              className={inputClassName}
              value={pax}
              onChange={(e) => setPax(Number(e.target.value))}
            />
          </FormField>
        </div>
        <FormField label="Add items">
          <div className="flex gap-2">
            <select
              className={cn(selectClassName, "flex-1")}
              value={selectedMenuId}
              onChange={(e) => setSelectedMenuId(e.target.value)}
            >
              <option value="">Select menu item</option>
              {menuItems.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — ₹{m.price}
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              className={cn(inputClassName, "w-20")}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
            />
            <Button type="button" variant="outline" onClick={addItem}>
              Add
            </Button>
          </div>
        </FormField>
        {items.length > 0 && (
          <ul className="rounded-md border border-black/10 p-3 text-sm dark:border-white/10">
            {items.map((item, i) => (
              <li key={i} className="flex justify-between py-1">
                <span>{item.name} × {item.quantity}</span>
                <button
                  type="button"
                  className="text-danger text-xs"
                  onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <FormField label="Special instructions">
          <textarea
            className={textareaClassName}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </FormField>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!tableId || items.length === 0}>
            {editingOrder ? "Update" : "Create Order"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

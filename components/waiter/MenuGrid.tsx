"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { MenuItem } from "@/lib/types";
import { menuItems } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { inputClassName } from "@/components/ui/FormField";
import { cn, formatCurrency } from "@/lib/utils";

const categories = [
  "All",
  "Starters",
  "Main Course",
  "Rice & Biryani",
  "Breads",
  "South Indian",
  "Beverages",
  "Desserts",
];

interface CartLine {
  menuItemId: number;
  name: string;
  quantity: number;
  price: number;
  dietary: "veg" | "non-veg";
}

interface MenuGridProps {
  selectedTable: string | null;
  pax: number;
  onPaxChange: (pax: number) => void;
  cart: CartLine[];
  onAdd: (item: MenuItem) => void;
  onUpdateQty: (menuItemId: number, delta: number) => void;
}

export function MenuGrid({
  selectedTable,
  pax,
  onPaxChange,
  cart,
  onAdd,
  onUpdateQty,
}: MenuGridProps) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = menuItems.filter((m) => {
    const matchCat = category === "All" || m.category === category;
    const matchSearch =
      !search || m.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch && m.available;
  });

  const getQty = (id: number) =>
    cart.find((c) => c.menuItemId === id)?.quantity ?? 0;

  if (!selectedTable) {
    return (
      <div className="flex flex-1 items-center justify-center bg-[#F7F6F3] p-8 dark:bg-[#0f0f0f]">
        <p className="text-[#6b6b6b]">Select a table to begin</p>
      </div>
    );
  }

  const tableLabel = selectedTable.replace("t", "T").toUpperCase();

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#F7F6F3] dark:bg-[#0f0f0f]">
      <div className="flex flex-wrap items-center gap-3 border-b border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a]">
        <span className="rounded-full bg-brand px-3 py-1 text-sm font-medium text-white">
          {tableLabel}
        </span>
        <div className="flex items-center gap-2 rounded-md border border-black/10 px-2 dark:border-white/10">
          <button type="button" onClick={() => onPaxChange(Math.max(1, pax - 1))}>
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm font-medium">{pax}</span>
          <button type="button" onClick={() => onPaxChange(pax + 1)}>
            <Plus className="h-4 w-4" />
          </button>
          <span className="text-xs text-[#6b6b6b]">Pax</span>
        </div>
        <input
          className={cn(inputClassName, "max-w-xs flex-1")}
          placeholder="Search menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="flex gap-2 overflow-x-auto border-b border-black/10 bg-white px-4 py-2 dark:border-white/10 dark:bg-[#1a1a1a]">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              "shrink-0 rounded-full px-3 py-1 text-xs font-medium",
              category === cat
                ? "bg-brand text-white"
                : "bg-black/5 text-[#6b6b6b] dark:bg-white/10"
            )}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3">
          {filtered.map((item) => {
            const qty = getQty(item.id);
            const inCart = qty > 0;
            return (
              <div
                key={item.id}
                className={cn(
                  "flex flex-col rounded-card border-[0.5px] bg-white p-3 dark:bg-[#1a1a1a]",
                  inCart
                    ? "border-brand bg-brand-light/30 dark:bg-brand-light/10"
                    : "border-black/10 dark:border-white/10"
                )}
              >
                <div className="mb-2 flex items-start justify-between">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      item.dietary === "veg" ? "bg-success" : "bg-danger"
                    )}
                  />
                  <span className="text-xs font-medium">{formatCurrency(item.price)}</span>
                </div>
                <p className="font-semibold text-sm leading-tight">{item.name}</p>
                <p className="mt-1 line-clamp-2 flex-1 text-[10px] text-[#6b6b6b]">
                  {item.description}
                </p>
                <div className="mt-2">
                  {qty === 0 ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full"
                      onClick={() => onAdd(item)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  ) : (
                    <div className="flex items-center justify-between rounded-md border border-brand">
                      <button
                        type="button"
                        className="px-2 py-1"
                        onClick={() => onUpdateQty(item.id, -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-medium">{qty}</span>
                      <button
                        type="button"
                        className="px-2 py-1"
                        onClick={() => onUpdateQty(item.id, 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

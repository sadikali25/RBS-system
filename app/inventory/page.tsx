"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { inventory as initialInventory } from "@/lib/mock-data";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { inputClassName } from "@/components/ui/FormField";
import { LowStockAlert } from "@/components/inventory/LowStockAlert";
import { InventoryTable } from "@/components/inventory/InventoryTable";
import { InventoryModal } from "@/components/inventory/InventoryModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { InventoryItem } from "@/lib/types";
import { useToast } from "@/providers/ToastProvider";
import { cn } from "@/lib/utils";
import { Package, AlertTriangle, Ban } from "lucide-react";

const categories = ["All", "Vegetables", "Dairy", "Meat", "Beverages", "Dry Goods", "Condiments"];

export default function InventoryPage() {
  const [items, setItems] = useState(initialInventory);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<InventoryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InventoryItem | null>(null);
  const { showToast } = useToast();

  const lowCount = items.filter((i) => i.status === "low-stock").length;
  const outCount = items.filter((i) => i.status === "out-of-stock").length;

  const filtered = useMemo(() => {
    return items.filter((i) => {
      const matchCat = category === "All" || i.category === category;
      const matchSearch =
        !search || i.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [items, category, search]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Items" value="30" icon={Package} iconColor="#D85A30" iconBg="#FAECE7" />
        <StatCard label="Low Stock" value={String(lowCount)} icon={AlertTriangle} iconColor="#854F0B" iconBg="#FAEEDA" />
        <StatCard label="Out of Stock" value={String(outCount)} icon={Ban} iconColor="#A32D2D" iconBg="#FCEBEB" />
      </div>

      <LowStockAlert items={items} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                category === cat ? "bg-brand text-white" : "bg-black/5 dark:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            className={cn(inputClassName, "max-w-xs")}
            placeholder="Search items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        </div>
      </div>

      <InventoryTable
        items={filtered}
        onEdit={(item) => {
          setEditing(item);
          setModalOpen(true);
        }}
        onDelete={setDeleteTarget}
      />

      <InventoryModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        editing={editing}
        onSave={(item) => {
          setItems((prev) => {
            const exists = prev.find((i) => i.id === item.id);
            if (exists) return prev.map((i) => (i.id === item.id ? item : i));
            return [item, ...prev];
          });
          showToast(editing ? "Item updated" : "Item added", "success");
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
            showToast("Item deleted", "error");
          }
        }}
        title="Delete item"
        message={`Delete ${deleteTarget?.name}?`}
        confirmLabel="Delete"
        danger
      />
    </div>
  );
}

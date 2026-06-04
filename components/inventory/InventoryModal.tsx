"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName, selectClassName } from "@/components/ui/FormField";
import type { InventoryItem } from "@/lib/types";
import { generateId, updateInventoryItem } from "@/lib/utils";

interface InventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: InventoryItem) => void;
  editing?: InventoryItem | null;
}

const categories = ["Vegetables", "Dairy", "Meat", "Beverages", "Dry Goods", "Condiments"];
const units = ["kg", "g", "L", "ml", "pieces", "dozen", "pack"];

export function InventoryModal({ isOpen, onClose, onSave, editing }: InventoryModalProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [unit, setUnit] = useState(units[0]);
  const [inStock, setInStock] = useState(0);
  const [reorderLevel, setReorderLevel] = useState(5);
  const [maxStock, setMaxStock] = useState(50);
  const [pricePerUnit, setPricePerUnit] = useState(0);
  const [supplier, setSupplier] = useState("");

  useEffect(() => {
    if (editing) {
      setName(editing.name);
      setCategory(editing.category);
      setUnit(editing.unit);
      setInStock(editing.inStock);
      setReorderLevel(editing.reorderLevel);
      setMaxStock(editing.maxStock);
      setPricePerUnit(editing.pricePerUnit);
      setSupplier(editing.supplier ?? "");
    } else {
      setName("");
      setCategory(categories[0]);
      setUnit(units[0]);
      setInStock(0);
      setReorderLevel(5);
      setMaxStock(50);
      setPricePerUnit(0);
      setSupplier("");
    }
  }, [editing, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item = updateInventoryItem({
      id: editing?.id ?? generateId("inv"),
      name,
      category,
      unit,
      inStock,
      reorderLevel,
      maxStock,
      pricePerUnit,
      supplier: supplier || undefined,
      status: "in-stock",
      lastUpdated: new Date().toISOString(),
    });
    onSave(item);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editing ? "Edit Item" : "Add Item"} size="md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Item Name" required>
          <input className={inputClassName} value={name} onChange={(e) => setName(e.target.value)} required />
        </FormField>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Category">
            <select className={selectClassName} value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </FormField>
          <FormField label="Unit">
            <select className={selectClassName} value={unit} onChange={(e) => setUnit(e.target.value)}>
              {units.map((u) => <option key={u}>{u}</option>)}
            </select>
          </FormField>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <FormField label="In Stock">
            <input type="number" className={inputClassName} value={inStock} onChange={(e) => setInStock(Number(e.target.value))} />
          </FormField>
          <FormField label="Reorder Level">
            <input type="number" className={inputClassName} value={reorderLevel} onChange={(e) => setReorderLevel(Number(e.target.value))} />
          </FormField>
          <FormField label="Max Stock">
            <input type="number" className={inputClassName} value={maxStock} onChange={(e) => setMaxStock(Number(e.target.value))} />
          </FormField>
        </div>
        <FormField label="Price per unit">
          <input type="number" className={inputClassName} value={pricePerUnit} onChange={(e) => setPricePerUnit(Number(e.target.value))} />
        </FormField>
        <FormField label="Supplier">
          <input className={inputClassName} value={supplier} onChange={(e) => setSupplier(e.target.value)} />
        </FormField>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
}

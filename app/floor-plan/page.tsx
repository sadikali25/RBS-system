"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { tables as initialTables } from "@/lib/mock-data";
import { FloorCanvas } from "@/components/floor-plan/FloorCanvas";
import { TableDetailPanel } from "@/components/floor-plan/TableDetailPanel";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { FormField, inputClassName } from "@/components/ui/FormField";
import type { Table } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useToast } from "@/providers/ToastProvider";

export default function FloorPlanPage() {
  const [tables, setTables] = useState(initialTables);
  const [floor, setFloor] = useState<"A" | "B" | "T">("A");
  const [selected, setSelected] = useState<Table | null>(null);
  const [addModal, setAddModal] = useState(false);
  const { showToast } = useToast();

  const floorTables = tables.filter((t) => t.floor === floor);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border-[0.5px] border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a]">
        <div className="flex gap-2">
          {(["A", "B", "T"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFloor(f)}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-medium",
                floor === f ? "bg-brand text-white" : "bg-black/5 dark:bg-white/10"
              )}
            >
              {f === "T" ? "Terrace" : `Floor ${f}`}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6b6b6b]">
          <span>● Free</span>
          <span className="text-brand">● Occupied</span>
          <span className="text-purple">● Reserved</span>
          <span className="text-success">● Bill Requested</span>
        </div>
        <Button variant="outline" onClick={() => setAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Table
        </Button>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="min-h-[400px] flex-1 rounded-card border-[0.5px] border-black/10 bg-white dark:border-white/10 dark:bg-[#1a1a1a]">
          <FloorCanvas
            tables={floorTables}
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
        </div>
        {selected && (
          <TableDetailPanel
            table={selected}
            onClose={() => setSelected(null)}
            onRequestBill={(id) => {
              setTables((prev) =>
                prev.map((t) =>
                  t.id === id ? { ...t, status: "bill-requested" as const } : t
                )
              );
              showToast("Bill requested", "info");
            }}
            onFreeTable={(id) => {
              setTables((prev) =>
                prev.map((t) =>
                  t.id === id
                    ? {
                        ...t,
                        status: "free" as const,
                        currentPax: undefined,
                        currentOrderId: undefined,
                      }
                    : t
                )
              );
              setSelected(null);
              showToast("Table freed", "success");
            }}
          />
        )}
      </div>

      <Modal isOpen={addModal} onClose={() => setAddModal(false)} title="Add Table" size="sm">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            showToast("Table added", "success");
            setAddModal(false);
          }}
          className="space-y-4"
        >
          <FormField label="Table number">
            <input className={inputClassName} type="number" required />
          </FormField>
          <FormField label="Capacity">
            <input className={inputClassName} type="number" min={2} required />
          </FormField>
          <Button type="submit" className="w-full">Add</Button>
        </form>
      </Modal>
    </div>
  );
}

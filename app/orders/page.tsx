"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { orders as initialOrders } from "@/lib/mock-data";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { inputClassName, selectClassName } from "@/components/ui/FormField";
import { OrdersTable } from "@/components/orders/OrdersTable";
import { OrderDetailPanel } from "@/components/orders/OrderDetailPanel";
import { NewOrderModal } from "@/components/orders/NewOrderModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { Order, OrderStatus } from "@/lib/types";
import { formatCurrency, cn } from "@/lib/utils";
import { useToast } from "@/providers/ToastProvider";
import {
  ClipboardList,
  Activity,
  IndianRupee,
  XCircle,
} from "lucide-react";

type TabKey = OrderStatus | "all";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [tab, setTab] = useState<TabKey>("all");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [floorFilter, setFloorFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [selected, setSelected] = useState<Order | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Order | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Order | null>(null);
  const { showToast } = useToast();

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: orders.length };
    (["new", "preparing", "ready", "served", "cancelled"] as OrderStatus[]).forEach(
      (s) => {
        c[s] = orders.filter((o) => o.status === s).length;
      }
    );
    return c;
  }, [orders]);

  const filtered = useMemo(() => {
    let list = [...orders];
    if (tab !== "all") list = list.filter((o) => o.status === tab);
    if (statusFilter !== "all") list = list.filter((o) => o.status === statusFilter);
    if (floorFilter !== "all") list = list.filter((o) => o.floor.includes(floorFilter));
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.tableName.toLowerCase().includes(q) ||
          o.items.some((i) => i.name.toLowerCase().includes(q))
      );
    }
    list.sort((a, b) => {
      const ta = new Date(a.createdAt).getTime();
      const tb = new Date(b.createdAt).getTime();
      return sort === "newest" ? tb - ta : ta - tb;
    });
    return list;
  }, [orders, tab, search, statusFilter, floorFilter, sort]);

  const todayRevenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((s, o) => s + o.total, 0);

  const tabs: { key: TabKey; label: string }[] = [
    { key: "all", label: `All (${counts.all})` },
    { key: "new", label: `New (${counts.new})` },
    { key: "preparing", label: `Preparing (${counts.preparing})` },
    { key: "ready", label: `Ready (${counts.ready})` },
    { key: "served", label: `Served (${counts.served})` },
    { key: "cancelled", label: `Cancelled (${counts.cancelled})` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus className="mr-2 h-4 w-4" />
          New Order
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total today" value={String(orders.length)} icon={ClipboardList} iconColor="#D85A30" iconBg="#FAECE7" />
        <StatCard label="Active orders" value={String((counts.new ?? 0) + (counts.preparing ?? 0) + (counts.ready ?? 0))} icon={Activity} iconColor="#534AB7" iconBg="#EEEDFE" />
        <StatCard label="Today's revenue" value={formatCurrency(todayRevenue)} icon={IndianRupee} iconColor="#3B6D11" iconBg="#EAF3DE" />
        <StatCard label="Cancelled" value={String(counts.cancelled)} icon={XCircle} iconColor="#A32D2D" iconBg="#FCEBEB" />
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <input className={inputClassName} placeholder="Search order ID, table, item..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className={selectClassName} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All statuses</option>
            {(["new", "preparing", "ready", "served", "cancelled"] as OrderStatus[]).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select className={selectClassName} value={floorFilter} onChange={(e) => setFloorFilter(e.target.value)}>
            <option value="all">All floors</option>
            <option value="A">Floor A</option>
            <option value="B">Floor B</option>
            <option value="Terrace">Terrace</option>
          </select>
          <select className={selectClassName} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </Card>

      <div className="flex flex-wrap gap-2 border-b border-black/10 dark:border-white/10">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "border-b-2 px-4 py-2 text-sm font-medium",
              tab === t.key ? "border-brand text-brand" : "border-transparent text-[#6b6b6b]"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <OrdersTable
        orders={filtered}
        selectedId={selected?.id ?? null}
        onSelect={setSelected}
        onEdit={(o) => {
          setEditing(o);
          setModalOpen(true);
        }}
        onDelete={setDeleteTarget}
      />

      <OrderDetailPanel order={selected} onClose={() => setSelected(null)} />

      <NewOrderModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        editingOrder={editing}
        onSave={(order) => {
          setOrders((prev) => {
            const exists = prev.find((o) => o.id === order.id);
            if (exists) {
              return prev.map((o) => (o.id === order.id ? order : o));
            }
            return [order, ...prev];
          });
          showToast(editing ? "Order updated" : "Order placed successfully", "success");
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            setOrders((prev) =>
              prev.map((o) =>
                o.id === deleteTarget.id
                  ? { ...o, status: "cancelled" as const }
                  : o
              )
            );
            showToast("Order cancelled", "error");
          }
        }}
        title="Cancel order"
        message="Are you sure you want to cancel this order?"
        confirmLabel="Cancel Order"
        danger
      />
    </div>
  );
}

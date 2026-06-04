import type { InventoryItem, InventoryStatus } from "./types";

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function getInventoryStatus(
  inStock: number,
  reorderLevel: number
): InventoryStatus {
  if (inStock === 0) return "out-of-stock";
  if (inStock <= reorderLevel) return "low-stock";
  return "in-stock";
}

export function calcOrderTotals(subtotal: number) {
  const gst = Math.round(subtotal * 0.05);
  const serviceCharge = Math.round(subtotal * 0.02);
  const total = subtotal + gst + serviceCharge;
  return { subtotal, gst, serviceCharge, total };
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function updateInventoryItem(item: InventoryItem): InventoryItem {
  return {
    ...item,
    status: getInventoryStatus(item.inStock, item.reorderLevel),
    lastUpdated: new Date().toISOString(),
  };
}

export const TIME_SLOTS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];

export const PAGE_TITLES: Record<string, { title: string; subtitle: string }> =
  {
    "/dashboard": {
      title: "Dashboard",
      subtitle: "Overview of today's service",
    },
    "/kitchen": {
      title: "Kitchen",
      subtitle: "Live order queue",
    },
    "/floor-plan": {
      title: "Floor Plan",
      subtitle: "Table layout and status",
    },
    "/orders": {
      title: "Orders",
      subtitle: "Manage all orders",
    },
    "/waiter": {
      title: "Waiter POS",
      subtitle: "Take orders at the table",
    },
    "/reservations": {
      title: "Reservations",
      subtitle: "Guest bookings",
    },
    "/inventory": {
      title: "Inventory",
      subtitle: "Stock management",
    },
    "/reports": {
      title: "Reports",
      subtitle: "Analytics and insights",
    },
    "/staff": {
      title: "Staff",
      subtitle: "Team management",
    },
    "/settings": {
      title: "Settings",
      subtitle: "Restaurant configuration",
    },
  };

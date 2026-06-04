export type TableStatus = "free" | "occupied" | "reserved" | "bill-requested";
export type OrderStatus =
  | "new"
  | "preparing"
  | "ready"
  | "served"
  | "cancelled";
export type StaffStatus = "on-duty" | "break" | "off";
export type ReservationStatus =
  | "confirmed"
  | "pending"
  | "cancelled"
  | "seated";
export type InventoryStatus = "in-stock" | "low-stock" | "out-of-stock";
export type DietaryType = "veg" | "non-veg";

export interface Table {
  id: string;
  number: number;
  floor: "A" | "B" | "T";
  capacity: number;
  status: TableStatus;
  currentPax?: number;
  currentOrderId?: string;
  reservedFor?: string;
  reservedAt?: string;
}

export interface OrderItem {
  menuItemId: number;
  name: string;
  quantity: number;
  price: number;
  dietary: DietaryType;
  note?: string;
}

export interface Order {
  id: string;
  tableId: string;
  tableName: string;
  floor: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  subtotal: number;
  gst: number;
  serviceCharge: number;
  waiter: string;
  pax: number;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  dietary: DietaryType;
  available: boolean;
  popular?: boolean;
}

export interface Staff {
  id: string;
  name: string;
  initials: string;
  role: string;
  shift: string;
  status: StaffStatus;
  avatarColor: string;
  phone: string;
  email: string;
  joiningDate: string;
  weekSchedule: Record<string, string>;
}

export interface Reservation {
  id: string;
  guestName: string;
  phone: string;
  email?: string;
  partySize: number;
  date: string;
  time: string;
  tableId?: string;
  status: ReservationStatus;
  note?: string;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  inStock: number;
  reorderLevel: number;
  maxStock: number;
  pricePerUnit: number;
  status: InventoryStatus;
  lastUpdated: string;
  supplier?: string;
}

export interface RevenueData {
  date: string;
  amount: number;
  covers: number;
  orders: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

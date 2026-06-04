"use client";

import { useState } from "react";
import { menuItems as initialMenu } from "@/lib/mock-data";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, inputClassName, selectClassName, textareaClassName } from "@/components/ui/FormField";
import { tables } from "@/lib/mock-data";
import { useToast } from "@/providers/ToastProvider";
import { cn } from "@/lib/utils";

const settingsNav = [
  "Restaurant Profile",
  "Tables & Floors",
  "Menu Management",
  "Tax & Billing",
  "Payment Methods",
  "Notifications",
  "User Roles",
];

export default function SettingsPage() {
  const [section, setSection] = useState(settingsNav[0]);
  const [menu, setMenu] = useState(initialMenu);
  const [gst, setGst] = useState(5);
  const [serviceCharge, setServiceCharge] = useState(2);
  const [payments, setPayments] = useState({
    cash: true,
    upi: true,
    credit: true,
    debit: false,
    online: true,
  });
  const [upiId, setUpiId] = useState("mezzanine@upi");
  const [notifications, setNotifications] = useState({
    kitchen: true,
    lowStock: true,
    reservation: true,
    dailyReport: false,
  });
  const { showToast } = useToast();

  const categories = Array.from(new Set(menu.map((m) => m.category)));

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <nav className="w-full shrink-0 space-y-1 lg:w-[200px]">
        {settingsNav.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setSection(item)}
            className={cn(
              "block w-full rounded-md px-3 py-2 text-left text-sm font-medium",
              section === item
                ? "bg-brand-light text-brand-dark dark:bg-brand-light/20"
                : "text-[#6b6b6b] hover:bg-black/5 dark:hover:bg-white/5"
            )}
          >
            {item}
          </button>
        ))}
      </nav>

      <div className="min-w-0 flex-1">
        {section === "Restaurant Profile" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">Restaurant Profile</h3>
            <div className="mb-6 flex h-32 cursor-pointer items-center justify-center rounded-lg border border-dashed border-black/20 dark:border-white/20">
              <p className="text-sm text-[#6b6b6b]">Click to upload logo</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Restaurant Name">
                <input className={inputClassName} defaultValue="Mezzanine" />
              </FormField>
              <FormField label="Phone">
                <input className={inputClassName} defaultValue="+91 22 1234 5678" />
              </FormField>
              <FormField label="Address" className="sm:col-span-2">
                <input className={inputClassName} defaultValue="12 Marine Drive, Mumbai" />
              </FormField>
              <FormField label="City">
                <input className={inputClassName} defaultValue="Mumbai" />
              </FormField>
              <FormField label="Email">
                <input className={inputClassName} defaultValue="hello@mezzanine.in" />
              </FormField>
              <FormField label="Opening Time">
                <input type="time" className={inputClassName} defaultValue="12:00" />
              </FormField>
              <FormField label="Closing Time">
                <input type="time" className={inputClassName} defaultValue="23:00" />
              </FormField>
              <FormField label="Currency">
                <select className={selectClassName} defaultValue="INR">
                  <option value="INR">₹ (INR)</option>
                  <option value="USD">$ (USD)</option>
                </select>
              </FormField>
            </div>
            <Button className="mt-6" onClick={() => showToast("Profile saved", "success")}>
              Save
            </Button>
          </Card>
        )}

        {section === "Tables & Floors" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">Tables & Floors</h3>
            <div className="mb-4 space-y-2">
              <p className="text-sm">Floor A — 8 tables</p>
              <p className="text-sm">Floor B — 6 tables</p>
              <p className="text-sm">Terrace — 4 tables</p>
            </div>
            <Button variant="outline" className="mb-4">Add floor</Button>
            <div className="space-y-2">
              {tables.slice(0, 8).map((t) => (
                <div key={t.id} className="flex gap-2 text-sm">
                  <input className={cn(inputClassName, "w-20")} defaultValue={String(t.number)} />
                  <input className={cn(inputClassName, "w-20")} defaultValue={String(t.capacity)} />
                  <span className="py-2">Floor {t.floor}</span>
                  <Button variant="ghost" size="sm">Delete</Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {section === "Menu Management" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">Menu Management</h3>
            <div className="mb-4 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span key={cat} className="rounded-full bg-black/5 px-3 py-1 text-xs dark:bg-white/10">
                  {cat}
                </span>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-left text-xs dark:border-white/10">
                    <th className="py-2">Name</th>
                    <th className="py-2">Category</th>
                    <th className="py-2">Price</th>
                    <th className="py-2">Dietary</th>
                    <th className="py-2">Available</th>
                  </tr>
                </thead>
                <tbody>
                  {menu.slice(0, 15).map((item) => (
                    <tr key={item.id} className="border-b border-black/10 dark:border-white/10">
                      <td className="py-2">{item.name}</td>
                      <td className="py-2">{item.category}</td>
                      <td className="py-2">₹{item.price}</td>
                      <td className="py-2">{item.dietary}</td>
                      <td className="py-2">
                        <input
                          type="checkbox"
                          checked={item.available}
                          onChange={() => {
                            setMenu((prev) =>
                              prev.map((m) =>
                                m.id === item.id ? { ...m, available: !m.available } : m
                              )
                            );
                          }}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Button className="mt-4">Add Item</Button>
          </Card>
        )}

        {section === "Tax & Billing" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">Tax & Billing</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="GST %">
                <input type="number" className={inputClassName} value={gst} onChange={(e) => setGst(Number(e.target.value))} />
              </FormField>
              <FormField label="Service charge %">
                <input type="number" className={inputClassName} value={serviceCharge} onChange={(e) => setServiceCharge(Number(e.target.value))} />
              </FormField>
            </div>
            <FormField label="Bill header" className="mt-4">
              <textarea className={textareaClassName} defaultValue="Mezzanine Restaurant" />
            </FormField>
            <FormField label="Bill footer" className="mt-4">
              <textarea className={textareaClassName} defaultValue="Thank you for dining with us!" />
            </FormField>
            <label className="mt-4 flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked />
              Show GST separately
            </label>
            <Button className="mt-6" onClick={() => showToast("Billing settings saved", "success")}>
              Save
            </Button>
          </Card>
        )}

        {section === "Payment Methods" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">Payment Methods</h3>
            {(["cash", "upi", "credit", "debit", "online"] as const).map((key) => (
              <label key={key} className="mb-3 flex items-center gap-2 text-sm capitalize">
                <input
                  type="checkbox"
                  checked={payments[key]}
                  onChange={() =>
                    setPayments((p) => ({ ...p, [key]: !p[key] }))
                  }
                />
                {key === "upi" ? "UPI" : key.replace(/([A-Z])/g, " $1")}
              </label>
            ))}
            {payments.upi && (
              <FormField label="UPI ID" className="mt-4">
                <input className={inputClassName} value={upiId} onChange={(e) => setUpiId(e.target.value)} />
              </FormField>
            )}
          </Card>
        )}

        {section === "Notifications" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">Notifications</h3>
            <label className="mb-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={notifications.kitchen}
                onChange={() => setNotifications((n) => ({ ...n, kitchen: !n.kitchen }))}
              />
              New order → Kitchen display
            </label>
            <label className="mb-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={notifications.lowStock}
                onChange={() => setNotifications((n) => ({ ...n, lowStock: !n.lowStock }))}
              />
              Low stock alert → Email
            </label>
            <label className="mb-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={notifications.reservation}
                onChange={() => setNotifications((n) => ({ ...n, reservation: !n.reservation }))}
              />
              New reservation → SMS
            </label>
            <label className="mb-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={notifications.dailyReport}
                onChange={() => setNotifications((n) => ({ ...n, dailyReport: !n.dailyReport }))}
              />
              Daily report → Email
            </label>
            <FormField label="Email for reports" className="mt-4">
              <input className={inputClassName} defaultValue="reports@mezzanine.in" />
            </FormField>
          </Card>
        )}

        {section === "User Roles" && (
          <Card>
            <h3 className="mb-4 font-display text-lg font-semibold">User Roles</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10">
                  <th className="py-2 text-left">Role</th>
                  <th className="py-2 text-left">Permissions</th>
                </tr>
              </thead>
              <tbody>
                {["Manager", "Waiter", "Chef", "Cashier"].map((role) => (
                  <tr key={role} className="border-b border-black/10 dark:border-white/10">
                    <td className="py-3 font-medium">{role}</td>
                    <td className="py-3">
                      <div className="flex flex-wrap gap-3">
                        {["Dashboard", "Orders", "Kitchen", "Inventory"].map((mod) => (
                          <label key={mod} className="flex items-center gap-1 text-xs">
                            <input type="checkbox" defaultChecked={role === "Manager"} />
                            {mod}
                          </label>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </div>
  );
}

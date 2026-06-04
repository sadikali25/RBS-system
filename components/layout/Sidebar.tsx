"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ChefHat,
  Grid3x3,
  ClipboardList,
  Utensils,
  CalendarDays,
  Package,
  BarChart3,
  Users,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";

const navSections = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/kitchen", label: "Kitchen", icon: ChefHat },
      { href: "/floor-plan", label: "Floor Plan", icon: Grid3x3 },
    ],
  },
  {
    label: "Operations",
    items: [
      { href: "/orders", label: "Orders", icon: ClipboardList },
      { href: "/waiter", label: "Waiter POS", icon: Utensils },
      { href: "/reservations", label: "Reservations", icon: CalendarDays },
      { href: "/inventory", label: "Inventory", icon: Package },
    ],
  },
  {
    label: "Business",
    items: [
      { href: "/reports", label: "Reports", icon: BarChart3 },
      { href: "/staff", label: "Staff", icon: Users },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const content = (
    <aside className="flex h-full w-[220px] flex-col border-r border-black/10 bg-white dark:border-white/10 dark:bg-[#141414] lg:w-[220px]">
      <div className="flex items-center justify-between border-b border-black/10 px-5 py-5 dark:border-white/10">
        <Link href="/dashboard" className="flex items-center gap-2" onClick={onMobileClose}>
          <span className="font-display text-xl font-semibold text-[#1a1a1a] dark:text-gray-100">
            Mezzanine
          </span>
          <span className="h-2 w-2 rounded-full bg-brand" />
        </Link>
        {onMobileClose && (
          <button
            type="button"
            onClick={onMobileClose}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navSections.map((section) => (
          <div key={section.label} className="mb-6">
            <p className="mb-2 px-3 text-[10px] font-medium uppercase tracking-wider text-[#6b6b6b] dark:text-gray-500">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onMobileClose}
                      title={item.label}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "border-r-2 border-brand bg-[#FAECE7] text-[#993C1D] dark:bg-brand-light/20 dark:text-brand"
                          : "text-[#6b6b6b] hover:bg-black/5 dark:text-gray-400 dark:hover:bg-white/5"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="lg:inline md:max-lg:hidden">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-black/10 p-4 dark:border-white/10">
        <div className="flex items-center gap-3">
          <Avatar initials="AM" color="#D85A30" size="sm" />
          <div className="min-w-0 md:max-lg:hidden lg:block">
            <p className="truncate text-sm font-medium text-[#1a1a1a] dark:text-gray-100">
              Alex M.
            </p>
            <p className="text-xs text-[#6b6b6b] dark:text-gray-400">Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <>
      <div className="fixed left-0 top-0 z-40 hidden h-screen md:block md:w-12 lg:w-[220px]">
        <div className="hidden h-full md:max-lg:block md:max-lg:w-12">
          <aside className="flex h-full w-12 flex-col border-r border-black/10 bg-white dark:border-white/10 dark:bg-[#141414]">
            <div className="flex justify-center py-4">
              <span className="h-2 w-2 rounded-full bg-brand" />
            </div>
            <nav className="flex flex-1 flex-col items-center gap-1 px-1">
              {navSections.flatMap((s) => s.items).map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={item.label}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-md transition-colors",
                      active
                        ? "bg-[#FAECE7] text-[#993C1D] dark:bg-brand-light/20"
                        : "text-[#6b6b6b] hover:bg-black/5 dark:hover:bg-white/5"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
        <div className="hidden h-full lg:block">{content}</div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-50 bg-black/40 lg:hidden"
            onClick={onMobileClose}
          />
          <div className="fixed left-0 top-0 z-50 h-full lg:hidden">{content}</div>
        </>
      )}
    </>
  );
}

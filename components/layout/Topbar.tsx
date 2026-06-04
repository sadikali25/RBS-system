"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, Menu, RefreshCw } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PAGE_TITLES } from "@/lib/utils";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onMenuClick?: () => void;
  breadcrumbExtra?: string;
}

export function Topbar({ onMenuClick, breadcrumbExtra }: TopbarProps) {
  const pathname = usePathname();
  const pageInfo = PAGE_TITLES[pathname] ?? { title: "Mezzanine", subtitle: "" };
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const breadcrumbItems = [
    { label: "Home", href: "/dashboard" },
    { label: pageInfo.title },
    ...(breadcrumbExtra ? [{ label: breadcrumbExtra }] : []),
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-[#F7F6F3]/95 backdrop-blur dark:border-white/10 dark:bg-[#0f0f0f]/95">
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-black/10 lg:hidden dark:border-white/10"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-xl font-semibold text-[#1a1a1a] dark:text-gray-100 md:text-2xl">
              {pageInfo.title}
            </h1>
            <p className="mt-0.5 text-xs text-[#6b6b6b] dark:text-gray-400 md:text-sm">
              {today} · {pageInfo.subtitle}
            </p>
            <Breadcrumbs items={breadcrumbItems} className="mt-2 hidden sm:flex" />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative flex h-9 w-9 items-center justify-center rounded-md border border-black/10 transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/5"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
                  {unread}
                </span>
              )}
            </button>
            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setNotifOpen(false)}
                />
                <div className="absolute right-0 top-full z-50 mt-2 w-80 rounded-card border-[0.5px] border-black/10 bg-white p-2 shadow-sm dark:border-white/10 dark:bg-[#1a1a1a]">
                  <p className="px-3 py-2 text-sm font-semibold">Notifications</p>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm",
                        !n.read && "bg-brand-light/50 dark:bg-brand-light/10"
                      )}
                    >
                      <p className="font-medium text-[#1a1a1a] dark:text-gray-100">
                        {n.title}
                      </p>
                      <p className="text-xs text-[#6b6b6b] dark:text-gray-400">
                        {n.message}
                      </p>
                      <p className="mt-1 text-[10px] text-[#6b6b6b]">{n.time}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-black/10 transition-colors hover:bg-black/5 sm:flex dark:border-white/10 dark:hover:bg-white/5"
            aria-label="Refresh"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
          <span className="hidden items-center gap-1.5 rounded-full bg-success-bg px-3 py-1 text-xs font-medium text-success sm:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            Live service
          </span>
        </div>
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

interface AppShellProps {
  children: React.ReactNode;
  breadcrumbExtra?: string;
}

export function AppShell({ children, breadcrumbExtra }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F6F3] transition-colors duration-200 dark:bg-[#0f0f0f]">
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="md:ml-12 lg:ml-[220px]">
        <Topbar
          onMenuClick={() => setMobileOpen(true)}
          breadcrumbExtra={breadcrumbExtra}
        />
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

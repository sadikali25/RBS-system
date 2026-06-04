"use client";

import {
  IndianRupee,
  Users,
  Receipt,
  Clock,
} from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { TableGrid } from "@/components/dashboard/TableGrid";
import { OccupancyPanel } from "@/components/dashboard/OccupancyPanel";
import { StaffOnShift } from "@/components/dashboard/StaffOnShift";
import { OrderList } from "@/components/dashboard/OrderList";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TopDishes } from "@/components/dashboard/TopDishes";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Revenue"
          value="₹84,350"
          change="+12% vs yesterday"
          changeType="positive"
          icon={IndianRupee}
          iconColor="#D85A30"
          iconBg="#FAECE7"
        />
        <StatCard
          label="Covers"
          value="218"
          change="+8%"
          changeType="positive"
          icon={Users}
          iconColor="#3B6D11"
          iconBg="#EAF3DE"
        />
        <StatCard
          label="Avg Bill"
          value="₹1,240"
          change="−₹60"
          changeType="negative"
          icon={Receipt}
          iconColor="#185FA5"
          iconBg="#E6F1FB"
        />
        <StatCard
          label="Wait Time"
          value="18 min"
          change="3 min faster"
          changeType="positive"
          icon={Clock}
          iconColor="#534AB7"
          iconBg="#EEEDFE"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <TableGrid />
        <div className="space-y-6">
          <OccupancyPanel />
          <StaffOnShift />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <OrderList />
        <div className="space-y-6">
          <RevenueChart />
          <TopDishes />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { revenueData, dayOfWeekRevenue, staffPerformance, categoryRevenue } from "@/lib/mock-data";
import { StatCard } from "@/components/ui/StatCard";
import { Card } from "@/components/ui/Card";
import { RevenueLineChart } from "@/components/reports/RevenueLineChart";
import { CategoryPieChart } from "@/components/reports/CategoryPieChart";
import { TopDishesTable } from "@/components/reports/TopDishesTable";
import { formatCurrency, cn } from "@/lib/utils";
import { IndianRupee, ShoppingBag, TrendingUp, Utensils } from "lucide-react";

type Range = "today" | "week" | "month" | "custom";

export default function ReportsPage() {
  const [range, setRange] = useState<Range>("month");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const filteredData = useMemo(() => {
    if (range === "today") return revenueData.slice(-1);
    if (range === "week") return revenueData.slice(-7);
    if (range === "month") return revenueData;
    if (range === "custom" && from && to) {
      return revenueData.filter((d) => d.date >= from && d.date <= to);
    }
    return revenueData;
  }, [range, from, to]);

  const totalRevenue = filteredData.reduce((s, d) => s + d.amount, 0);
  const totalOrders = filteredData.reduce((s, d) => s + d.orders, 0);
  const avgOrder = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const topCategory = categoryRevenue[0]?.name ?? "Main Course";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 rounded-card border-[0.5px] border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a]">
        {(["today", "week", "month", "custom"] as Range[]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium capitalize",
              range === r ? "bg-brand text-white" : "bg-black/5 dark:bg-white/10"
            )}
          >
            {r === "today" ? "Today" : r === "week" ? "This Week" : r === "month" ? "This Month" : "Custom"}
          </button>
        ))}
        {range === "custom" && (
          <>
            <input type="date" className="rounded-md border border-black/10 px-2 py-1 text-sm dark:border-white/10" value={from} onChange={(e) => setFrom(e.target.value)} />
            <input type="date" className="rounded-md border border-black/10 px-2 py-1 text-sm dark:border-white/10" value={to} onChange={(e) => setTo(e.target.value)} />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Revenue" value={formatCurrency(totalRevenue)} icon={IndianRupee} iconColor="#D85A30" iconBg="#FAECE7" />
        <StatCard label="Total Orders" value={String(totalOrders)} icon={ShoppingBag} iconColor="#185FA5" iconBg="#E6F1FB" />
        <StatCard label="Avg Order Value" value={formatCurrency(avgOrder)} icon={TrendingUp} iconColor="#3B6D11" iconBg="#EAF3DE" />
        <StatCard label="Top Category" value={topCategory} icon={Utensils} iconColor="#534AB7" iconBg="#EEEDFE" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <RevenueLineChart data={filteredData} />
        <CategoryPieChart />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TopDishesTable />
        <Card>
          <h3 className="mb-4 font-display text-lg font-semibold">Revenue by day</h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayOfWeekRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => `₹${(v as number) / 1000}k`} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
                <Bar dataKey="revenue" fill="#D85A30" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="overflow-x-auto">
        <h3 className="mb-4 font-display text-lg font-semibold">Staff performance</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-black/10 text-left text-xs dark:border-white/10">
              <th className="py-2">Name</th>
              <th className="py-2">Role</th>
              <th className="py-2">Orders</th>
              <th className="py-2">Tables</th>
              <th className="py-2">Hours</th>
            </tr>
          </thead>
          <tbody>
            {staffPerformance.map((s) => (
              <tr key={s.name} className="border-b border-black/10 dark:border-white/10">
                <td className="py-2 font-medium">{s.name}</td>
                <td className="py-2">{s.role}</td>
                <td className="py-2">{s.orders}</td>
                <td className="py-2">{s.tables}</td>
                <td className="py-2">{s.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

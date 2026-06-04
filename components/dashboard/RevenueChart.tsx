"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "@/components/ui/Card";

const data = [
  { day: "Mon", revenue: 52000 },
  { day: "Tue", revenue: 48000 },
  { day: "Wed", revenue: 55000 },
  { day: "Thu", revenue: 61000 },
  { day: "Fri", revenue: 78000 },
  { day: "Sat", revenue: 105000 },
  { day: "Sun", revenue: 112000 },
];

export function RevenueChart() {
  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Weekly revenue</h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} />
            <Tooltip formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}`, "Revenue"]} />
            <Bar dataKey="revenue" fill="#D85A30" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card } from "@/components/ui/Card";
import { categoryRevenue } from "@/lib/mock-data";

const COLORS = ["#D85A30", "#534AB7", "#3B6D11", "#185FA5", "#854F0B", "#993C1D", "#A32D2D"];

export function CategoryPieChart() {
  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">By category</h3>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryRevenue}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={50}
              outerRadius={80}
            >
              {categoryRevenue.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v: number) => `₹${v.toLocaleString("en-IN")}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

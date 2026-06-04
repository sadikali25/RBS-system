import { Card } from "@/components/ui/Card";
import { topDishes } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export function TopDishesTable() {
  const sorted = [...topDishes].sort((a, b) => b.orders - a.orders);
  const top10 = [
    ...sorted,
    ...Array.from({ length: Math.max(0, 10 - sorted.length) }, (_, i) => ({
      name: `Dish ${i + 6}`,
      orders: 20 - i * 2,
      revenue: (20 - i * 2) * 200,
    })),
  ].slice(0, 10);

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Top selling dishes</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-black/10 text-left text-xs dark:border-white/10">
            <th className="py-2">Rank</th>
            <th className="py-2">Dish</th>
            <th className="py-2">Qty</th>
            <th className="py-2">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {top10.map((dish, i) => (
            <tr
              key={dish.name}
              className={`border-b border-black/10 dark:border-white/10 ${i === 0 ? "text-brand font-medium" : ""}`}
            >
              <td className="py-2">{i + 1}</td>
              <td className="py-2">{dish.name}</td>
              <td className="py-2">{dish.orders}</td>
              <td className="py-2">{formatCurrency(dish.revenue)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

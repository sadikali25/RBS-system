import { Card } from "@/components/ui/Card";
import { topDishes } from "@/lib/mock-data";

export function TopDishes() {
  const maxOrders = topDishes[0]?.orders ?? 1;

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Top dishes</h3>
      <ul className="space-y-4">
        {topDishes.map((dish, i) => (
          <li key={dish.name}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-medium">
                <span className="mr-2 text-[#6b6b6b]">{i + 1}.</span>
                {dish.name}
              </span>
              <span className="text-[#6b6b6b] dark:text-gray-400">{dish.orders}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${(dish.orders / maxOrders) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

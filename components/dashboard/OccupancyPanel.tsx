import { Card } from "@/components/ui/Card";
import { tables } from "@/lib/mock-data";

export function OccupancyPanel() {
  const occupied = tables.filter((t) => t.status === "occupied").length;
  const total = tables.length;
  const pct = Math.round((occupied / total) * 100);

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Occupancy</h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-2xl font-semibold">{occupied}/{total}</p>
          <p className="text-xs text-[#6b6b6b] dark:text-gray-400">Tables occupied</p>
        </div>
        <div>
          <p className="text-2xl font-semibold">{pct}%</p>
          <p className="text-xs text-[#6b6b6b] dark:text-gray-400">Utilization</p>
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
        <div
          className="h-full rounded-full bg-brand transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Card>
  );
}

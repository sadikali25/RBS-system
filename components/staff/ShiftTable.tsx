import type { Staff } from "@/lib/types";
import { Card } from "@/components/ui/Card";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface ShiftTableProps {
  staffList: Staff[];
}

export function ShiftTable({ staffList }: ShiftTableProps) {
  return (
    <Card className="overflow-x-auto">
      <h3 className="mb-4 font-display text-lg font-semibold">Weekly shift schedule</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-black/10 text-left text-xs dark:border-white/10">
            <th className="px-3 py-2">Staff</th>
            {days.map((d) => (
              <th key={d} className="px-3 py-2">{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {staffList.map((member) => (
            <tr key={member.id} className="border-b border-black/10 dark:border-white/10">
              <td className="px-3 py-2 font-medium">{member.name}</td>
              {days.map((day) => {
                const shift = member.weekSchedule[day] ?? "Off";
                const isOff = shift === "Off";
                return (
                  <td
                    key={day}
                    className={`px-3 py-2 text-xs ${isOff ? "text-[#6b6b6b]" : ""}`}
                  >
                    {shift}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { staff } from "@/lib/mock-data";
import type { StaffStatus } from "@/lib/types";

const statusBadge: Record<StaffStatus, "success" | "warning" | "gray"> = {
  "on-duty": "success",
  break: "warning",
  off: "gray",
};

export function StaffOnShift() {
  const onShift = staff.filter((s) => s.status !== "off").slice(0, 3);

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold">Staff on shift</h3>
      <ul className="space-y-3">
        {onShift.map((member) => (
          <li key={member.id} className="flex items-center gap-3">
            <Avatar initials={member.initials} color={member.avatarColor} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{member.name}</p>
              <p className="text-xs text-[#6b6b6b] dark:text-gray-400">{member.role}</p>
            </div>
            <Badge variant={statusBadge[member.status]}>
              {member.status === "on-duty" ? "On duty" : member.status}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  );
}

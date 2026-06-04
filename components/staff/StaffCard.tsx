"use client";

import { Pencil, Trash2 } from "lucide-react";
import type { Staff } from "@/lib/types";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface StaffCardProps {
  member: Staff;
  onEdit: (s: Staff) => void;
  onDelete: (s: Staff) => void;
}

const statusVariant: Record<Staff["status"], "success" | "warning" | "gray"> = {
  "on-duty": "success",
  break: "warning",
  off: "gray",
};

export function StaffCard({ member, onEdit, onDelete }: StaffCardProps) {
  return (
    <Card>
      <div className="flex items-start gap-3">
        <Avatar initials={member.initials} color={member.avatarColor} />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{member.name}</p>
          <p className="text-sm text-[#6b6b6b]">{member.role}</p>
          <p className="mt-1 text-xs">{member.shift}</p>
          <p className="mt-2 text-xs text-[#6b6b6b]">{member.phone}</p>
          <p className="text-xs text-[#6b6b6b]">{member.email}</p>
          <Badge variant={statusVariant[member.status]} className="mt-2">
            {member.status}
          </Badge>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => onEdit(member)}>
          <Pencil className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(member)}>
          <Trash2 className="h-4 w-4 text-danger" />
        </Button>
      </div>
    </Card>
  );
}

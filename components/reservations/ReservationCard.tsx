"use client";

import { Pencil, X, UserCheck } from "lucide-react";
import type { Reservation } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { tables } from "@/lib/mock-data";

interface ReservationCardProps {
  reservation: Reservation;
  onEdit: (r: Reservation) => void;
  onCancel: (r: Reservation) => void;
  onSeat: (r: Reservation) => void;
}

const statusVariant: Record<
  Reservation["status"],
  "success" | "warning" | "danger" | "info"
> = {
  confirmed: "success",
  pending: "warning",
  cancelled: "danger",
  seated: "info",
};

export function ReservationCard({
  reservation,
  onEdit,
  onCancel,
  onSeat,
}: ReservationCardProps) {
  const table = reservation.tableId
    ? tables.find((t) => t.id === reservation.tableId)
    : null;

  return (
    <div className="rounded-card border-[0.5px] border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a]">
      <div className="mb-2 flex items-start justify-between">
        <div>
          <p className="font-semibold">{reservation.guestName}</p>
          <Badge variant="gray" className="mt-1">
            {reservation.partySize} guests
          </Badge>
        </div>
        <Badge variant={statusVariant[reservation.status]}>
          {reservation.status}
        </Badge>
      </div>
      <p className="text-sm text-[#6b6b6b]">
        {reservation.time}
        {table ? ` · T${table.number}` : " · No table"}
      </p>
      <p className="mt-1 text-sm">{reservation.phone}</p>
      <div className="mt-3 flex gap-2">
        <Button variant="ghost" size="sm" onClick={() => onEdit(reservation)}>
          <Pencil className="h-4 w-4" />
        </Button>
        {reservation.status === "confirmed" && (
          <Button variant="outline" size="sm" onClick={() => onSeat(reservation)}>
            <UserCheck className="mr-1 h-4 w-4" />
            Seat Now
          </Button>
        )}
        {reservation.status !== "cancelled" && (
          <Button variant="ghost" size="sm" onClick={() => onCancel(reservation)}>
            <X className="h-4 w-4 text-danger" />
          </Button>
        )}
      </div>
    </div>
  );
}

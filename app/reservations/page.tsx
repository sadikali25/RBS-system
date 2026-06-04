"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { reservations as initialReservations } from "@/lib/mock-data";
import { ReservationCard } from "@/components/reservations/ReservationCard";
import { ReservationModal } from "@/components/reservations/ReservationModal";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Button } from "@/components/ui/Button";
import type { Reservation } from "@/lib/types";
import { useToast } from "@/providers/ToastProvider";
import { cn } from "@/lib/utils";

export default function ReservationsPage() {
  const [reservations, setReservations] = useState(initialReservations);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [viewMonth, setViewMonth] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Reservation | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Reservation | null>(null);
  const { showToast } = useToast();

  const filtered = useMemo(
    () => reservations.filter((r) => r.date === selectedDate),
    [reservations, selectedDate]
  );

  const datesWithBookings = useMemo(
    () => new Set(reservations.map((r) => r.date)),
    [reservations]
  );

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = viewMonth.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const days: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <div className="w-full shrink-0 rounded-card border-[0.5px] border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#1a1a1a] lg:w-[300px]">
        <div className="mb-4 flex items-center justify-between">
          <button type="button" onClick={() => setViewMonth(new Date(year, month - 1))}>
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="font-display font-semibold">{monthLabel}</span>
          <button type="button" onClick={() => setViewMonth(new Date(year, month + 1))}>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <span key={d} className="py-1 font-medium text-[#6b6b6b]">{d}</span>
          ))}
          {days.map((day, i) => {
            if (day === null) return <span key={`e-${i}`} />;
            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const hasBooking = datesWithBookings.has(dateStr);
            const isSelected = dateStr === selectedDate;
            return (
              <button
                key={dateStr}
                type="button"
                onClick={() => setSelectedDate(dateStr)}
                className={cn(
                  "relative rounded-md py-2 text-sm",
                  isSelected && "bg-brand text-white",
                  !isSelected && "hover:bg-black/5 dark:hover:bg-white/5"
                )}
              >
                {day}
                {hasBooking && (
                  <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold">
            {new Date(selectedDate).toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </h2>
          <Button
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            New Reservation
          </Button>
        </div>
        {filtered.length === 0 ? (
          <div className="rounded-card border border-dashed border-black/10 py-16 text-center dark:border-white/10">
            <p className="font-medium">No reservations</p>
            <p className="mt-1 text-sm text-[#6b6b6b]">No bookings for this date</p>
            <Button className="mt-4" onClick={() => setModalOpen(true)}>
              New Reservation
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((r) => (
              <ReservationCard
                key={r.id}
                reservation={r}
                onEdit={(res) => {
                  setEditing(res);
                  setModalOpen(true);
                }}
                onCancel={setCancelTarget}
                onSeat={(res) => {
                  setReservations((prev) =>
                    prev.map((x) =>
                      x.id === res.id ? { ...x, status: "seated" as const } : x
                    )
                  );
                  showToast("Guest seated", "success");
                }}
              />
            ))}
          </div>
        )}
      </div>

      <ReservationModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        editing={editing}
        defaultDate={selectedDate}
        onSave={(res) => {
          setReservations((prev) => {
            const exists = prev.find((r) => r.id === res.id);
            if (exists) return prev.map((r) => (r.id === res.id ? res : r));
            return [res, ...prev];
          });
          showToast(editing ? "Reservation updated" : "Reservation confirmed", "success");
        }}
      />

      <ConfirmDialog
        isOpen={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => {
          if (cancelTarget) {
            setReservations((prev) =>
              prev.map((r) =>
                r.id === cancelTarget.id ? { ...r, status: "cancelled" as const } : r
              )
            );
            showToast("Reservation cancelled", "error");
          }
        }}
        title="Cancel reservation"
        message={`Cancel reservation for ${cancelTarget?.guestName}?`}
        confirmLabel="Cancel"
        danger
      />
    </div>
  );
}

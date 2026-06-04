"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName, selectClassName, textareaClassName } from "@/components/ui/FormField";
import type { Reservation } from "@/lib/types";
import { tables } from "@/lib/mock-data";
import { TIME_SLOTS, generateId } from "@/lib/utils";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (reservation: Reservation) => void;
  editing?: Reservation | null;
  defaultDate?: string;
}

export function ReservationModal({
  isOpen,
  onClose,
  onSave,
  editing,
  defaultDate,
}: ReservationModalProps) {
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(defaultDate ?? "");
  const [time, setTime] = useState("19:00");
  const [partySize, setPartySize] = useState(2);
  const [tableId, setTableId] = useState("");
  const [status, setStatus] = useState<"confirmed" | "pending">("confirmed");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (editing) {
      setGuestName(editing.guestName);
      setPhone(editing.phone);
      setEmail(editing.email ?? "");
      setDate(editing.date);
      setTime(editing.time);
      setPartySize(editing.partySize);
      setTableId(editing.tableId ?? "");
      setStatus(editing.status === "pending" ? "pending" : "confirmed");
      setNote(editing.note ?? "");
    } else {
      setGuestName("");
      setPhone("");
      setEmail("");
      setDate(defaultDate ?? new Date().toISOString().split("T")[0]);
      setTime("19:00");
      setPartySize(2);
      setTableId("");
      setStatus("confirmed");
      setNote("");
    }
  }, [editing, isOpen, defaultDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const reservation: Reservation = {
      id: editing?.id ?? generateId("res"),
      guestName,
      phone,
      email: email || undefined,
      date,
      time,
      partySize,
      tableId: tableId || undefined,
      status: editing?.status === "seated" ? "seated" : status,
      note: note || undefined,
      createdAt: editing?.createdAt ?? new Date().toISOString(),
    };
    onSave(reservation);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editing ? "Edit Reservation" : "New Reservation"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Guest Name" required>
          <input className={inputClassName} value={guestName} onChange={(e) => setGuestName(e.target.value)} required />
        </FormField>
        <FormField label="Phone" required>
          <input className={inputClassName} value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </FormField>
        <FormField label="Email">
          <input type="email" className={inputClassName} value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Date" required>
            <input type="date" className={inputClassName} value={date} onChange={(e) => setDate(e.target.value)} required />
          </FormField>
          <FormField label="Time" required>
            <select className={selectClassName} value={time} onChange={(e) => setTime(e.target.value)} required>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </FormField>
        </div>
        <FormField label="Party Size">
          <input type="number" min={1} max={20} className={inputClassName} value={partySize} onChange={(e) => setPartySize(Number(e.target.value))} />
        </FormField>
        <FormField label="Table preference">
          <select className={selectClassName} value={tableId} onChange={(e) => setTableId(e.target.value)}>
            <option value="">Any table</option>
            {tables.map((t) => (
              <option key={t.id} value={t.id}>T{t.number} (Floor {t.floor})</option>
            ))}
          </select>
        </FormField>
        <FormField label="Status">
          <select className={selectClassName} value={status} onChange={(e) => setStatus(e.target.value as "confirmed" | "pending")}>
            <option value="confirmed">Confirmed</option>
            <option value="pending">Pending</option>
          </select>
        </FormField>
        <FormField label="Special requests">
          <textarea className={textareaClassName} value={note} onChange={(e) => setNote(e.target.value)} />
        </FormField>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit">{editing ? "Update" : "Create"}</Button>
        </div>
      </form>
    </Modal>
  );
}

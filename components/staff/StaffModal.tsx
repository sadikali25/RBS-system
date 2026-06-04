"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { FormField, inputClassName, selectClassName } from "@/components/ui/FormField";
import type { Staff, StaffStatus } from "@/lib/types";
import { generateId, getInitials } from "@/lib/utils";

const roles = ["Head Chef", "Chef", "Waiter", "Hostess", "Cashier", "Manager", "Cleaner", "Kitchen Helper"];
const shifts = ["Morning 6am-2pm", "Afternoon 2pm-10pm", "Night 10pm-6am", "Full Day"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface StaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (staff: Staff) => void;
  editing?: Staff | null;
}

export function StaffModal({ isOpen, onClose, onSave, editing }: StaffModalProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState(roles[0]);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [shift, setShift] = useState(shifts[0]);
  const [status, setStatus] = useState<StaffStatus>("on-duty");
  const [joiningDate, setJoiningDate] = useState("");
  const [schedule, setSchedule] = useState<Record<string, string>>(
    Object.fromEntries(days.map((d) => [d, "9am-5pm"]))
  );

  useEffect(() => {
    if (editing) {
      setName(editing.name);
      setRole(editing.role);
      setPhone(editing.phone);
      setEmail(editing.email);
      setShift(editing.shift);
      setStatus(editing.status);
      setJoiningDate(editing.joiningDate);
      setSchedule(editing.weekSchedule);
    } else {
      setName("");
      setRole(roles[0]);
      setPhone("");
      setEmail("");
      setShift(shifts[0]);
      setStatus("on-duty");
      setJoiningDate("");
      setSchedule(Object.fromEntries(days.map((d) => [d, "9am-5pm"])));
    }
  }, [editing, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const member: Staff = {
      id: editing?.id ?? generateId("s"),
      name,
      initials: getInitials(name),
      role,
      shift,
      status,
      avatarColor: editing?.avatarColor ?? "#D85A30",
      phone,
      email,
      joiningDate,
      weekSchedule: schedule,
    };
    onSave(member);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editing ? "Edit Staff" : "Add Staff"} size="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" required>
          <input className={inputClassName} value={name} onChange={(e) => setName(e.target.value)} required />
        </FormField>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Role">
            <select className={selectClassName} value={role} onChange={(e) => setRole(e.target.value)}>
              {roles.map((r) => <option key={r}>{r}</option>)}
            </select>
          </FormField>
          <FormField label="Shift">
            <select className={selectClassName} value={shift} onChange={(e) => setShift(e.target.value)}>
              {shifts.map((s) => <option key={s}>{s}</option>)}
            </select>
          </FormField>
        </div>
        <FormField label="Phone" required>
          <input className={inputClassName} value={phone} onChange={(e) => setPhone(e.target.value)} required />
        </FormField>
        <FormField label="Email">
          <input type="email" className={inputClassName} value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <FormField label="Status">
          <select className={selectClassName} value={status} onChange={(e) => setStatus(e.target.value as StaffStatus)}>
            <option value="on-duty">On Duty</option>
            <option value="break">Break</option>
            <option value="off">Off</option>
          </select>
        </FormField>
        <FormField label="Joining Date">
          <input type="date" className={inputClassName} value={joiningDate} onChange={(e) => setJoiningDate(e.target.value)} />
        </FormField>
        <FormField label="Weekly schedule">
          <div className="space-y-2">
            {days.map((day) => (
              <div key={day} className="flex items-center gap-2">
                <span className="w-10 text-xs font-medium">{day}</span>
                <input
                  className={inputClassName}
                  value={schedule[day]}
                  onChange={(e) => setSchedule((s) => ({ ...s, [day]: e.target.value }))}
                  placeholder="Off or 9am-5pm"
                />
              </div>
            ))}
          </div>
        </FormField>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
}

"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { staff as initialStaff } from "@/lib/mock-data";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { StaffCard } from "@/components/staff/StaffCard";
import { StaffModal } from "@/components/staff/StaffModal";
import { ShiftTable } from "@/components/staff/ShiftTable";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { Staff, StaffStatus } from "@/lib/types";
import { useToast } from "@/providers/ToastProvider";
import { cn } from "@/lib/utils";
import { Users, UserCheck, UserX } from "lucide-react";

const roleTabs = ["All", "Waiters", "Kitchen", "Management"];
const statusTabs: (StaffStatus | "all")[] = ["all", "on-duty", "break", "off"];

export default function StaffPage() {
  const [staffList, setStaffList] = useState(initialStaff);
  const [roleTab, setRoleTab] = useState("All");
  const [statusTab, setStatusTab] = useState<StaffStatus | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Staff | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Staff | null>(null);
  const { showToast } = useToast();

  const onDuty = staffList.filter((s) => s.status === "on-duty").length;
  const onLeave = staffList.filter((s) => s.status === "off").length;

  const filtered = useMemo(() => {
    return staffList.filter((s) => {
      const matchRole =
        roleTab === "All" ||
        (roleTab === "Waiters" && s.role === "Waiter") ||
        (roleTab === "Kitchen" && ["Chef", "Head Chef", "Kitchen Helper"].includes(s.role)) ||
        (roleTab === "Management" && ["Manager", "Hostess", "Cashier"].includes(s.role));
      const matchStatus = statusTab === "all" || s.status === statusTab;
      return matchRole && matchStatus;
    });
  }, [staffList, roleTab, statusTab]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h2 className="font-display text-xl font-semibold">Staff Management</h2>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Staff
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Staff" value="12" icon={Users} iconColor="#D85A30" iconBg="#FAECE7" />
        <StatCard label="On Duty" value={String(onDuty)} icon={UserCheck} iconColor="#3B6D11" iconBg="#EAF3DE" />
        <StatCard label="On Leave" value={String(onLeave)} icon={UserX} iconColor="#6b6b6b" iconBg="#f0f0f0" />
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="flex flex-wrap gap-2">
          {roleTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRoleTab(tab)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                roleTab === tab ? "bg-brand text-white" : "bg-black/5 dark:bg-white/10"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium capitalize",
                statusTab === tab ? "bg-brand text-white" : "bg-black/5 dark:bg-white/10"
              )}
            >
              {tab === "all" ? "All" : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => (
          <StaffCard
            key={member.id}
            member={member}
            onEdit={(s) => {
              setEditing(s);
              setModalOpen(true);
            }}
            onDelete={setDeleteTarget}
          />
        ))}
      </div>

      <ShiftTable staffList={staffList} />

      <StaffModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        editing={editing}
        onSave={(member) => {
          setStaffList((prev) => {
            const exists = prev.find((s) => s.id === member.id);
            if (exists) return prev.map((s) => (s.id === member.id ? member : s));
            return [member, ...prev];
          });
          showToast(editing ? "Staff updated" : "Staff added", "success");
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            setStaffList((prev) => prev.filter((s) => s.id !== deleteTarget.id));
            showToast("Staff removed", "error");
          }
        }}
        title="Delete staff"
        message={`Remove ${deleteTarget?.name}?`}
        danger
      />
    </div>
  );
}

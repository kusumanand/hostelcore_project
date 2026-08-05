"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { UserCheck, UserX, Clock, ClipboardList, Check, X } from "lucide-react";
import { ATTENDANCE_SUMMARY, LEAVE_APPROVALS, type LeaveApproval } from "@/lib/data/hr-manager-data";

function AttendanceTab() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(ATTENDANCE_SUMMARY.present)} deltaTone="up" delta="Today" />
      <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="On Leave" value={String(ATTENDANCE_SUMMARY.onLeave)} deltaTone="neutral" delta="Today" />
      <StatCard icon={<UserX size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Absent" value={String(ATTENDANCE_SUMMARY.absent)} deltaTone="down" delta="Today" />
      <StatCard icon={<Clock size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Late Arrivals" value={String(ATTENDANCE_SUMMARY.late)} deltaTone="down" delta="Today" />
    </div>
  );
}

function LeaveApprovalTab() {
  const [items, setItems] = useState<LeaveApproval[]>(LEAVE_APPROVALS);
  const [msg, setMsg] = useState("");
  const act = (id: string, status: LeaveApproval["status"]) => {
    setItems((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    setMsg(`Leave request ${status.toLowerCase()}`);
  };
  return (
    <div>
      {msg && <div className="mb-3"><InlineBanner tone="success" message={msg} /></div>}
      {items.length === 0 ? (
        <EmptyState icon={<ClipboardList size={20} />} title="No leave requests" description="Employee leave requests will appear here." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {items.map((l) => (
            <div key={l.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.employee}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{l.type} · {l.from} – {l.to}</p>
              </div>
              {l.status === "Pending" ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => act(l.id, "Approved")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                  <button onClick={() => act(l.id, "Rejected")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
                </div>
              ) : (
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${l.status === "Approved" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>{l.status}</span>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default function AttendanceLeaveAdminPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Attendance & Leave Administration" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "attendance", label: "Attendance Overview", icon: <UserCheck size={13} />, content: <AttendanceTab /> },
            { id: "leave", label: "Leave Approval", icon: <ClipboardList size={13} />, content: <LeaveApprovalTab /> },
          ]}
        />
      )}
    </main>
  );
}

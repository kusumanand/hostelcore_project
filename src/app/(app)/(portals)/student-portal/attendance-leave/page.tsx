"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { CalendarDays, CalendarCheck2, CalendarX2, ClipboardList, Plus, XCircle } from "lucide-react";
import {
  ATTENDANCE_SUMMARY, ATTENDANCE_HISTORY, LEAVE_REQUESTS, type DayAttendanceStatus, type LeaveStatus,
} from "@/lib/data/student-portal-data";

const STATUS_CLASS: Record<DayAttendanceStatus, string> = {
  present: "bg-emerald-500 text-white",
  absent: "bg-rose-500 text-white",
  leave: "bg-amber-400 text-white",
  "half-day": "bg-sky-400 text-white",
  weekend: "bg-slate-100 text-slate-400 dark:bg-navy-700/60 dark:text-slate-500",
  future: "bg-transparent text-slate-300 border border-dashed border-slate-200 dark:border-navy-700",
};

const LEAVE_STATUS_CLASS: Record<LeaveStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Cancelled: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

function AttendanceTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={<CalendarDays size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Attendance Rate" value={`${ATTENDANCE_SUMMARY.percentage}%`} delta={ATTENDANCE_SUMMARY.month} deltaTone="neutral" />
        <StatCard icon={<CalendarCheck2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Days Present" value={String(ATTENDANCE_SUMMARY.present)} sub={`of ${ATTENDANCE_SUMMARY.totalDays}`} deltaTone="up" />
        <StatCard icon={<CalendarX2 size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Days Absent" value={String(ATTENDANCE_SUMMARY.absent)} deltaTone="down" />
        <StatCard icon={<ClipboardList size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="On Leave" value={String(ATTENDANCE_SUMMARY.leave)} deltaTone="neutral" />
      </div>
      <section className="card p-5">
        <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-4">{ATTENDANCE_SUMMARY.month} — Monthly Attendance</h3>
        <div className="grid grid-cols-7 gap-2">
          {ATTENDANCE_HISTORY.map((day) => (
            <div key={day.date} className={`h-11 rounded-lg flex items-center justify-center text-[12px] font-medium ${STATUS_CLASS[day.status]}`} title={day.date}>
              {Number(day.date.split("-")[2])}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function LeaveTab() {
  const [requests, setRequests] = useState(LEAVE_REQUESTS);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleApply = () => {
    if (!reason.trim()) return setError("Please enter a reason for leave.");
    setError("");
    setSuccess(true);
    setReason("");
  };

  const cancelLeave = (id: string) =>
    setRequests((prev) => prev.map((r) => (r.id === id && r.status === "Pending" ? { ...r, status: "Cancelled" as LeaveStatus } : r)));

  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Apply for Leave</h3>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          placeholder="Reason for leave"
          className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3"
        />
        {error && <div className="mb-3"><InlineBanner tone="error" message={error} /></div>}
        {success && <div className="mb-3"><InlineBanner tone="success" message="Leave request submitted for approval" /></div>}
        <button onClick={handleApply} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Submit Leave Request
        </button>
      </section>

      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Leave History & Approval Status</h3>
        </div>
        {requests.length === 0 ? (
          <div className="p-6"><EmptyState icon={<ClipboardList size={20} />} title="No leave requests" description="Requests you submit will be tracked here." /></div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {requests.map((r) => (
              <div key={r.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.type} · {r.from}{r.from !== r.to ? ` – ${r.to}` : ""}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{r.reason}</p>
                  <p className="text-[11px] text-slate-400 mt-1">Applied {r.appliedOn} · {r.id}</p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${LEAVE_STATUS_CLASS[r.status]}`}>{r.status}</span>
                  {r.status === "Pending" && (
                    <button onClick={() => cancelLeave(r.id)} className="text-slate-400 hover:text-rose-500 transition" title="Cancel leave">
                      <XCircle size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function AttendanceLeavePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Attendance & Leave" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "attendance", label: "Attendance Calendar", icon: <CalendarDays size={13} />, content: <AttendanceTab /> },
            { id: "leave", label: "Leave", icon: <ClipboardList size={13} />, content: <LeaveTab /> },
          ]}
        />
      )}
    </main>
  );
}

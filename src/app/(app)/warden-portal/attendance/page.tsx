"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { UserCheck, Moon, Clock } from "lucide-react";
import { ATTENDANCE_SUMMARY, NIGHT_ATTENDANCE, LATE_ENTRIES } from "@/lib/data/warden-data";

function AttendanceTab() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(ATTENDANCE_SUMMARY.present)} deltaTone="up" delta="Today" />
      <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="On Leave" value={String(ATTENDANCE_SUMMARY.onLeave)} deltaTone="neutral" delta="Today" />
      <StatCard icon={<Clock size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Outside" value={String(ATTENDANCE_SUMMARY.outside)} deltaTone="neutral" delta="Live" />
      <StatCard icon={<UserCheck size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Total Students" value={String(ATTENDANCE_SUMMARY.total)} deltaTone="neutral" delta="Block B" />
    </div>
  );
}

function NightAttendanceTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {NIGHT_ATTENDANCE.map((n, i) => (
        <div key={i} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{n.student} · {n.room}</p>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${n.status === "Present" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{n.status}</span>
        </div>
      ))}
    </section>
  );
}

function LateEntriesTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {LATE_ENTRIES.map((l, i) => (
        <div key={i} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.student}</p>
          <span className="text-[12px] text-rose-500">Entered {l.time} (curfew {l.curfew}) · {l.date}</span>
        </div>
      ))}
    </section>
  );
}

export default function AttendanceMovementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Attendance & Hostel Movement" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "attendance", label: "Attendance", icon: <UserCheck size={13} />, content: <AttendanceTab /> },
            { id: "night", label: "Night Attendance", icon: <Moon size={13} />, content: <NightAttendanceTab /> },
            { id: "late", label: "Late Entry Reports", icon: <Clock size={13} />, content: <LateEntriesTab /> },
          ]}
        />
      )}
    </main>
  );
}

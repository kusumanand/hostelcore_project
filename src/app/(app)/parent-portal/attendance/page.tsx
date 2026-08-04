"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { CalendarCheck2, CalendarX2, CalendarClock, CalendarDays } from "lucide-react";
import { ATTENDANCE_SUMMARY, ATTENDANCE_HISTORY, type DayAttendanceStatus } from "@/lib/data/parent-portal-data";

const STATUS_CLASS: Record<DayAttendanceStatus, string> = {
  present: "bg-emerald-500 text-white",
  absent: "bg-rose-500 text-white",
  leave: "bg-amber-400 text-white",
  "half-day": "bg-sky-400 text-white",
  weekend: "bg-slate-100 text-slate-400 dark:bg-navy-700/60 dark:text-slate-500",
  future: "bg-transparent text-slate-300 border border-dashed border-slate-200 dark:border-navy-700",
};

const LEGEND: { status: DayAttendanceStatus; label: string }[] = [
  { status: "present", label: "Present" },
  { status: "absent", label: "Absent" },
  { status: "leave", label: "On Leave" },
  { status: "half-day", label: "Half Day" },
  { status: "weekend", label: "Weekend" },
];

export default function AttendancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Attendance" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<CalendarDays size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Attendance Rate" value={`${ATTENDANCE_SUMMARY.percentage}%`} delta={ATTENDANCE_SUMMARY.month} deltaTone="neutral" />
            <StatCard icon={<CalendarCheck2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Days Present" value={String(ATTENDANCE_SUMMARY.present)} sub={`of ${ATTENDANCE_SUMMARY.totalDays}`} deltaTone="up" />
            <StatCard icon={<CalendarX2 size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Days Absent" value={String(ATTENDANCE_SUMMARY.absent)} deltaTone="down" />
            <StatCard icon={<CalendarClock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="On Leave" value={String(ATTENDANCE_SUMMARY.leave)} deltaTone="neutral" />
          </div>

          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">{ATTENDANCE_SUMMARY.month}</h3>
              <div className="flex items-center gap-3 flex-wrap">
                {LEGEND.map((l) => (
                  <span key={l.status} className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className={`w-2.5 h-2.5 rounded-full ${STATUS_CLASS[l.status]}`} />
                    {l.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {ATTENDANCE_HISTORY.map((day) => {
                const dayNum = Number(day.date.split("-")[2]);
                return (
                  <div
                    key={day.date}
                    className={`h-11 rounded-lg flex items-center justify-center text-[12px] font-medium ${STATUS_CLASS[day.status]}`}
                    title={day.date}
                  >
                    {dayNum}
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

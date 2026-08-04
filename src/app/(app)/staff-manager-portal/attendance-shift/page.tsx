"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import { CalendarClock, Clock, Timer } from "lucide-react";
import { SHIFT_ALLOCATION, LATE_ARRIVALS, OVERTIME_LOG, STAFF_DIRECTORY } from "@/lib/data/staff-manager-data";

function ShiftsTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {SHIFT_ALLOCATION.map((s, i) => (
        <div key={i} className="p-4 flex items-center justify-between">
          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{s.staff} <span className="text-slate-400 font-normal">· {s.department}</span></p>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">{s.shift}</span>
        </div>
      ))}
    </section>
  );
}

function DailyAttendanceTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {STAFF_DIRECTORY.map((s) => (
        <div key={s.id} className="p-4 flex items-center justify-between">
          <p className="text-[13px] text-slate-700 dark:text-slate-100">{s.name} · {s.department}</p>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${s.status === "On Duty" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : s.status === "On Leave" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" : "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"}`}>{s.status}</span>
        </div>
      ))}
    </section>
  );
}

function LateOvertimeTab() {
  return (
    <div className="space-y-4">
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Late Arrivals</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {LATE_ARRIVALS.map((l, i) => (
            <div key={i} className="p-4 flex items-center justify-between">
              <p className="text-[13px] text-slate-700 dark:text-slate-100">{l.staff}</p>
              <span className="text-[12px] text-rose-500">Scheduled {l.scheduledTime}, arrived {l.arrivedAt}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Overtime Tracking</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {OVERTIME_LOG.map((o, i) => (
            <div key={i} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] text-slate-700 dark:text-slate-100">{o.staff}</p>
                <p className="text-[11px] text-slate-400">{o.reason}</p>
              </div>
              <span className="text-[12px] font-semibold text-slate-700 dark:text-slate-100">{o.hours} hrs · {o.date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function AttendanceShiftPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Attendance & Shift Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "attendance", label: "Daily Attendance", icon: <CalendarClock size={13} />, content: <DailyAttendanceTab /> },
            { id: "shifts", label: "Shift Allocation & Rotation", icon: <Clock size={13} />, content: <ShiftsTab /> },
            { id: "late-ot", label: "Late Arrivals & Overtime", icon: <Timer size={13} />, content: <LateOvertimeTab /> },
          ]}
        />
      )}
    </main>
  );
}

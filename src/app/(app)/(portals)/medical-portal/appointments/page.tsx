"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { CalendarPlus, CalendarClock, History, Repeat2, Plus } from "lucide-react";
import { APPOINTMENTS, FOLLOW_UPS, type Appointment } from "@/lib/data/medical-officer-data";

const STATUS_CLASS: Record<Appointment["status"], string> = {
  Scheduled: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Follow-up": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Cancelled: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

function ScheduleTab() {
  const [success, setSuccess] = useState(false);
  return (
    <section className="card p-5 max-w-lg">
      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Schedule Appointment</h3>
      <input placeholder="Student name" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
      <div className="grid grid-cols-2 gap-3 mb-3">
        <input type="date" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        <input type="time" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
      </div>
      {success && <div className="mb-3"><InlineBanner tone="success" message="Appointment scheduled" /></div>}
      <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
        <Plus size={14} /> Schedule
      </button>
    </section>
  );
}

function AppointmentsListTab({ filterStatus }: { filterStatus?: Appointment["status"][] }) {
  const list = filterStatus ? APPOINTMENTS.filter((a) => filterStatus.includes(a.status)) : APPOINTMENTS;
  return list.length === 0 ? (
    <EmptyState icon={<CalendarClock size={20} />} title="No appointments" description="Appointments will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {list.map((a) => (
        <div key={a.id} className="p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{a.student}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{a.reason}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{a.date} · {a.time}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[a.status]}`}>{a.status}</span>
        </div>
      ))}
    </section>
  );
}

function FollowUpsTab() {
  return FOLLOW_UPS.length === 0 ? (
    <EmptyState icon={<Repeat2 size={20} />} title="No follow-ups due" description="Follow-up recommendations will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {FOLLOW_UPS.map((f) => (
        <div key={f.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{f.student}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{f.reason}</p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">Due {f.dueDate}</span>
        </div>
      ))}
    </section>
  );
}

export default function AppointmentsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Appointments" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "schedule", label: "Schedule Appointment", icon: <CalendarPlus size={13} />, content: <ScheduleTab /> },
            { id: "today", label: "Today's Appointments", icon: <CalendarClock size={13} />, content: <AppointmentsListTab filterStatus={["Scheduled"]} /> },
            { id: "history", label: "Appointment History", icon: <History size={13} />, content: <AppointmentsListTab /> },
            { id: "followups", label: "Follow-ups", icon: <Repeat2 size={13} />, content: <FollowUpsTab /> },
          ]}
        />
      )}
    </main>
  );
}

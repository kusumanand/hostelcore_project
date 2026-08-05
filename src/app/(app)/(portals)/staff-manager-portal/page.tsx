"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Users, UserX, Clock, ListChecks, CheckCircle2, MessageSquareWarning, ShieldAlert,
  UserPlus, CalendarClock, ClipboardPlus, Wrench, Megaphone, FileBarChart, ArrowRight,
} from "lucide-react";
import { STAFF_OVERVIEW, TASKS, SERVICE_REQUESTS, SM_NOTIFICATIONS } from "@/lib/data/staff-manager-data";

const QUICK_ACTIONS = [
  { label: "Assign Staff", href: "/staff-manager-portal/staff", icon: <UserPlus size={16} /> },
  { label: "Allocate Shift", href: "/staff-manager-portal/attendance-shift", icon: <CalendarClock size={16} /> },
  { label: "Create Task", href: "/staff-manager-portal/tasks", icon: <ClipboardPlus size={16} /> },
  { label: "Assign Maintenance", href: "/staff-manager-portal/maintenance", icon: <Wrench size={16} /> },
  { label: "Approve Request", href: "/staff-manager-portal/service-requests", icon: <ListChecks size={16} /> },
  { label: "View Emergency Alerts", href: "/staff-manager-portal/emergency", icon: <ShieldAlert size={16} /> },
  { label: "Send Broadcast", href: "/staff-manager-portal/communication", icon: <Megaphone size={16} /> },
  { label: "Generate Reports", href: "/staff-manager-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function StaffManagerPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Operations Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Staff on Duty" value={String(STAFF_OVERVIEW.onDuty)} deltaTone="up" delta="Today" />
            <StatCard icon={<UserX size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Absent Staff" value={String(STAFF_OVERVIEW.absent)} deltaTone="down" delta="Today" />
            <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Late Arrivals" value={String(STAFF_OVERVIEW.lateArrivals)} deltaTone="down" delta="Today" />
            <StatCard icon={<ListChecks size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Pending Tasks" value={String(STAFF_OVERVIEW.pendingTasks)} deltaTone="neutral" delta="Across teams" />
            <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Completed Tasks" value={String(STAFF_OVERVIEW.completedTasks)} deltaTone="up" delta="This week" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Open Service Requests" value={String(STAFF_OVERVIEW.openServiceRequests)} deltaTone="down" delta="Unresolved" />
            <StatCard icon={<ShieldAlert size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Emergency Staff Available" value={String(STAFF_OVERVIEW.emergencyStaffAvailable)} deltaTone="neutral" delta="On call" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Pending Tasks</h3>
                <Link href="/staff-manager-portal/tasks" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {TASKS.filter((t) => t.status !== "Completed").map((t) => (
                  <div key={t.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{t.title}</p>
                      <p className="text-[11px] text-slate-400">{t.assignedTo} · Due {t.dueDate}</p>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-1 rounded-full shrink-0 ${t.status === "Overdue" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300"}`}>{t.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Open Service Requests</h3>
                <Link href="/staff-manager-portal/service-requests" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {SERVICE_REQUESTS.map((r) => (
                  <div key={r.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100 truncate">{r.title}</p>
                      <p className="text-[11px] text-slate-400">{r.from} · {r.category}</p>
                    </div>
                    <span className="text-[10.5px] font-semibold px-2 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 shrink-0">{r.status}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Notifications</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {SM_NOTIFICATIONS.map((n) => (
                <div key={n.id} className="p-3.5 flex items-start gap-2.5">
                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />}
                  <div className={n.read ? "pl-3.5" : ""}>
                    <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
                    <p className="text-[11px] text-slate-400">{n.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link key={a.label} href={a.href} className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

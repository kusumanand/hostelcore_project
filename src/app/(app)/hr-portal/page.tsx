"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Users, UserCheck, UserPlus2, CalendarClock, Briefcase, GitBranch, ClipboardList,
  UserPlus, CalendarPlus, Check, Wallet, GraduationCap, Award, Megaphone, FileBarChart, ArrowRight, Cake,
} from "lucide-react";
import { HR_OVERVIEW, LEAVE_APPROVALS, JOB_OPENINGS, UPCOMING_BIRTHDAYS, HR_NOTIFICATIONS } from "@/lib/data/hr-manager-data";

const QUICK_ACTIONS = [
  { label: "Add Employee", href: "/hr-portal/employees", icon: <UserPlus size={16} /> },
  { label: "Create Job Opening", href: "/hr-portal/recruitment", icon: <Briefcase size={16} /> },
  { label: "Schedule Interview", href: "/hr-portal/recruitment", icon: <CalendarPlus size={16} /> },
  { label: "Approve Leave", href: "/hr-portal/attendance-leave", icon: <Check size={16} /> },
  { label: "Process Payroll", href: "/hr-portal/payroll", icon: <Wallet size={16} /> },
  { label: "Assign Training", href: "/hr-portal/training", icon: <GraduationCap size={16} /> },
  { label: "Start Review", href: "/hr-portal/performance", icon: <Award size={16} /> },
  { label: "Broadcast", href: "/hr-portal/communication", icon: <Megaphone size={16} /> },
];

export default function HrPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · HR Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Employees" value={String(HR_OVERVIEW.totalEmployees)} deltaTone="neutral" delta="All departments" />
            <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Employees" value={String(HR_OVERVIEW.activeEmployees)} deltaTone="up" delta="Today" />
            <StatCard icon={<UserPlus2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="New Joiners" value={String(HR_OVERVIEW.newJoiners)} deltaTone="up" delta="This month" />
            <StatCard icon={<CalendarClock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="On Leave" value={String(HR_OVERVIEW.onLeave)} deltaTone="neutral" delta="Today" />
            <StatCard icon={<Briefcase size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Open Positions" value={String(HR_OVERVIEW.openPositions)} deltaTone="neutral" delta="Hiring" />
            <StatCard icon={<GitBranch size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Candidates in Pipeline" value={String(HR_OVERVIEW.candidatesInPipeline)} deltaTone="neutral" delta="Active" />
            <StatCard icon={<ClipboardList size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Pending Approvals" value={String(HR_OVERVIEW.pendingApprovals)} deltaTone="down" delta="Awaiting" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Leave Approvals</h3>
                <Link href="/hr-portal/attendance-leave" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {LEAVE_APPROVALS.map((l) => (
                  <div key={l.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{l.employee}</p>
                    <p className="text-[11px] text-slate-400">{l.type} · {l.from} – {l.to}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Open Job Positions</h3>
                <Link href="/hr-portal/recruitment" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {JOB_OPENINGS.map((j) => (
                  <div key={j.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{j.title}</p>
                    <p className="text-[11px] text-slate-400">{j.department} · {j.applicants} applicants</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Cake size={14} /> Upcoming Birthdays</h3>
              <ul className="space-y-2 text-[12px] text-slate-600 dark:text-slate-300">
                {UPCOMING_BIRTHDAYS.map((b, i) => <li key={i}>{b.name} — {b.date}</li>)}
              </ul>
            </section>
          </div>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Activities & Notifications</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {HR_NOTIFICATIONS.map((n) => (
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

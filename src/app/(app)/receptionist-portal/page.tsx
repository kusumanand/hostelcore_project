"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  LogIn, LogOut, UserPlus2, Contact, FileCheck2, MessageSquareWarning, DoorOpen,
  UserPlus, Printer, Megaphone, FileBarChart, ArrowRight, Check,
} from "lucide-react";
import { FRONT_DESK_OVERVIEW, CHECK_RECORDS, VISITORS, ANNOUNCEMENTS } from "@/lib/data/receptionist-data";

const QUICK_ACTIONS = [
  { label: "Register Student", href: "/receptionist-portal/admissions", icon: <UserPlus size={16} /> },
  { label: "Verify Documents", href: "/receptionist-portal/documents", icon: <FileCheck2 size={16} /> },
  { label: "Complete Check-In", href: "/receptionist-portal/check-in-out", icon: <LogIn size={16} /> },
  { label: "Register Visitor", href: "/receptionist-portal/visitors", icon: <Contact size={16} /> },
  { label: "Print Visitor Pass", href: "/receptionist-portal/visitors", icon: <Printer size={16} /> },
  { label: "Register Complaint", href: "/receptionist-portal/complaints", icon: <MessageSquareWarning size={16} /> },
  { label: "Broadcast", href: "/receptionist-portal/communication", icon: <Megaphone size={16} /> },
  { label: "Generate Reports", href: "/receptionist-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function ReceptionistPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Front Office Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<LogIn size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Today's Check-ins" value={String(FRONT_DESK_OVERVIEW.todaysCheckins)} deltaTone="up" delta="Today" />
            <StatCard icon={<LogOut size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Today's Check-outs" value={String(FRONT_DESK_OVERVIEW.todaysCheckouts)} deltaTone="neutral" delta="Today" />
            <StatCard icon={<UserPlus2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="New Applications" value={String(FRONT_DESK_OVERVIEW.newApplications)} deltaTone="up" delta="This week" />
            <StatCard icon={<Contact size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Visitor Count" value={String(FRONT_DESK_OVERVIEW.visitorCount)} deltaTone="neutral" delta="Today" />
            <StatCard icon={<DoorOpen size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Pending Room Allocations" value={String(FRONT_DESK_OVERVIEW.pendingRoomAllocations)} deltaTone="neutral" delta="Awaiting" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Pending Complaints" value={String(FRONT_DESK_OVERVIEW.pendingComplaints)} deltaTone="down" delta="Unresolved" />
            <StatCard icon={<FileCheck2 size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Pending Documents" value={String(FRONT_DESK_OVERVIEW.pendingDocuments)} deltaTone="neutral" delta="Awaiting verification" />
            <StatCard icon={<Check size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Pending Gate Pass" value={String(FRONT_DESK_OVERVIEW.pendingGatePass)} deltaTone="neutral" delta="Requests" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Check-In / Check-Out</h3>
                <Link href="/receptionist-portal/check-in-out" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {CHECK_RECORDS.map((c) => (
                  <div key={c.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{c.student}</p>
                      <p className="text-[11px] text-slate-400">{c.type} · {c.time}</p>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-1 rounded-full shrink-0 ${c.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{c.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Today's Visitors</h3>
                <Link href="/receptionist-portal/visitors" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {VISITORS.map((v) => (
                  <div key={v.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{v.name} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
                      <p className="text-[11px] text-slate-400">Visiting {v.visiting} · {v.time}</p>
                    </div>
                    <span className="text-[10.5px] font-semibold px-2 py-1 rounded-full bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300 shrink-0">{v.status}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Megaphone size={15} /> Announcements</h3>
            <div className="space-y-2">
              {ANNOUNCEMENTS.map((a) => (
                <div key={a.id} className="text-[12px] px-3 py-2.5 rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">{a.title} <span className="text-[10px] opacity-70 ml-1">· {a.date}</span></div>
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

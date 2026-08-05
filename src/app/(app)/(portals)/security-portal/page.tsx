"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  DoorOpen, Contact, LogOut, Siren, Megaphone, QrCode, UserCheck,
  ClipboardList, ShieldAlert, PackageSearch, ArrowRight,
} from "lucide-react";
import { SECURITY_OVERVIEW, VISITORS, ACTIVE_EMERGENCIES, GATE_PASSES } from "@/lib/data/security-guard-data";

const QUICK_ACTIONS = [
  { label: "Verify Gate Pass", href: "/security-portal/gate-pass", icon: <QrCode size={16} /> },
  { label: "Visitor Entry", href: "/security-portal/visitors", icon: <UserCheck size={16} /> },
  { label: "Student Check-In", href: "/security-portal/movement", icon: <LogOut size={16} /> },
  { label: "Report Incident", href: "/security-portal/incidents", icon: <ShieldAlert size={16} /> },
  { label: "Lost & Found", href: "/security-portal/lost-found", icon: <PackageSearch size={16} /> },
  { label: "Patrol Log", href: "/security-portal/patrol", icon: <ClipboardList size={16} /> },
];

const ANNOUNCEMENTS = [
  { text: "Fire drill scheduled tomorrow at 11:00 AM — all guards to be on standby", time: "2 hours ago" },
  { text: "New visitor ID verification policy effective 01 Aug", time: "Yesterday" },
];

export default function SecurityPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const activePasses = GATE_PASSES.filter((g) => g.status === "Active").length;
  const todaysVisitors = VISITORS.length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Security Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<DoorOpen size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Active Gate Passes" value={String(activePasses)} deltaTone="neutral" delta="Currently out" />
            <StatCard icon={<Contact size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Today's Visitors" value={String(todaysVisitors)} deltaTone="neutral" delta="Checked in/out" />
            <StatCard icon={<LogOut size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Students Outside" value={String(SECURITY_OVERVIEW.studentsOutside)} deltaTone="neutral" delta="Live" />
            <StatCard icon={<Siren size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="SOS Alerts" value={String(SECURITY_OVERVIEW.sosAlerts)} deltaTone="down" delta="Active" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Today's Visitors</h3>
                <Link href="/security-portal/visitors" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {VISITORS.map((v) => (
                  <div key={v.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{v.name} <span className="text-slate-400 font-normal">· {v.relation}</span></p>
                      <p className="text-[11px] text-slate-400">Visiting {v.visiting} · {v.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">SOS / Emergency Alerts</h3>
                <Link href="/security-portal/emergency" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              {ACTIVE_EMERGENCIES.length === 0 ? (
                <p className="p-4 text-[12px] text-slate-400">No active emergencies</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-navy-700">
                  {ACTIVE_EMERGENCIES.map((e) => (
                    <div key={e.id} className="p-3.5 flex items-center gap-3">
                      <Siren size={16} className="text-rose-500 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{e.student} · {e.room}</p>
                        <p className="text-[11px] text-slate-400">{e.type} · {e.time}</p>
                      </div>
                      <span className="text-[10.5px] font-semibold px-2 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 shrink-0">{e.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <section className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Megaphone size={15} /> Security Announcements</h3>
            <div className="space-y-2">
              {ANNOUNCEMENTS.map((a, i) => (
                <div key={i} className="text-[12px] px-3 py-2.5 rounded-lg bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300">
                  {a.text} <span className="text-[10px] opacity-70 ml-1">· {a.time}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link key={a.label} href={a.href} className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10.5px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

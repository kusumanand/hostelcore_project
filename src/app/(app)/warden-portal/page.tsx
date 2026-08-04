"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Users, DoorOpen, UserPlus2, LogOut, Contact, MessageSquareWarning, Siren, ArrowRight,
  Check, UserCheck, Repeat, Ambulance, Wrench, Megaphone, FileBarChart,
} from "lucide-react";
import { HOSTEL_OVERVIEW, LEAVE_REQUESTS, GATE_PASS_REQUESTS, COMPLAINTS, HOSTEL_NOTICES } from "@/lib/data/warden-data";

const QUICK_ACTIONS = [
  { label: "Allocate Room", href: "/warden-portal/accommodation", icon: <DoorOpen size={16} /> },
  { label: "Approve Leave", href: "/warden-portal/leave-gatepass", icon: <Check size={16} /> },
  { label: "Approve Gate Pass", href: "/warden-portal/leave-gatepass", icon: <UserCheck size={16} /> },
  { label: "Approve Visitor", href: "/warden-portal/visitors", icon: <Contact size={16} /> },
  { label: "View SOS Alerts", href: "/warden-portal/health-emergency", icon: <Siren size={16} /> },
  { label: "Assign Maintenance", href: "/warden-portal/maintenance", icon: <Wrench size={16} /> },
  { label: "Send Notice", href: "/warden-portal/communication", icon: <Megaphone size={16} /> },
  { label: "Generate Reports", href: "/warden-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function WardenPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Hostel Operations Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Students" value={String(HOSTEL_OVERVIEW.totalStudents)} deltaTone="neutral" delta="Block B" />
            <StatCard icon={<DoorOpen size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Occupied Rooms" value={String(HOSTEL_OVERVIEW.occupiedRooms)} deltaTone="up" delta="Current" />
            <StatCard icon={<UserPlus2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="New Admissions" value={String(HOSTEL_OVERVIEW.newAdmissions)} deltaTone="up" delta="This week" />
            <StatCard icon={<LogOut size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Students Outside" value={String(HOSTEL_OVERVIEW.studentsOutside)} deltaTone="neutral" delta="Live" />
            <StatCard icon={<Contact size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Today's Visitors" value={String(HOSTEL_OVERVIEW.todaysVisitors)} deltaTone="neutral" delta="Checked in/out" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Pending Complaints" value={String(HOSTEL_OVERVIEW.pendingComplaints)} deltaTone="down" delta="Unresolved" />
            <StatCard icon={<Repeat size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Pending Room Transfers" value={String(HOSTEL_OVERVIEW.pendingRoomTransfers)} deltaTone="neutral" delta="Awaiting approval" />
            <StatCard icon={<Siren size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="SOS Alerts" value={String(HOSTEL_OVERVIEW.sosAlerts)} deltaTone="down" delta="Active" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Leave Requests</h3>
                <Link href="/warden-portal/leave-gatepass" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {LEAVE_REQUESTS.filter((l) => l.status === "Pending").map((l) => (
                  <div key={l.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{l.student}</p>
                    <p className="text-[11px] text-slate-400">{l.type} · {l.from} – {l.to}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Gate Pass Approvals</h3>
                <Link href="/warden-portal/leave-gatepass" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {GATE_PASS_REQUESTS.map((g) => (
                  <div key={g.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{g.student}</p>
                    <p className="text-[11px] text-slate-400">{g.purpose} · {g.date}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Hostel Notices</h3></div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {HOSTEL_NOTICES.map((n) => (
                  <div key={n.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
                    <p className="text-[11px] text-slate-400">{n.date}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Pending Complaints</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {COMPLAINTS.map((c) => (
                <div key={c.id} className="p-3.5 flex items-center justify-between">
                  <div>
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{c.title}</p>
                    <p className="text-[11px] text-slate-400">{c.student} · {c.category}</p>
                  </div>
                  <span className="text-[10.5px] font-semibold px-2 py-1 rounded-full bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{c.status}</span>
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

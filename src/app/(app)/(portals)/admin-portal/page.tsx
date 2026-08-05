"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Users, DoorOpen, UserPlus2, Percent, Contact, MessageSquareWarning, Wrench, Siren,
  UserPlus, Check, ClipboardList, Boxes, Wallet, Megaphone, FileBarChart, ArrowRight,
} from "lucide-react";
import { ADMIN_OVERVIEW, LEAVE_REQUESTS, VISITORS, ADMIN_NOTIFICATIONS } from "@/lib/data/admin-portal-data";

const QUICK_ACTIONS = [
  { label: "Admit Student", href: "/admin-portal/students", icon: <UserPlus size={16} /> },
  { label: "Allocate Room", href: "/admin-portal/hostel", icon: <DoorOpen size={16} /> },
  { label: "Approve Leave", href: "/admin-portal/leave-gatepass", icon: <Check size={16} /> },
  { label: "Register Visitor", href: "/admin-portal/visitors", icon: <Contact size={16} /> },
  { label: "Assign Complaint", href: "/admin-portal/complaints", icon: <MessageSquareWarning size={16} /> },
  { label: "View Inventory", href: "/admin-portal/inventory", icon: <Boxes size={16} /> },
  { label: "View Fee Collection", href: "/admin-portal/finance", icon: <Wallet size={16} /> },
  { label: "Send Announcement", href: "/admin-portal/communication", icon: <Megaphone size={16} /> },
  { label: "Emergency Response", href: "/admin-portal/medical-emergency", icon: <Siren size={16} /> },
  { label: "Generate Reports", href: "/admin-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function AdminPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Hostel Operations Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Students" value={String(ADMIN_OVERVIEW.totalStudents)} deltaTone="neutral" delta="All blocks" />
            <StatCard icon={<DoorOpen size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Occupied Rooms" value={String(ADMIN_OVERVIEW.occupiedRooms)} deltaTone="up" delta="Current" />
            <StatCard icon={<UserPlus2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="New Admissions" value={String(ADMIN_OVERVIEW.newAdmissions)} deltaTone="up" delta="This week" />
            <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Employees" value={String(ADMIN_OVERVIEW.totalEmployees)} deltaTone="neutral" delta="All departments" />
            <StatCard icon={<Percent size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Student Attendance" value={`${ADMIN_OVERVIEW.studentAttendance}%`} deltaTone="up" delta="Today" />
            <StatCard icon={<Percent size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Employee Attendance" value={`${ADMIN_OVERVIEW.employeeAttendance}%`} deltaTone="up" delta="Today" />
            <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Fee Collection Rate" value={`${ADMIN_OVERVIEW.feeCollectionRate}%`} deltaTone="up" delta="This quarter" />
            <StatCard icon={<Siren size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="SOS Alerts" value={String(ADMIN_OVERVIEW.sosAlerts)} deltaTone="down" delta="Active" />
            <StatCard icon={<Contact size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Today's Visitors" value={String(ADMIN_OVERVIEW.todaysVisitors)} deltaTone="neutral" delta="Checked in/out" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Pending Complaints" value={String(ADMIN_OVERVIEW.pendingComplaints)} deltaTone="down" delta="Unresolved" />
            <StatCard icon={<Wrench size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Maintenance" value={String(ADMIN_OVERVIEW.pendingMaintenance)} deltaTone="neutral" delta="Open jobs" />
            <StatCard icon={<ClipboardList size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Pending Leave Requests" value={String(ADMIN_OVERVIEW.pendingLeaveRequests)} deltaTone="neutral" delta="Awaiting approval" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Pending Leave Requests</h3>
                <Link href="/admin-portal/leave-gatepass" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {LEAVE_REQUESTS.map((l) => (
                  <div key={l.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{l.name}</p>
                    <p className="text-[11px] text-slate-400">{l.type} · {l.from} – {l.to}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Today's Visitors</h3>
                <Link href="/admin-portal/visitors" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {VISITORS.map((v) => (
                  <div key={v.id} className="p-3.5">
                    <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{v.name}</p>
                    <p className="text-[11px] text-slate-400">Visiting {v.visiting} · {v.time}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Notifications</h3></div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {ADMIN_NOTIFICATIONS.map((n) => (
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
          </div>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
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

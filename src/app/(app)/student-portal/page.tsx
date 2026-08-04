"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  CalendarCheck2, IndianRupee, Utensils, Bell, ClipboardList, Phone,
  DoorOpen, FileText, Wrench, BookOpenCheck, MessageSquareWarning,
  Siren, Upload, ArrowRight, Clock,
} from "lucide-react";
import {
  STUDENT, ATTENDANCE_SUMMARY, HOSTEL_INFO, FEE_SUMMARY, FEE_INVOICES,
  NOTIFICATIONS, LEAVE_REQUESTS, GATE_PASSES, COMPLAINTS, EMERGENCY_CONTACTS,
} from "@/lib/data/student-portal-data";
import { WEEKLY_MENU } from "@/lib/data/student-portal-data";

const QUICK_ACTIONS = [
  { label: "Apply Leave", href: "/student-portal/attendance-leave", icon: <ClipboardList size={16} /> },
  { label: "Gate Pass", href: "/student-portal/gate-pass", icon: <DoorOpen size={16} /> },
  { label: "Pay Fees", href: "/student-portal/finance", icon: <IndianRupee size={16} /> },
  { label: "Complaint", href: "/student-portal/requests", icon: <MessageSquareWarning size={16} /> },
  { label: "Laundry", href: "/student-portal/mess-laundry", icon: <Wrench size={16} /> },
  { label: "Study Room", href: "/student-portal/productivity", icon: <BookOpenCheck size={16} /> },
  { label: "Mess Menu", href: "/student-portal/mess-laundry", icon: <Utensils size={16} /> },
  { label: "Documents", href: "/student-portal/documents", icon: <Upload size={16} /> },
  { label: "SOS Alert", href: "/student-portal/health", icon: <Siren size={16} /> },
];

const ACTIVITY_TIMELINE = [
  { label: "Gate pass GP-7702 submitted", time: "Today, 8:02 AM" },
  { label: "Complaint CMP-2101 marked In Progress", time: "Yesterday, 3:40 PM" },
  { label: "Leave request LV-3002 approved", time: "15 Jul, 4:10 PM" },
  { label: "Fee receipt INV-8999 generated", time: "02 May, 11:00 AM" },
];

export default function StudentDashboardPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const todayMenu = WEEKLY_MENU[3]; // Thursday sample
  const pendingLeave = LEAVE_REQUESTS.filter((l) => l.status === "Pending").length;
  const pendingGatePass = GATE_PASSES.filter((g) => g.status === "Pending").length;
  const openComplaints = COMPLAINTS.filter((c) => c.status !== "Resolved").length;
  const activeRequests = pendingLeave + pendingGatePass + openComplaints;
  const unread = NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle={`HostelCore · Student Portal · Welcome back, ${STUDENT.name.split(" ")[0]}`} />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          {/* Welcome / summary card */}
          <section className="card p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-bold text-lg shrink-0">
              {STUDENT.photoInitials}
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-[15px] font-bold text-slate-800 dark:text-white">{STUDENT.name}</h2>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{STUDENT.course} · Roll No. {STUDENT.rollNo}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{HOSTEL_INFO.hostel} · Room {HOSTEL_INFO.room}, {HOSTEL_INFO.building}</p>
            </div>
            <Link href="/student-portal/profile" className="text-[12px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1 shrink-0">
              View Profile <ArrowRight size={12} />
            </Link>
          </section>

          {/* Stat cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<CalendarCheck2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Attendance" value={`${ATTENDANCE_SUMMARY.percentage}%`} delta={ATTENDANCE_SUMMARY.month} deltaTone="neutral" />
            <StatCard icon={<IndianRupee size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Pending Fees" value={`₹${FEE_SUMMARY.totalDue.toLocaleString("en-IN")}`} delta={`Due ${FEE_SUMMARY.nextDueDate}`} deltaTone="down" />
            <StatCard icon={<ClipboardList size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Active Requests" value={String(activeRequests)} delta="Leave, gate pass & complaints" deltaTone="neutral" />
            <StatCard icon={<Bell size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Unread Notifications" value={String(unread)} delta="Last 5 days" deltaTone="neutral" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Room details */}
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Room Details</h3>
              <dl className="space-y-2 text-[12px]">
                <div className="flex justify-between"><dt className="text-slate-500">Room</dt><dd className="font-medium text-slate-700 dark:text-slate-200">{HOSTEL_INFO.room} · {HOSTEL_INFO.bed}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Type</dt><dd className="font-medium text-slate-700 dark:text-slate-200">{HOSTEL_INFO.roomType}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Warden</dt><dd className="font-medium text-slate-700 dark:text-slate-200">{HOSTEL_INFO.warden}</dd></div>
              </dl>
              <Link href="/student-portal/accommodation" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1 mt-3">
                View accommodation <ArrowRight size={11} />
              </Link>
            </section>

            {/* Today's meals */}
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Today's Meals</h3>
              <ul className="space-y-2 text-[12px]">
                <li className="flex justify-between"><span className="text-slate-500">Breakfast</span><span className="font-medium text-slate-700 dark:text-slate-200 text-right">{todayMenu.breakfast}</span></li>
                <li className="flex justify-between"><span className="text-slate-500">Lunch</span><span className="font-medium text-slate-700 dark:text-slate-200 text-right">{todayMenu.lunch}</span></li>
                <li className="flex justify-between"><span className="text-slate-500">Dinner</span><span className="font-medium text-slate-700 dark:text-slate-200 text-right">{todayMenu.dinner}</span></li>
              </ul>
              <Link href="/student-portal/mess-laundry" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1 mt-3">
                Full weekly menu <ArrowRight size={11} />
              </Link>
            </section>

            {/* Emergency contacts */}
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Emergency Contacts</h3>
              <ul className="space-y-2">
                {EMERGENCY_CONTACTS.map((c) => (
                  <li key={c.label} className="flex items-center justify-between text-[12px]">
                    <span className="text-slate-500">{c.label}</span>
                    <a href={`tel:${c.phone}`} className="font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1 hover:text-gold">
                      <Phone size={11} /> {c.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Quick actions */}
          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10.5px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Recent notifications */}
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Notifications</h3>
                <Link href="/student-portal/notifications" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline">View all</Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {NOTIFICATIONS.slice(0, 4).map((n) => (
                  <div key={n.id} className="p-3.5 flex items-start gap-2.5">
                    {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />}
                    <div className={n.read ? "pl-3.5" : ""}>
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
                      <p className="text-[11px] text-slate-400">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent activity timeline */}
            <section className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Recent Activity Timeline</h3>
              <ol className="space-y-3">
                {ACTIVITY_TIMELINE.map((a, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex flex-col items-center pt-0.5">
                      <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
                      {i < ACTIVITY_TIMELINE.length - 1 && <span className="w-px flex-1 bg-slate-200 dark:bg-navy-700 mt-1" style={{ minHeight: 20 }} />}
                    </div>
                    <div>
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{a.label}</p>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {a.time}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </>
      )}
    </main>
  );
}

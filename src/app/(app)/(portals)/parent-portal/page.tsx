"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  UserCircle2,
  CalendarCheck2,
  IndianRupee,
  MessageSquareWarning,
  HeartPulse,
  Utensils,
  Contact,
  FileText,
  Bell,
  MessageCircle,
  Settings,
  ClipboardList,
  ArrowRight,
} from "lucide-react";
import { WARD, ATTENDANCE_SUMMARY, FEE_SUMMARY, COMPLAINTS, NOTIFICATIONS } from "@/lib/data/parent-portal-data";

const MODULES = [
  { label: "Student Profile", href: "/parent-portal/profile", icon: <UserCircle2 size={18} />, color: "#4338CA", bg: "#EEF0FD", description: "View ward's hostel & academic profile" },
  { label: "Attendance", href: "/parent-portal/attendance", icon: <CalendarCheck2 size={18} />, color: "#0D9488", bg: "#E7F8F5", description: "Daily attendance calendar & summary" },
  { label: "Leave Requests", href: "/parent-portal/leave-requests", icon: <ClipboardList size={18} />, color: "#B6852A", bg: "#FBF1DD", description: "Track leave & outing requests" },
  { label: "Fee Status", href: "/parent-portal/fee-status", icon: <IndianRupee size={18} />, color: "#E11D48", bg: "#FDE9ED", description: "Invoices, dues & payment history" },
  { label: "Online Payments", href: "/parent-portal/payments", icon: <IndianRupee size={18} />, color: "#059669", bg: "#E6F7EF", description: "Pay hostel & mess fees online" },
  { label: "Notices", href: "/parent-portal/notices", icon: <Bell size={18} />, color: "#7C3AED", bg: "#F1E9FE", description: "Hostel announcements & circulars" },
  { label: "Complaint Tracking", href: "/parent-portal/complaints", icon: <MessageSquareWarning size={18} />, color: "#DC2626", bg: "#FEECEC", description: "Track complaints raised for your ward" },
  { label: "Health Records", href: "/parent-portal/health", icon: <HeartPulse size={18} />, color: "#0EA5E9", bg: "#E7F4FE", description: "Clinic visits, vaccinations & records" },
  { label: "Meal Information", href: "/parent-portal/meals", icon: <Utensils size={18} />, color: "#D97706", bg: "#FEF3E2", description: "Mess menu & meal pre-bookings" },
  { label: "Visitor Requests", href: "/parent-portal/visitor-requests", icon: <Contact size={18} />, color: "#4338CA", bg: "#EEF0FD", description: "Request & track visits to your ward" },
  { label: "Documents", href: "/parent-portal/documents", icon: <FileText size={18} />, color: "#0D9488", bg: "#E7F8F5", description: "Admission, agreement & fee documents" },
  { label: "Notifications", href: "/parent-portal/notifications", icon: <Bell size={18} />, color: "#B6852A", bg: "#FBF1DD", description: "All hostel notifications" },
  { label: "Communication", href: "/parent-portal/communication", icon: <MessageCircle size={18} />, color: "#059669", bg: "#E6F7EF", description: "Messages with hostel staff" },
  { label: "Settings", href: "/parent-portal/settings", icon: <Settings size={18} />, color: "#64748B", bg: "#F1F5F9", description: "Notification & account preferences" },
];

export default function ParentPortalHub() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const openComplaints = COMPLAINTS.filter((c) => c.status !== "Resolved").length;
  const unreadNotifications = NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle={`HostelCore · Parent Portal · Tracking ${WARD.name}`} />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<CalendarCheck2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Attendance" value={`${ATTENDANCE_SUMMARY.percentage}%`} delta={ATTENDANCE_SUMMARY.month} deltaTone="neutral" />
            <StatCard icon={<IndianRupee size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Fee Due" value={`₹${FEE_SUMMARY.totalDue.toLocaleString("en-IN")}`} delta={`Due ${FEE_SUMMARY.nextDueDate}`} deltaTone="down" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Open Complaints" value={String(openComplaints)} delta="Tracked" deltaTone="neutral" />
            <StatCard icon={<Bell size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Unread Notifications" value={String(unreadNotifications)} delta="Last 5 days" deltaTone="neutral" />
          </div>

          <section>
            <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Parent Portal Modules</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MODULES.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:border-gold/50 dark:hover:border-gold/50 hover:shadow-sm transition-all group card"
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: m.bg, color: m.color }}>
                    {m.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 group-hover:text-gold transition-colors">{m.label}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{m.description}</p>
                  </div>
                  <ArrowRight size={14} className="shrink-0 text-slate-300 group-hover:text-gold transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

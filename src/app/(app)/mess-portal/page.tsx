"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  Utensils, Users, CalendarCheck2, PackageSearch, Wallet, ChefHat,
  ShieldCheck, Wrench, MessageSquareWarning, Megaphone, ArrowRight,
  ClipboardList, PlusCircle, UserPlus, FileBarChart,
} from "lucide-react";
import {
  MESS_OVERVIEW, DAILY_MENU, HYGIENE_STATUS, MESS_COMPLAINTS, MESS_NOTIFICATIONS,
} from "@/lib/data/mess-manager-data";

const QUICK_ACTIONS = [
  { label: "Publish Menu", href: "/mess-portal/meal-management", icon: <Utensils size={16} /> },
  { label: "Approve Meal Requests", href: "/mess-portal/meal-bookings", icon: <CalendarCheck2 size={16} /> },
  { label: "Manage Inventory", href: "/mess-portal/inventory", icon: <PackageSearch size={16} /> },
  { label: "Purchase Request", href: "/mess-portal/inventory", icon: <PlusCircle size={16} /> },
  { label: "Add Supplier", href: "/mess-portal/inventory", icon: <UserPlus size={16} /> },
  { label: "Resolve Complaints", href: "/mess-portal/feedback-complaints", icon: <MessageSquareWarning size={16} /> },
  { label: "Assign Kitchen Staff", href: "/mess-portal/kitchen-operations", icon: <ChefHat size={16} /> },
  { label: "Generate Reports", href: "/mess-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function MessPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Operational Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<Utensils size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Meals Served Today" value={String(MESS_OVERVIEW.mealsServedToday)} deltaTone="up" delta="So far" />
            <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Meal Attendance" value={`${MESS_OVERVIEW.attendanceRate}%`} deltaTone="neutral" delta="Today" />
            <StatCard icon={<CalendarCheck2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Pre-Bookings" value={String(MESS_OVERVIEW.preBookings)} deltaTone="neutral" delta="For today" />
            <StatCard icon={<PackageSearch size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Low Stock Items" value={String(MESS_OVERVIEW.lowStockItems)} deltaTone="down" delta="Needs reorder" />
            <StatCard icon={<Wallet size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Today's Purchases" value={`₹${MESS_OVERVIEW.todaysPurchaseValue.toLocaleString("en-IN")}`} deltaTone="neutral" delta="Spend" />
            <StatCard icon={<ChefHat size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Kitchen Staff on Duty" value={String(MESS_OVERVIEW.kitchenStaffOnDuty)} deltaTone="neutral" delta="Current shift" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Pending Complaints" value={String(MESS_OVERVIEW.pendingComplaints)} deltaTone="down" delta="Unresolved" />
            <StatCard icon={<ShieldCheck size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Special Requests" value={String(MESS_OVERVIEW.pendingSpecialRequests)} deltaTone="neutral" delta="Awaiting approval" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Today's Meals</h3>
              <ul className="space-y-2 text-[12px]">
                <li className="flex justify-between"><span className="text-slate-500">Breakfast</span><span className="font-medium text-slate-700 dark:text-slate-200 text-right">{DAILY_MENU.breakfast}</span></li>
                <li className="flex justify-between"><span className="text-slate-500">Lunch</span><span className="font-medium text-slate-700 dark:text-slate-200 text-right">{DAILY_MENU.lunch}</span></li>
                <li className="flex justify-between"><span className="text-slate-500">Dinner</span><span className="font-medium text-slate-700 dark:text-slate-200 text-right">{DAILY_MENU.dinner}</span></li>
              </ul>
              <Link href="/mess-portal/meal-management" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1 mt-3">Manage menu <ArrowRight size={11} /></Link>
            </section>

            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><ShieldCheck size={15} /> Hygiene & Equipment</h3>
              <ul className="space-y-2 text-[12px]">
                <li className="flex justify-between"><span className="text-slate-500">Hygiene Checklist</span><span className="font-medium text-emerald-600 dark:text-emerald-400">{HYGIENE_STATUS.checklist}</span></li>
                <li className="flex justify-between"><span className="text-slate-500">Equipment Status</span><span className="font-medium text-emerald-600 dark:text-emerald-400">{HYGIENE_STATUS.equipment}</span></li>
              </ul>
              <Link href="/mess-portal/hygiene" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1 mt-3">View hygiene logs <ArrowRight size={11} /></Link>
            </section>

            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Pending Complaints</h3>
              {MESS_COMPLAINTS.length === 0 ? (
                <p className="text-[12px] text-slate-400">No open complaints</p>
              ) : (
                <ul className="space-y-2">
                  {MESS_COMPLAINTS.slice(0, 3).map((c) => (
                    <li key={c.id} className="text-[12px] text-slate-600 dark:text-slate-300">{c.title}</li>
                  ))}
                </ul>
              )}
              <Link href="/mess-portal/feedback-complaints" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1 mt-3">View all <ArrowRight size={11} /></Link>
            </section>
          </div>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Notifications</h3>
              <Link href="/mess-portal/notifications" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline">View all</Link>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {MESS_NOTIFICATIONS.map((n) => (
                <div key={n.id} className="p-3.5 flex items-start gap-2.5">
                  {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />}
                  <div className={n.read ? "pl-3.5" : ""}>
                    <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
                    <p className="text-[11px] text-slate-400">{n.body} · {n.time}</p>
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

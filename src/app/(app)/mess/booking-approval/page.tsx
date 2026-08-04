"use client";

import { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Coffee,
  Sun,
  Moon,
  ShieldCheck,
  AlertTriangle,
  Filter,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { BOOKING_APPROVALS, type BookingApproval } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

const MEAL_ICONS: Record<MealCategory, React.ElementType> = { Breakfast: Coffee, Lunch: Sun, Snacks: Coffee, Dinner: Moon };

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 border-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300 border-red-200",
};

const TYPE_BADGES: Record<string, string> = {
  "Pre-Booking": "bg-blue-100 text-blue-700 border-blue-200",
  "Extra Meal": "bg-amber-100 text-amber-700 border-amber-200",
  "Guest Meal": "bg-purple-100 text-purple-700 border-purple-200",
  "Packed Meal": "bg-emerald-100 text-emerald-700 border-emerald-200",
  "Special Diet": "bg-rose-100 text-rose-700 border-rose-200",
};

export default function BookingApprovalPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [approvals, setApprovals] = useState(BOOKING_APPROVALS);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const filtered = useMemo(() =>
    approvals.filter(a =>
      (a.residentName.toLowerCase().includes(search.toLowerCase()) || a.type.toLowerCase().includes(search.toLowerCase())) &&
      (typeFilter === "All" || a.type === typeFilter) &&
      (statusFilter === "All" || a.status === statusFilter)
    ), [search, typeFilter, statusFilter, approvals]);

  const stats = useMemo(() => ({
    total: approvals.length,
    pending: approvals.filter(a => a.status === "Pending").length,
    approved: approvals.filter(a => a.status === "Approved").length,
    rejected: approvals.filter(a => a.status === "Rejected").length,
    pendingAmount: approvals.filter(a => a.status === "Pending").reduce((s, a) => s + a.amount, 0),
  }), [approvals]);

  const handleAction = (id: string, action: "Approved" | "Rejected") => {
    setApprovals(approvals.map(a =>
      a.id === id ? { ...a, status: action, processedAt: new Date().toISOString().split("T")[0], processedBy: "Mess Manager" } : a
    ));
    showToast(`Booking ${action.toLowerCase()}`, true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Booking Approval" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Requests" value={String(stats.total)} delta="All" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(stats.pending)} delta={`₹${stats.pendingAmount} pending`} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Approved" value={String(stats.approved)} delta="Processed" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Rejected" value={String(stats.rejected)} delta="Declined" deltaTone="down" />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <label className="relative">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </label>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
          <option value="All">All Types</option>
          <option value="Pre-Booking">Pre-Booking</option>
          <option value="Extra Meal">Extra Meal</option>
          <option value="Guest Meal">Guest Meal</option>
          <option value="Packed Meal">Packed Meal</option>
          <option value="Special Diet">Special Diet</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
          <option value="All">All Status</option>
          <option value="Pending">Pending</option><option value="Approved">Approved</option><option value="Rejected">Rejected</option>
        </select>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Meal</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Notes</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(a => {
                const Icon = MEAL_ICONS[a.mealCategory];
                return (
                  <tr key={a.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {a.residentName.split(" ").map(p => p[0]).join("")}
                        </span>
                        <div><p className="font-semibold text-slate-700 dark:text-slate-100">{a.residentName}</p><p className="text-[11px] text-slate-400">{a.roomNo}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${TYPE_BADGES[a.type]}`}>{a.type}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200"><Icon size={12} />{a.mealCategory}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{a.date}</td>
                    <td className="px-4 py-3 font-semibold">{a.amount > 0 ? `₹${a.amount}` : "—"}</td>
                    <td className="px-4 py-3 max-w-[150px]"><p className="truncate text-slate-500 italic">{a.notes || "—"}</p></td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_STYLES[a.status]}`}>
                        {a.status === "Approved" ? <CheckCircle2 size={12} /> : a.status === "Pending" ? <Clock size={12} /> : <XCircle size={12} />}{a.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {a.status === "Pending" && (
                        <div className="flex gap-1">
                          <button onClick={() => handleAction(a.id, "Approved")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50" title="Approve">
                            <CheckCircle2 size={14} className="text-emerald-600" />
                          </button>
                          <button onClick={() => handleAction(a.id, "Rejected")} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50" title="Reject">
                            <XCircle size={14} className="text-red-500" />
                          </button>
                        </div>
                      )}
                      {a.status !== "Pending" && a.processedBy && (
                        <span className="text-[11px] text-slate-400">{a.processedBy}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No approval requests found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

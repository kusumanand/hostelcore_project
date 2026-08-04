"use client";

import { useState, useMemo } from "react";
import {
  Search,
  XCircle,
  CheckCircle2,
  Clock,
  Coffee,
  Sun,
  Moon,
  AlertTriangle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { MEAL_CANCELLATIONS, type MealCancellation } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

const MEAL_ICONS: Record<MealCategory, React.ElementType> = { Breakfast: Coffee, Lunch: Sun, Snacks: Coffee, Dinner: Moon };

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 border-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  Rejected: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300 border-red-200",
};

export default function MealCancellationPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [mealFilter, setMealFilter] = useState<MealCategory | "All">("All");
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [cancellations, setCancellations] = useState(MEAL_CANCELLATIONS);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const filtered = useMemo(() =>
    cancellations.filter(c =>
      (c.residentName.toLowerCase().includes(search.toLowerCase()) || c.reason.toLowerCase().includes(search.toLowerCase())) &&
      (mealFilter === "All" || c.mealCategory === mealFilter) &&
      (statusFilter === "All" || c.status === statusFilter)
    ), [search, mealFilter, statusFilter, cancellations]);

  const stats = useMemo(() => ({
    total: cancellations.length,
    pending: cancellations.filter(c => c.status === "Pending").length,
    approved: cancellations.filter(c => c.status === "Approved").length,
    rejected: cancellations.filter(c => c.status === "Rejected").length,
  }), [cancellations]);

  const handleAction = (id: string, action: "Approved" | "Rejected") => {
    setCancellations(cancellations.map(c =>
      c.id === id ? { ...c, status: action, processedAt: new Date().toISOString().split("T")[0], processedBy: "Mess Manager" } : c
    ));
    showToast(`Cancellation ${action.toLowerCase()} successfully`, action === "Approved");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Meal Cancellation" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Cancellations" value={String(stats.total)} delta="All requests" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(stats.pending)} delta="Awaiting approval" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Approved" value={String(stats.approved)} delta="Processed" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Rejected" value={String(stats.rejected)} delta="Declined" deltaTone="down" />
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <label className="relative">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or reason..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </label>
        <select value={mealFilter} onChange={e => setMealFilter(e.target.value as MealCategory | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
          <option value="All">All Meals</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Snacks">Snacks</option>
          <option value="Dinner">Dinner</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Meal</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Requested</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(c => {
                const Icon = MEAL_ICONS[c.mealCategory];
                return (
                  <tr key={c.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {c.residentName.split(" ").map(p => p[0]).join("")}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{c.residentName}</p>
                          <p className="text-[11px] text-slate-400">{c.roomNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200">
                        <Icon size={12} />{c.mealCategory}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{c.date}</td>
                    <td className="px-4 py-3 max-w-[200px]">
                      <p className="truncate text-slate-600 dark:text-slate-300">{c.reason}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-700 dark:text-slate-200">{c.requestedAt}</p>
                      {c.processedBy && <p className="text-[11px] text-slate-400">by {c.processedBy}</p>}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_STYLES[c.status]}`}>
                        {c.status === "Approved" ? <CheckCircle2 size={12} /> : c.status === "Pending" ? <Clock size={12} /> : <XCircle size={12} />}
                        {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {c.status === "Pending" && (
                        <div className="flex gap-1">
                          <button onClick={() => handleAction(c.id, "Approved")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 transition" title="Approve">
                            <CheckCircle2 size={14} className="text-emerald-600" />
                          </button>
                          <button onClick={() => handleAction(c.id, "Rejected")} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50 transition" title="Reject">
                            <XCircle size={14} className="text-red-500" />
                          </button>
                        </div>
                      )}
                      {c.status !== "Pending" && c.processedBy && (
                        <span className="text-[11px] text-slate-400">{c.processedBy}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No cancellation requests found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}


"use client";

import { useState, useMemo } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ShieldAlert,
  AlertTriangle,
  Plus,
  X,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { MEAL_EXEMPTIONS, getAllResidents, type MealExemption } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

const STATUS_STYLES: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  Expired: "bg-slate-50 text-slate-500 dark:bg-slate-500/10 dark:text-slate-300 border-slate-200",
  Revoked: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300 border-red-200",
};

const MEAL_LABELS: Record<string, string> = { Breakfast: "B", Lunch: "L", Snacks: "S", Dinner: "D" };

export default function MealExemptionPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [exemptions, setExemptions] = useState(MEAL_EXEMPTIONS);

  const [formResident, setFormResident] = useState("");
  const [formReason, setFormReason] = useState("");
  const [formStart, setFormStart] = useState(new Date().toISOString().split("T")[0]);
  const [formEnd, setFormEnd] = useState("");
  const [formMeals, setFormMeals] = useState<MealCategory[]>(["Breakfast", "Lunch", "Dinner"]);
  const [formNotes, setFormNotes] = useState("");

  const residents = getAllResidents();

  const filtered = useMemo(() =>
    exemptions.filter(e =>
      (e.residentName.toLowerCase().includes(search.toLowerCase()) || e.reason.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter === "All" || e.status === statusFilter)
    ), [search, statusFilter, exemptions]);

  const stats = useMemo(() => ({
    total: exemptions.length,
    active: exemptions.filter(e => e.status === "Active").length,
    expired: exemptions.filter(e => e.status === "Expired").length,
  }), [exemptions]);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const toggleMeal = (meal: MealCategory) => {
    setFormMeals(prev => prev.includes(meal) ? prev.filter(m => m !== meal) : [...prev, meal]);
  };

  const handleSubmit = () => {
    if (!formResident || !formReason) { showToast("Please fill required fields", false); return; }
    const resident = residents.find(r => r.id === formResident)!;
    const newEx: MealExemption = {
      id: `ME-${String(exemptions.length + 1).padStart(3, "0")}`,
      residentId: formResident,
      residentName: resident.name,
      roomNo: resident.room,
      reason: formReason,
      startDate: formStart,
      endDate: formEnd || formStart,
      applicableMeals: formMeals,
      status: "Active",
      approvedBy: "Mess Manager",
      approvedAt: new Date().toISOString().split("T")[0],
      notes: formNotes,
    };
    setExemptions([newEx, ...exemptions]);
    showToast("Exemption created successfully", true);
    setShowModal(false);
    setFormResident(""); setFormReason(""); setFormEnd(""); setFormNotes("");
    setFormMeals(["Breakfast", "Lunch", "Dinner"]);
  };

  const handleRevoke = (id: string) => {
    setExemptions(exemptions.map(e => e.id === id ? { ...e, status: "Revoked" as const } : e));
    showToast("Exemption revoked", true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Meal Exemption" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ShieldAlert size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Exemptions" value={String(stats.total)} delta="All exemptions" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Active" value={String(stats.active)} delta="Currently valid" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#6B7280" iconBg="#F3F4F6" label="Expired" value={String(stats.expired)} delta="Past exemptions" deltaTone="neutral" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="Active">Active</option><option value="Expired">Expired</option><option value="Revoked">Revoked</option>
          </select>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[13px] font-semibold">
          <Plus size={16} />New Exemption
        </button>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Applied To</th>
                <th className="px-4 py-3 font-semibold">Approved By</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(e => (
                <tr key={e.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {e.residentName.split(" ").map(p => p[0]).join("")}
                      </span>
                      <div><p className="font-semibold text-slate-700 dark:text-slate-100">{e.residentName}</p><p className="text-[11px] text-slate-400">{e.roomNo}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 max-w-[200px]"><p className="truncate">{e.reason}</p></td>
                  <td className="px-4 py-3"><p className="text-[11px] text-slate-400">{e.startDate} to {e.endDate}</p></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {e.applicableMeals.map(m => (
                        <span key={m} className="inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-semibold bg-gold/20 text-gold-dark">{MEAL_LABELS[m]}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-700 dark:text-slate-200">{e.approvedBy}</p>
                    <p className="text-[11px] text-slate-400">{e.approvedAt}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_STYLES[e.status]}`}>
                      {e.status === "Active" ? <CheckCircle2 size={12} /> : e.status === "Expired" ? <Clock size={12} /> : <XCircle size={12} />}{e.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {e.status === "Active" && (
                      <button onClick={() => handleRevoke(e.id)} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50" title="Revoke">
                        <XCircle size={14} className="text-red-500" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No exemptions found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-xl w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div><h2 className="text-[15px] font-bold text-slate-800 dark:text-white">New Meal Exemption</h2><p className="text-[12px] text-slate-500 mt-0.5">Create a meal exemption for a resident</p></div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100"><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Resident</label>
                <select value={formResident} onChange={e => setFormResident(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="">Select Resident</option>
                  {residents.map(r => <option key={r.id} value={r.id}>{r.name} ({r.room})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Reason</label>
                <textarea value={formReason} onChange={e => setFormReason(e.target.value)} placeholder="Reason for exemption..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold min-h-[60px]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Start Date</label>
                  <input type="date" value={formStart} onChange={e => setFormStart(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">End Date</label>
                  <input type="date" value={formEnd} onChange={e => setFormEnd(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Applicable Meals</label>
                <div className="flex gap-2">
                  {(["Breakfast", "Lunch", "Snacks", "Dinner"] as MealCategory[]).map(m => (
                    <button key={m} onClick={() => toggleMeal(m)} className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition ${formMeals.includes(m) ? "bg-gold/20 border-gold text-gold-dark" : "bg-slate-50 border-slate-200 text-slate-500"}`}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Notes (optional)</label>
                <textarea value={formNotes} onChange={e => setFormNotes(e.target.value)} placeholder="Additional notes..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold min-h-[60px]" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[12px] font-semibold">Create Exemption</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

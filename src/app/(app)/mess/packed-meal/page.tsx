"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  X,
  CheckCircle2,
  XCircle,
  Clock,
  Coffee,
  Sun,
  Moon,
  Package,
  ShoppingBag,
  Timer,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { PACKED_MEAL_REQUESTS, getAllResidents, type PackedMealRequest } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

const MEAL_ICONS: Record<MealCategory, React.ElementType> = { Breakfast: Coffee, Lunch: Sun, Snacks: Coffee, Dinner: Moon };

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 border-amber-200",
  Ready: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  "Picked Up": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 border-blue-200",
  Cancelled: "bg-slate-50 text-slate-500 dark:bg-slate-500/10 dark:text-slate-300 border-slate-200",
};

export default function PackedMealPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [mealFilter, setMealFilter] = useState<MealCategory | "All">("All");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [requests, setRequests] = useState(PACKED_MEAL_REQUESTS);

  const [formResident, setFormResident] = useState("");
  const [formMeal, setFormMeal] = useState<MealCategory>("Lunch");
  const [formDate, setFormDate] = useState(new Date().toISOString().split("T")[0]);
  const [formPickup, setFormPickup] = useState("12:30");
  const [formQuantity, setFormQuantity] = useState(1);
  const [formNotes, setFormNotes] = useState("");

  const residents = getAllResidents();

  const filtered = useMemo(() =>
    requests.filter(r =>
      (r.residentName.toLowerCase().includes(search.toLowerCase()) || r.roomNo.toLowerCase().includes(search.toLowerCase())) &&
      (mealFilter === "All" || r.mealCategory === mealFilter) &&
      (statusFilter === "All" || r.status === statusFilter)
    ), [search, mealFilter, statusFilter, requests]);

  const stats = useMemo(() => ({
    total: requests.length,
    pending: requests.filter(r => r.status === "Pending").length,
    ready: requests.filter(r => r.status === "Ready").length,
    pickedUp: requests.filter(r => r.status === "Picked Up").length,
  }), [requests]);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const handleSubmit = () => {
    if (!formResident) { showToast("Please select a resident", false); return; }
    const resident = residents.find(r => r.id === formResident)!;
    const newReq: PackedMealRequest = {
      id: `PMR-${String(requests.length + 1).padStart(3, "0")}`,
      residentId: formResident,
      residentName: resident.name,
      roomNo: resident.room,
      mealCategory: formMeal,
      date: formDate,
      pickupTime: formPickup,
      quantity: formQuantity,
      notes: formNotes,
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setRequests([newReq, ...requests]);
    showToast(`Packed meal request created for ${resident.name}`, true);
    setShowModal(false);
    setFormResident("");
    setFormNotes("");
  };

  const handleStatus = (id: string, status: PackedMealRequest["status"]) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Status updated to ${status}`, true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Packed Meal" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ShoppingBag size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Total Requests" value={String(stats.total)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(stats.pending)} delta="To prepare" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Ready" value={String(stats.ready)} delta="For pickup" deltaTone="up" />
        <StatCard icon={<Package size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Picked Up" value={String(stats.pickedUp)} delta="Completed" deltaTone="neutral" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={mealFilter} onChange={e => setMealFilter(e.target.value as MealCategory | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Meals</option>
            <option value="Breakfast">Breakfast</option><option value="Lunch">Lunch</option>
            <option value="Snacks">Snacks</option><option value="Dinner">Dinner</option>
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="Pending">Pending</option><option value="Ready">Ready</option>
            <option value="Picked Up">Picked Up</option><option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[13px] font-semibold">
          <Plus size={16} />New Packed Meal
        </button>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Meal</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Pickup</th>
                <th className="px-4 py-3 font-semibold">Qty</th>
                <th className="px-4 py-3 font-semibold">Notes</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(r => {
                const Icon = MEAL_ICONS[r.mealCategory];
                return (
                  <tr key={r.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {r.residentName.split(" ").map(p => p[0]).join("")}
                        </span>
                        <div><p className="font-semibold text-slate-700 dark:text-slate-100">{r.residentName}</p><p className="text-[11px] text-slate-400">{r.roomNo}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200"><Icon size={12} />{r.mealCategory}</span></td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{r.date}</td>
                    <td className="px-4 py-3"><span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200"><Timer size={12} />{r.pickupTime}</span></td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">x{r.quantity}</td>
                    <td className="px-4 py-3 max-w-[150px]"><p className="truncate text-slate-500 italic">{r.notes || "—"}</p></td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_STYLES[r.status]}`}>
                        {r.status === "Picked Up" ? <Package size={12} /> : r.status === "Ready" ? <CheckCircle2 size={12} /> : r.status === "Pending" ? <Clock size={12} /> : <XCircle size={12} />}{r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {r.status === "Pending" && <button onClick={() => handleStatus(r.id, "Ready")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50"><CheckCircle2 size={14} className="text-emerald-600" /></button>}
                        {r.status === "Ready" && <button onClick={() => handleStatus(r.id, "Picked Up")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50"><Package size={14} className="text-blue-600" /></button>}
                        {(r.status === "Pending" || r.status === "Ready") && <button onClick={() => handleStatus(r.id, "Cancelled")} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100"><XCircle size={14} className="text-slate-500" /></button>}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No packed meal requests found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-xl w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <h2 className="text-[15px] font-bold text-slate-800 dark:text-white">Packed Meal Request</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">Request a meal for takeaway</p>
              </div>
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Meal</label>
                  <select value={formMeal} onChange={e => setFormMeal(e.target.value as MealCategory)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="Breakfast">Breakfast</option><option value="Lunch">Lunch</option><option value="Snacks">Snacks</option><option value="Dinner">Dinner</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Date</label>
                  <input type="date" value={formDate} onChange={e => setFormDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Pickup Time</label>
                  <input type="time" value={formPickup} onChange={e => setFormPickup(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Quantity</label>
                  <input type="number" min={1} max={10} value={formQuantity} onChange={e => setFormQuantity(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Notes</label>
                <textarea value={formNotes} onChange={e => setFormNotes(e.target.value)} placeholder="Optional notes..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold min-h-[60px]" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[12px] font-semibold">Create Request</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

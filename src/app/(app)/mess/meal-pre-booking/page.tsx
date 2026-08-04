"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  Search,
  Plus,
  X,
  CheckCircle2,
  XCircle,
  Clock,
  Coffee,
  Sun,
  Moon,
  Users,
  UtensilsCrossed,
  Filter,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { MEAL_PRE_BOOKINGS, getAllResidents, type MealPreBooking } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

const MEAL_ICONS: Record<MealCategory, React.ElementType> = { Breakfast: Coffee, Lunch: Sun, Snacks: Coffee, Dinner: Moon };
const STATUS_COLORS: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  Completed: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 border-blue-200",
  Cancelled: "bg-slate-50 text-slate-500 dark:bg-slate-500/10 dark:text-slate-300 border-slate-200",
};

export default function MealPreBookingPage() {
  const [search, setSearch] = useState("");
  const [mealFilter, setMealFilter] = useState<MealCategory | "All">("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [bookings, setBookings] = useState(MEAL_PRE_BOOKINGS);

  // Form state
  const [formResident, setFormResident] = useState("");
  const [formMeal, setFormMeal] = useState<MealCategory>("Breakfast");
  const [formDate, setFormDate] = useState(new Date().toISOString().split("T")[0]);
  const [formNotes, setFormNotes] = useState("");

  const residents = getAllResidents();

  const filtered = useMemo(() =>
    bookings.filter(b =>
      (b.residentName.toLowerCase().includes(search.toLowerCase()) || b.roomNo.toLowerCase().includes(search.toLowerCase())) &&
      (mealFilter === "All" || b.mealCategory === mealFilter) &&
      (statusFilter === "All" || b.status === statusFilter)
    ), [search, mealFilter, statusFilter, bookings]);

  const stats = useMemo(() => ({
    total: bookings.length,
    active: bookings.filter(b => b.status === "Active").length,
    completed: bookings.filter(b => b.status === "Completed").length,
    cancelled: bookings.filter(b => b.status === "Cancelled").length,
  }), [bookings]);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const handleSubmit = () => {
    if (!formResident) { showToast("Please select a resident", false); return; }
    const resident = residents.find(r => r.id === formResident)!;
    const newBooking: MealPreBooking = {
      id: `MPB-${String(bookings.length + 1).padStart(3, "0")}`,
      residentId: formResident,
      residentName: resident.name,
      roomNo: resident.room,
      mealCategory: formMeal,
      date: formDate,
      startDate: formDate,
      endDate: formDate,
      status: "Active",
      notes: formNotes,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setBookings([newBooking, ...bookings]);
    showToast(`Pre-booking for ${resident.name} - ${formMeal} created`, true);
    setShowModal(false);
    setFormResident("");
    setFormNotes("");
  };

  const handleCancel = (id: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: "Cancelled" as const } : b));
    showToast("Pre-booking cancelled", true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Meal Pre-Booking" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Calendar size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Pre-Bookings" value={String(stats.total)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Active" value={String(stats.active)} delta="Currently active" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Completed" value={String(stats.completed)} delta="Finished" deltaTone="neutral" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Cancelled" value={String(stats.cancelled)} delta="Cancelled" deltaTone="down" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or room..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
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
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[13px] font-semibold">
          <Plus size={16} />New Pre-Booking
        </button>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Meal</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Notes</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(b => {
                const Icon = MEAL_ICONS[b.mealCategory];
                return (
                  <tr key={b.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {b.residentName.split(" ").map(p => p[0]).join("")}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{b.residentName}</p>
                          <p className="text-[11px] text-slate-400">{b.roomNo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200">
                        <Icon size={12} />{b.mealCategory}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-700 dark:text-slate-200">{b.date}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[11px] text-slate-400">{b.startDate} to {b.endDate}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-500 italic">{b.notes || "—"}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_COLORS[b.status]}`}>
                        {b.status === "Active" ? <CheckCircle2 size={12} /> : b.status === "Completed" ? <Clock size={12} /> : <XCircle size={12} />}
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {b.status === "Active" && (
                        <button onClick={() => handleCancel(b.id)} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50 transition" title="Cancel">
                          <XCircle size={14} className="text-red-500" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No pre-bookings found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-xl w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <h2 className="text-[15px] font-bold text-slate-800 dark:text-white">New Pre-Booking</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">Advance meal booking</p>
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
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Dinner">Dinner</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Date</label>
                  <input type="date" value={formDate} onChange={e => setFormDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Notes</label>
                <textarea value={formNotes} onChange={e => setFormNotes(e.target.value)} placeholder="Optional notes..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold min-h-[60px]" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[12px] font-semibold">Confirm Booking</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


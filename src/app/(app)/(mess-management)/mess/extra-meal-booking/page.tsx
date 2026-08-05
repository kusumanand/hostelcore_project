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
  UtensilsCrossed,
  DollarSign,
  PlusCircle,
  AlertTriangle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { getAllResidents } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

type ExtraMealStatus = "Confirmed" | "Pending" | "Cancelled";

interface ExtraMealBooking {
  id: string;
  residentId: string;
  residentName: string;
  roomNo: string;
  mealCategory: MealCategory;
  date: string;
  quantity: number;
  amount: number;
  status: ExtraMealStatus;
  notes?: string;
  createdAt: string;
}

const initialBookings: ExtraMealBooking[] = [
  { id: "EMB-001", residentId: "RST-1001", residentName: "Amit Sharma", roomNo: "A-101", mealCategory: "Lunch", date: "2026-07-22", quantity: 1, amount: 60, status: "Confirmed", notes: "Extra portion - guest staying", createdAt: "2026-07-22" },
  { id: "EMB-002", residentId: "RST-1003", residentName: "Rahul Verma", roomNo: "C-302", mealCategory: "Dinner", date: "2026-07-22", quantity: 2, amount: 140, status: "Pending", notes: "Double portion", createdAt: "2026-07-22" },
  { id: "EMB-003", residentId: "RST-1002", residentName: "Sneha Patel", roomNo: "B-204", mealCategory: "Breakfast", date: "2026-07-23", quantity: 1, amount: 40, status: "Confirmed", notes: "", createdAt: "2026-07-22" },
  { id: "EMB-004", residentId: "RST-1005", residentName: "Vikram Joshi", roomNo: "B-206", mealCategory: "Snacks", date: "2026-07-23", quantity: 1, amount: 25, status: "Cancelled", notes: "Cancelled - not needed", createdAt: "2026-07-22" },
];

const MEAL_ICONS: Record<MealCategory, React.ElementType> = { Breakfast: Coffee, Lunch: Sun, Snacks: Coffee, Dinner: Moon };
const EXTRA_PRICES: Record<MealCategory, number> = { Breakfast: 40, Lunch: 60, Snacks: 25, Dinner: 70 };
const MEAL_TIMES: Record<MealCategory, string> = { Breakfast: "07:00-09:00", Lunch: "12:00-14:00", Snacks: "16:00-17:00", Dinner: "19:00-21:00" };

const STATUS_STYLES: Record<string, string> = {
  Confirmed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 border-amber-200",
  Cancelled: "bg-slate-50 text-slate-500 dark:bg-slate-500/10 dark:text-slate-300 border-slate-200",
};

export default function ExtraMealBookingPage() {
  const [search, setSearch] = useState("");
  const [mealFilter, setMealFilter] = useState<MealCategory | "All">("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [bookings, setBookings] = useState(initialBookings);

  const [formResident, setFormResident] = useState("");
  const [formMeal, setFormMeal] = useState<MealCategory>("Lunch");
  const [formDate, setFormDate] = useState(new Date().toISOString().split("T")[0]);
  const [formQuantity, setFormQuantity] = useState(1);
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
    confirmed: bookings.filter(b => b.status === "Confirmed").length,
    pending: bookings.filter(b => b.status === "Pending").length,
    revenue: bookings.filter(b => b.status === "Confirmed").reduce((s, b) => s + b.amount, 0),
    totalExtras: bookings.filter(b => b.status !== "Cancelled").reduce((s, b) => s + b.quantity, 0),
  }), [bookings]);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const handleSubmit = () => {
    if (!formResident) { showToast("Please select a resident", false); return; }
    const resident = residents.find(r => r.id === formResident)!;
    const amount = EXTRA_PRICES[formMeal] * formQuantity;
    const newBooking: ExtraMealBooking = {
      id: `EMB-${String(bookings.length + 1).padStart(3, "0")}`,
      residentId: formResident,
      residentName: resident.name,
      roomNo: resident.room,
      mealCategory: formMeal,
      date: formDate,
      quantity: formQuantity,
      amount,
      status: "Pending",
      notes: formNotes,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setBookings([newBooking, ...bookings]);
    showToast(`Extra meal booked for ${resident.name}`, true);
    setShowModal(false);
    setFormResident("");
    setFormQuantity(1);
    setFormNotes("");
  };

  const handleStatus = (id: string, status: ExtraMealStatus) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status } : b));
    showToast(`Booking ${status.toLowerCase()}`, true);
  };

  const price = EXTRA_PRICES[formMeal] * formQuantity;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Extra Meal Booking" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<PlusCircle size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Extra Meals" value={String(stats.total)} delta="All requests" deltaTone="neutral" />
        <StatCard icon={<UtensilsCrossed size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Portions" value={String(stats.totalExtras)} delta="Extra servings" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Confirmed" value={String(stats.confirmed)} delta="Approved" deltaTone="up" />
        <StatCard icon={<DollarSign size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Revenue" value={`₹${stats.revenue}`} delta="From extra meals" deltaTone="neutral" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or room..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={mealFilter} onChange={e => setMealFilter(e.target.value as MealCategory | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Meals</option>
            <option value="Breakfast">Breakfast</option><option value="Lunch">Lunch</option>
            <option value="Snacks">Snacks</option><option value="Dinner">Dinner</option>
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="Confirmed">Confirmed</option><option value="Pending">Pending</option><option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[13px] font-semibold">
          <Plus size={16} />New Extra Meal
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
                <th className="px-4 py-3 font-semibold">Qty</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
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
                        <div><p className="font-semibold text-slate-700 dark:text-slate-100">{b.residentName}</p><p className="text-[11px] text-slate-400">{b.roomNo}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200"><Icon size={12} />{b.mealCategory}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{b.date}</td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">x{b.quantity}</td>
                    <td className="px-4 py-3 font-semibold">₹{b.amount}</td>
                    <td className="px-4 py-3 max-w-[150px]"><p className="truncate text-slate-500 italic">{b.notes || "—"}</p></td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_STYLES[b.status]}`}>
                        {b.status === "Confirmed" ? <CheckCircle2 size={12} /> : b.status === "Pending" ? <Clock size={12} /> : <XCircle size={12} />}{b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {b.status === "Pending" && (
                          <>
                            <button onClick={() => handleStatus(b.id, "Confirmed")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                            <button onClick={() => handleStatus(b.id, "Cancelled")} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50"><XCircle size={14} className="text-red-500" /></button>
                          </>
                        )}
                        {b.status === "Confirmed" && (
                          <button onClick={() => handleStatus(b.id, "Cancelled")} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100" title="Cancel">
                            <XCircle size={14} className="text-slate-500" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No extra meal bookings found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* New Extra Meal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-xl w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <h2 className="text-[15px] font-bold text-slate-800 dark:text-white">New Extra Meal Booking</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">Additional meal for a resident</p>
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
                    {(["Breakfast", "Lunch", "Snacks", "Dinner"] as MealCategory[]).map(m => (
                      <option key={m} value={m}>{m} ({MEAL_TIMES[m]})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Date</label>
                  <input type="date" value={formDate} onChange={e => setFormDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Quantity</label>
                <input type="number" min={1} max={10} value={formQuantity} onChange={e => setFormQuantity(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                <p className="text-[13px] font-semibold text-amber-700">Price: ₹{price}</p>
                <p className="text-[11px] text-amber-600 mt-0.5">₹{EXTRA_PRICES[formMeal]}/portion x {formQuantity} portion(s)</p>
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

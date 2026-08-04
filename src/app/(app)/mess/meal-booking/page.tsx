"use client";

import { useState } from "react";
import { Calendar, Clock, UtensilsCrossed, Search, Plus, X, CheckCircle2, XCircle, Users, Coffee, Sun, Moon } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type MealType = "Breakfast" | "Lunch" | "Snacks" | "Dinner";
type BookingType = "Pre-Booking" | "Extra Meal" | "Guest Meal";
type BookingStatus = "Confirmed" | "Pending" | "Cancelled";

interface MealBooking {
  id: string;
  type: BookingType;
  mealType: MealType;
  residentName: string;
  residentId: string;
  date: string;
  time: string;
  guests?: number;
  guestName?: string;
  status: BookingStatus;
  amount: number;
  notes?: string;
}

const BOOKINGS: MealBooking[] = [
  { id: "MB-001", type: "Pre-Booking", mealType: "Breakfast", residentName: "Aarav Patel", residentId: "RES-001", date: "2026-07-22", time: "07:30", status: "Confirmed", amount: 0 },
  { id: "MB-002", type: "Pre-Booking", mealType: "Lunch", residentName: "Aarav Patel", residentId: "RES-001", date: "2026-07-22", time: "12:30", status: "Confirmed", amount: 0 },
  { id: "MB-003", type: "Pre-Booking", mealType: "Dinner", residentName: "Ishita Sharma", residentId: "RES-002", date: "2026-07-22", time: "19:30", status: "Confirmed", amount: 0 },
  { id: "MB-004", type: "Extra Meal", mealType: "Lunch", residentName: "Rohit Singh", residentId: "RES-003", date: "2026-07-22", time: "13:00", status: "Pending", amount: 50, notes: "Extra portion" },
  { id: "MB-005", type: "Guest Meal", mealType: "Dinner", residentName: "Neha Gupta", residentId: "RES-004", date: "2026-07-22", time: "20:00", status: "Confirmed", amount: 120, guests: 2, guestName: "Family visit" },
  { id: "MB-006", type: "Extra Meal", mealType: "Snacks", residentName: "Vikram Joshi", residentId: "RES-005", date: "2026-07-23", time: "16:00", status: "Confirmed", amount: 30 },
];

const RESIDENTS = [
  { id: "RES-001", name: "Aarav Patel", room: "A-101" },
  { id: "RES-002", name: "Ishita Sharma", room: "A-102" },
  { id: "RES-003", name: "Rohit Singh", room: "B-201" },
  { id: "RES-004", name: "Neha Gupta", room: "B-202" },
  { id: "RES-005", name: "Vikram Joshi", room: "C-301" },
  { id: "RES-006", name: "Priya Mehta", room: "C-302" },
];

const MEAL_TIMES: Record<MealType, string> = { Breakfast: "07:00-09:00", Lunch: "12:00-14:00", Snacks: "16:00-17:00", Dinner: "19:00-21:00" };
const EXTRA_PRICES: Record<MealType, number> = { Breakfast: 40, Lunch: 60, Snacks: 25, Dinner: 70 };
const GUEST_PRICES: Record<MealType, number> = { Breakfast: 60, Lunch: 100, Snacks: 40, Dinner: 120 };
const MEAL_ICONS: Record<MealType, React.ElementType> = { Breakfast: Coffee, Lunch: Sun, Snacks: Coffee, Dinner: Moon };

export default function MealBookingPage() {
  const [tab, setTab] = useState<BookingType>("Pre-Booking");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [mealFilter, setMealFilter] = useState<MealType | "All">("All");
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "All">("All");
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [formType, setFormType] = useState<BookingType>("Pre-Booking");
  const [formMeal, setFormMeal] = useState<MealType>("Breakfast");
  const [formResident, setFormResident] = useState("");
  const [formDate, setFormDate] = useState(new Date().toISOString().split("T")[0]);
  const [formGuests, setFormGuests] = useState(1);
  const [formGuestName, setFormGuestName] = useState("");
  const [formNotes, setFormNotes] = useState("");

  const filtered = BOOKINGS.filter(b =>
    b.type === tab &&
    (b.residentName.toLowerCase() + " " + b.residentId + " " + b.mealType).toLowerCase().includes(search.toLowerCase()) &&
    (mealFilter === "All" || b.mealType === mealFilter) &&
    (statusFilter === "All" || b.status === statusFilter)
  );

  const counts = {
    pre: BOOKINGS.filter(b => b.type === "Pre-Booking").length,
    extra: BOOKINGS.filter(b => b.type === "Extra Meal").length,
    guest: BOOKINGS.filter(b => b.type === "Guest Meal").length,
    rev: BOOKINGS.filter(b => b.status === "Confirmed").reduce((s, b) => s + b.amount, 0),
  };

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const handleBook = () => {
    if (!formResident) { showToast("Select a resident", false); return; }
    showToast(formType + " booked successfully!", true);
    setShowModal(false);
    setFormResident("");
    setFormGuestName("");
    setFormGuests(1);
    setFormNotes("");
  };

  const price = formType === "Extra Meal" ? EXTRA_PRICES[formMeal] : formType === "Guest Meal" ? GUEST_PRICES[formMeal] * formGuests : 0;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Meal Booking" />
      {toast.show && (
        <div className={"fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium " + (toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700")}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Calendar size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Pre-Bookings" value={String(counts.pre)} delta="Upcoming" deltaTone="neutral" />
        <StatCard icon={<Plus size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Extra Meals" value={String(counts.extra)} delta="Additional" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Guest Meals" value={String(counts.guest)} delta="Visitors" deltaTone="neutral" />
        <StatCard icon={<UtensilsCrossed size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Revenue" value={`\u20B9${counts.rev}`} delta="From extras" deltaTone="up" />
      </div>
      <div className="border-b border-slate-100 dark:border-navy-700/60">
        <div className="flex gap-1">
          {(["Pre-Booking", "Extra Meal", "Guest Meal"] as BookingType[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={"px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors " + (tab === t ? "border-gold text-gold" : "border-transparent text-slate-600 dark:text-slate-400")}>{t}</button>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={mealFilter} onChange={e => setMealFilter(e.target.value as MealType | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Meals</option><option value="Breakfast">Breakfast</option><option value="Lunch">Lunch</option><option value="Snacks">Snacks</option><option value="Dinner">Dinner</option>
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as BookingStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All</option><option value="Confirmed">Confirmed</option><option value="Pending">Pending</option><option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <button onClick={() => { setFormType(tab); setShowModal(true); }} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[13px] font-semibold"><Plus size={16} />New {tab}</button>
      </div>
      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th><th className="px-4 py-3 font-semibold">Meal</th><th className="px-4 py-3 font-semibold">Date & Time</th><th className="px-4 py-3 font-semibold">Details</th><th className="px-4 py-3 font-semibold">Amount</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(b => {
                const Icon = MEAL_ICONS[b.mealType];
                return (
                  <tr key={b.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">{b.residentName.split(" ").map(p => p[0]).join("")}</span>
                        <div><p className="font-semibold text-slate-700 dark:text-slate-100">{b.residentName}</p><p className="text-[11px] text-slate-400">{b.residentId}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-amber-100 text-amber-700 border-amber-200"><Icon size={12} />{b.mealType}</span></td>
                    <td className="px-4 py-3"><p className="text-slate-700 dark:text-slate-200">{b.date}</p><p className="text-[11px] text-slate-400">{b.time}</p></td>
                    <td className="px-4 py-3">
                      {b.type === "Guest Meal" && b.guestName && <p>Guest: {b.guestName}</p>}
                      {b.type === "Guest Meal" && b.guests && <p className="text-[11px] text-slate-400">{b.guests} guest(s)</p>}
                      {b.type === "Extra Meal" && b.notes && <p>{b.notes}</p>}
                      {b.type === "Pre-Booking" && <p className="text-slate-400 italic">Regular meal</p>}
                    </td>
                    <td className="px-4 py-3">{b.amount > 0 ? <span className="font-semibold">₹{b.amount}</span> : <span className="text-slate-400">—</span>}</td>
                    <td className="px-4 py-3">
                      <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + (b.status === "Confirmed" ? "bg-emerald-50 text-emerald-700" : b.status === "Pending" ? "bg-amber-50 text-amber-700" : "bg-slate-50 text-slate-500")}>
                        {b.status === "Confirmed" ? <CheckCircle2 size={12} /> : b.status === "Pending" ? <Clock size={12} /> : <XCircle size={12} />}{b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {b.status === "Pending" && (
                        <div className="flex gap-1">
                          <button className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                          <button className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50"><XCircle size={14} className="text-red-500" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No bookings match filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <h2 className="text-[15px] font-bold text-slate-800 dark:text-white">{formType}</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">Create a new meal booking</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100"><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex gap-2 p-1 rounded-lg bg-slate-100 dark:bg-navy-900/50">
                {(["Pre-Booking", "Extra Meal", "Guest Meal"] as BookingType[]).map(t => (
                  <button key={t} onClick={() => setFormType(t)} className={"flex-1 py-2 px-3 rounded-md text-[12px] font-semibold " + (formType === t ? "bg-white dark:bg-navy-700 text-slate-800 shadow-sm" : "text-slate-500")}>{t}</button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Resident</label>
                  <select value={formResident} onChange={e => setFormResident(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option value="">Select</option>
                    {RESIDENTS.map(r => <option key={r.id} value={r.id}>{r.name} ({r.room})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Meal</label>
                  <select value={formMeal} onChange={e => setFormMeal(e.target.value as MealType)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    {(["Breakfast", "Lunch", "Snacks", "Dinner"] as MealType[]).map(m => <option key={m} value={m}>{m} ({MEAL_TIMES[m]})</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Date</label>
                <input type="date" value={formDate} onChange={e => setFormDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
              </div>
              {formType === "Guest Meal" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-600 mb-1">Guests</label>
                    <input type="number" min={1} max={10} value={formGuests} onChange={e => setFormGuests(Number(e.target.value))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                  </div>
                  <div>
                    <label className="block text-[12px] font-semibold text-slate-600 mb-1">Guest Name</label>
                    <input type="text" value={formGuestName} onChange={e => setFormGuestName(e.target.value)} placeholder="e.g. Family" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                  </div>
                </div>
              )}
              {(formType === "Extra Meal" || formType === "Guest Meal") && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <p className="text-[13px] font-semibold text-amber-700">Price: ₹{price}</p>
                  <p className="text-[11px] text-amber-600 mt-0.5">{formType === "Extra Meal" ? "Extra meal charges" : `₹${GUEST_PRICES[formMeal]}/guest x ${formGuests} guest(s)`}</p>
                </div>
              )}
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Notes</label>
                <textarea value={formNotes} onChange={e => setFormNotes(e.target.value)} placeholder="Optional notes..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold min-h-[60px]" />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600">Cancel</button>
              <button onClick={handleBook} className="px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[12px] font-semibold">Confirm Booking</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


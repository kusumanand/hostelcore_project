"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { Utensils, CalendarCheck2, Shirt, Plus } from "lucide-react";
import { WEEKLY_MENU, MEAL_PRE_BOOKINGS, LAUNDRY_BOOKINGS, type MealPreBooking, type LaundryBooking } from "@/lib/data/student-portal-data";

function MessMenuTab() {
  return (
    <section className="card overflow-x-auto">
      <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Weekly Menu</h3></div>
      <table className="w-full text-[12px] min-w-[640px]">
        <thead>
          <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
            <th className="p-3 font-medium">Day</th>
            <th className="p-3 font-medium">Breakfast</th>
            <th className="p-3 font-medium">Lunch</th>
            <th className="p-3 font-medium">Snacks</th>
            <th className="p-3 font-medium">Dinner</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
          {WEEKLY_MENU.map((d) => (
            <tr key={d.day}>
              <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{d.day}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{d.breakfast}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{d.lunch}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{d.snacks}</td>
              <td className="p-3 text-slate-500 dark:text-slate-400">{d.dinner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const MEAL_STATUS_CLASS: Record<MealPreBooking["status"], string> = {
  Booked: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Skipped: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
};

function MealBookingTab() {
  const [bookings, setBookings] = useState(MEAL_PRE_BOOKINGS);
  const [newMeal, setNewMeal] = useState<MealPreBooking["meal"]>("Breakfast");
  const [newDate, setNewDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const toggle = (id: string) =>
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: b.status === "Booked" ? "Skipped" : "Booked" } : b)));

  const addBooking = () => {
    if (!newDate) {
      setError("Please select a date for meal pre-booking.");
      setSuccess(false);
      return;
    }

    setBookings((prev) => [
      {
        id: `MPB-${Date.now()}`,
        date: newDate,
        meal: newMeal,
        status: "Booked",
      },
      ...prev,
    ]);
    setNewDate("");
    setNewMeal("Breakfast");
    setError("");
    setSuccess(true);
  };

  return (
    <div className="space-y-3">
      <section className="card p-5 max-w-md">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Meal Pre-Booking</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select
            value={newMeal}
            onChange={(e) => setNewMeal(e.target.value as MealPreBooking["meal"])}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          >
            {(["Breakfast", "Lunch", "Snacks", "Dinner"] as MealPreBooking["meal"][]).map((meal) => (
              <option key={meal} value={meal}>{meal}</option>
            ))}
          </select>
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30"
          />
        </div>
        {error && <div className="mt-3"><InlineBanner tone="error" message={error} /></div>}
        {success && <div className="mt-3"><InlineBanner tone="success" message="Meal pre-booking created successfully." /></div>}
        <button onClick={addBooking} className="mt-3 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Book Meal
        </button>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700">
          <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Upcoming Pre-Bookings</h3>
          <p className="text-[11px] text-slate-400">Manage your meal schedule and toggle booking status.</p>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {bookings.map((b) => (
            <div key={b.id} className="p-4 flex items-center justify-between gap-3">
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.meal} · {b.date}</p>
              <button onClick={() => toggle(b.id)} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full transition ${MEAL_STATUS_CLASS[b.status]}`}>
                {b.status}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const LAUNDRY_STATUS_CLASS: Record<LaundryBooking["status"], string> = {
  Scheduled: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "In Progress": "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Delivered: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

function LaundryTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-md">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Schedule Pickup</h3>
        <input type="date" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
        {success && <div className="mb-3"><InlineBanner tone="success" message="Laundry pickup scheduled" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <Plus size={14} /> Schedule Pickup
        </button>
      </section>
      <section className="card">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Laundry History & Delivery Status</h3></div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {LAUNDRY_BOOKINGS.map((l) => (
            <div key={l.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.type} · {l.items} items</p>
                <p className="text-[11px] text-slate-400">{l.date}</p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${LAUNDRY_STATUS_CLASS[l.status]}`}>{l.status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function MessLaundryPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-3">
      <WelcomeHeader subtitle="HostelCore · Student Portal · Mess & Laundry" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "menu", label: "Mess Menu", icon: <Utensils size={13} />, content: <MessMenuTab /> },
            { id: "booking", label: "Meal Pre-Booking", icon: <CalendarCheck2 size={13} />, content: <MealBookingTab /> },
            { id: "laundry", label: "Laundry Booking", icon: <Shirt size={13} />, content: <LaundryTab /> },
          ]}
        />
      )}
    </main>
  );
}

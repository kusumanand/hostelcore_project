"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { CalendarCheck2, Sparkles, BarChart3, History, Check, X } from "lucide-react";
import { TODAYS_BOOKINGS, SPECIAL_REQUESTS, BOOKING_CAPACITY, BOOKING_ANALYTICS, type MealBooking } from "@/lib/data/mess-manager-data";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

function TodaysBookingsTab() {
  return TODAYS_BOOKINGS.length === 0 ? (
    <EmptyState icon={<CalendarCheck2 size={20} />} title="No bookings today" description="Today's meal bookings will appear here." />
  ) : (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {TODAYS_BOOKINGS.map((b) => (
        <div key={b.id} className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.student} · {b.room}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{b.meal} · {b.date}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${b.type === "Skip" ? "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"}`}>{b.type}</span>
        </div>
      ))}
    </section>
  );
}

function SpecialRequestsTab() {
  const [requests, setRequests] = useState<MealBooking[]>(SPECIAL_REQUESTS);
  const [success, setSuccess] = useState("");

  const act = (id: string, decision: "Confirmed" | "Denied") => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
    setSuccess(`Request ${decision.toLowerCase()}`);
  };

  return (
    <div>
      {success && <div className="mb-3"><InlineBanner tone="success" message={success} /></div>}
      {requests.length === 0 ? (
        <EmptyState icon={<Sparkles size={20} />} title="No pending special requests" description="Special meal requests will appear here for approval." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {requests.map((r) => (
            <div key={r.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.student} · {r.room}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.meal} · {r.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => act(r.id, "Confirmed")} className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center hover:brightness-95"><Check size={14} /></button>
                <button onClick={() => act(r.id, "Denied")} className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-500/10 text-rose-600 flex items-center justify-center hover:brightness-95"><X size={14} /></button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function CapacityTab() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Object.entries(BOOKING_CAPACITY).map(([meal, c]) => (
        <div key={meal} className="card p-4">
          <p className="text-[12px] font-semibold text-slate-600 dark:text-slate-300 capitalize mb-2">{meal}</p>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden mb-2">
            <div className="h-full gold-gradient" style={{ width: `${(c.booked / c.capacity) * 100}%` }} />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{c.booked} / {c.capacity} booked</p>
        </div>
      ))}
    </div>
  );
}

function AnalyticsTab() {
  return (
    <div className="card p-4">
      <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Weekly Booking Trend</h3>
      <div className="min-h-[240px]">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={BOOKING_ANALYTICS} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
            <Bar dataKey="bookings" fill="#0D9488" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function HistoryTab() {
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {[...TODAYS_BOOKINGS, ...SPECIAL_REQUESTS].map((b) => (
        <div key={b.id} className="p-4 flex items-center gap-3">
          <History size={16} className="text-slate-400" />
          <p className="text-[13px] text-slate-700 dark:text-slate-100">{b.student} — {b.meal}, {b.date} ({b.type})</p>
        </div>
      ))}
    </section>
  );
}

export default function MealBookingsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Meal Pre-Booking Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "today", label: "Today's Bookings", icon: <CalendarCheck2 size={13} />, content: <TodaysBookingsTab /> },
            { id: "special", label: "Special / Skip Requests", icon: <Sparkles size={13} />, content: <SpecialRequestsTab /> },
            { id: "capacity", label: "Meal Capacity", icon: <BarChart3 size={13} />, content: <CapacityTab /> },
            { id: "analytics", label: "Booking Analytics", icon: <BarChart3 size={13} />, content: <AnalyticsTab /> },
            { id: "history", label: "Booking History", icon: <History size={13} />, content: <HistoryTab /> },
          ]}
        />
      )}
    </main>
  );
}

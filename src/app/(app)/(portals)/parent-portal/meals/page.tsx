"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Utensils } from "lucide-react";
import { TODAY_MENU, MEAL_PRE_BOOKINGS, type MealPreBooking } from "@/lib/data/parent-portal-data";

const STATUS_CLASS: Record<MealPreBooking["status"], string> = {
  Booked: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Skipped: "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400",
  "Guest Meal": "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300",
};

export default function MealsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parent Portal · Meal Information" />

      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700">
              <h2 className="font-semibold text-slate-800 dark:text-white">Today's Mess Menu</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-navy-700">
              {TODAY_MENU.map((m) => (
                <div key={m.meal} className="p-4 flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center shrink-0 text-amber-600">
                    <Utensils size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{m.meal} <span className="text-slate-400 font-normal text-[11px]">· {m.time}</span></p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{m.items}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700">
              <h2 className="font-semibold text-slate-800 dark:text-white">Meal Pre-Bookings</h2>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">Your ward's upcoming meal plan</p>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {MEAL_PRE_BOOKINGS.map((b) => (
                <div key={b.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.meal} · {b.date}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${STATUS_CLASS[b.status]}`}>{b.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

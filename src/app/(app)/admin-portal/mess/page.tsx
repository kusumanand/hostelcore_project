"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Utensils, Percent, MessageSquareWarning, ShieldCheck } from "lucide-react";
import { TODAY_MENU, MESS_COMPLAINTS_COUNT, MEAL_ATTENDANCE_PCT } from "@/lib/data/admin-portal-data";

export default function AdminMessPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Mess Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<Percent size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Meal Attendance" value={`${MEAL_ATTENDANCE_PCT}%`} deltaTone="up" delta="Today" />
            <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Mess Complaints" value={String(MESS_COMPLAINTS_COUNT)} deltaTone="down" delta="Open" />
            <StatCard icon={<ShieldCheck size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Hygiene Status" value="Good" deltaTone="neutral" delta="Last checked today" />
          </div>
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Utensils size={15} /> Today's Menu</h3>
            <ul className="space-y-2 text-[12px]">
              <li className="flex justify-between"><span className="text-slate-500">Breakfast</span><span className="font-medium text-slate-700 dark:text-slate-200">{TODAY_MENU.breakfast}</span></li>
              <li className="flex justify-between"><span className="text-slate-500">Lunch</span><span className="font-medium text-slate-700 dark:text-slate-200">{TODAY_MENU.lunch}</span></li>
              <li className="flex justify-between"><span className="text-slate-500">Dinner</span><span className="font-medium text-slate-700 dark:text-slate-200">{TODAY_MENU.dinner}</span></li>
            </ul>
          </section>
          <p className="text-[11px] text-slate-400">Detailed menu planning, kitchen operations, and inventory are managed by the Mess Manager.</p>
        </>
      )}
    </main>
  );
}

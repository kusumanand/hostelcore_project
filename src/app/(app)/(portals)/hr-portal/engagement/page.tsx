"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Cake, Award, PartyPopper } from "lucide-react";
import { UPCOMING_BIRTHDAYS, WORK_ANNIVERSARIES, ENGAGEMENT_EVENTS } from "@/lib/data/hr-manager-data";

export default function EngagementPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Employee Engagement" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Cake size={15} /> Upcoming Birthdays</h3>
            <ul className="space-y-2 text-[12px] text-slate-600 dark:text-slate-300">{UPCOMING_BIRTHDAYS.map((b, i) => <li key={i}>{b.name} — {b.date}</li>)}</ul>
          </section>
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Award size={15} /> Work Anniversaries</h3>
            <ul className="space-y-2 text-[12px] text-slate-600 dark:text-slate-300">{WORK_ANNIVERSARIES.map((w, i) => <li key={i}>{w.name} — {w.years} years, {w.date}</li>)}</ul>
          </section>
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><PartyPopper size={15} /> Upcoming Events</h3>
            <ul className="space-y-2 text-[12px] text-slate-600 dark:text-slate-300">{ENGAGEMENT_EVENTS.map((e) => <li key={e.id}>{e.title} — {e.date}</li>)}</ul>
          </section>
        </div>
      )}
    </main>
  );
}

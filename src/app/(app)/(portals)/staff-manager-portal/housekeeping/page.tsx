"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Sparkles, FileCheck2 } from "lucide-react";
import { CLEANING_SCHEDULE, HYGIENE_REPORTS } from "@/lib/data/staff-manager-data";

export default function HousekeepingPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Housekeeping & Facility Operations" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Sparkles size={14} /> Cleaning Schedule</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {CLEANING_SCHEDULE.map((c, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{c.area}</p>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">{c.frequency} · {c.assignedTeam}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><FileCheck2 size={14} /> Facility Inspection & Hygiene Reports</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {HYGIENE_REPORTS.map((h) => (
                <div key={h.id} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] text-slate-700 dark:text-slate-100">{h.area}</p>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">{h.date} · Score {h.score}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

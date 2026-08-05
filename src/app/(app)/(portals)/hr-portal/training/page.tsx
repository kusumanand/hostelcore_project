"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { GraduationCap, PlusCircle, Users } from "lucide-react";
import { TRAINING_PROGRAMS } from "@/lib/data/hr-manager-data";

export default function TrainingPage() {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Training & Development" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5 max-w-lg">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Schedule Training Program</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input placeholder="Program title" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input type="date" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            {success && <div className="mb-3"><InlineBanner tone="success" message="Training program scheduled" /></div>}
            <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
              <PlusCircle size={14} /> Schedule
            </button>
          </section>
          <section className="card divide-y divide-slate-100 dark:divide-navy-700">
            {TRAINING_PROGRAMS.map((t) => (
              <div key={t.id} className="p-4 flex items-center gap-3">
                <GraduationCap size={16} className="text-slate-400" />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{t.title}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{t.date}</p>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1"><Users size={11} /> {t.enrolled} enrolled</span>
              </div>
            ))}
          </section>
        </>
      )}
    </main>
  );
}

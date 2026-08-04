"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Wrench, Sparkles, PlusCircle } from "lucide-react";
import { MAINTENANCE_REQUESTS, CLEANING_STATUS } from "@/lib/data/warden-data";

export default function MaintenanceHousekeepingPage() {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Maintenance & Housekeeping" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5 max-w-lg">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Raise Maintenance / Housekeeping Request</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input placeholder="Location / Room" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
              <input placeholder="Issue" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            </div>
            {success && <div className="mb-3"><InlineBanner tone="success" message="Request sent to Staff Manager" /></div>}
            <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
              <PlusCircle size={14} /> Raise Request
            </button>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Wrench size={14} /> Maintenance Requests</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {MAINTENANCE_REQUESTS.map((m) => (
                <div key={m.id} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] text-slate-700 dark:text-slate-100">{m.room} · {m.issue}</p>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${m.status === "In Progress" ? "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{m.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Sparkles size={14} /> Cleaning Status</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {CLEANING_STATUS.map((c, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] text-slate-700 dark:text-slate-100">{c.area}</p>
                  <span className="text-[12px] text-slate-500 dark:text-slate-400">{c.lastCleaned} · {c.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

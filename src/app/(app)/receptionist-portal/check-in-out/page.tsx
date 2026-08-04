"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { LogIn, LogOut } from "lucide-react";
import { CHECK_RECORDS } from "@/lib/data/receptionist-data";

export default function CheckInOutPage() {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Receptionist Portal · Student Check-In & Check-Out" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><LogIn size={15} /> Check-In</h3>
              <input placeholder="Student name / room" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
              <button onClick={() => setSuccess("Student checked in")} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Complete Check-In</button>
            </section>
            <section className="card p-5">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><LogOut size={15} /> Check-Out</h3>
              <input placeholder="Student name / room" className="w-full text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 mb-3" />
              <button onClick={() => setSuccess("Checkout clearance completed")} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition">Complete Check-Out</button>
            </section>
          </div>
          {success && <InlineBanner tone="success" message={success} />}

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Expected Arrivals / Departures & History</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {CHECK_RECORDS.map((c) => (
                <div key={c.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{c.student}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{c.room} · {c.type} · {c.time}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${c.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{c.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

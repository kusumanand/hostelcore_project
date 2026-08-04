"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Contact } from "lucide-react";
import { VISITORS } from "@/lib/data/admin-portal-data";

export default function AdminVisitorsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Visitor Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Contact size={14} /> Visitor Registration, Approval & History</h3></div>
          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {VISITORS.map((v) => (
              <div key={v.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{v.name}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">Visiting {v.visiting} · {v.time}</p>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${v.status === "Checked In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{v.status}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

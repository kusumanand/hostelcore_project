"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { ShieldAlert, Users, Phone } from "lucide-react";
import { INCIDENTS, EMERGENCY_STAFF_AVAILABLE } from "@/lib/data/staff-manager-data";

export default function EmergencyPage() {
  const [loading, setLoading] = useState(true);
  const [deployed, setDeployed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Incident & Emergency Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><Users size={15} /> Emergency Staff Deployment</h3>
            {deployed && <div className="mb-3"><InlineBanner tone="success" message="Emergency staff deployed" /></div>}
            <div className="flex flex-wrap gap-2 mb-3">
              {EMERGENCY_STAFF_AVAILABLE.map((s) => (
                <span key={s.id} className="text-[12px] font-medium px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 flex items-center gap-1">
                  <Phone size={11} /> {s.name} ({s.department})
                </span>
              ))}
            </div>
            <button onClick={() => setDeployed(true)} className="bg-rose-500 hover:bg-rose-600 text-white text-[13px] font-semibold px-5 py-2.5 rounded-lg transition">Deploy Available Staff</button>
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><ShieldAlert size={14} /> Incident / Accident Reports</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {INCIDENTS.map((i) => (
                <div key={i.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{i.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{i.staff} · {i.date}</p>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{i.status}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

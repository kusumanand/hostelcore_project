"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { Siren, Ambulance, ShieldAlert, Clock, CheckCircle2 } from "lucide-react";
import { EMERGENCY_CASES } from "@/lib/data/medical-officer-data";

const TIMELINE = [
  { label: "SOS received — Rohan Gupta (A-108)", time: "Today, 8:15 AM" },
  { label: "Medical officer dispatched", time: "Today, 8:17 AM" },
  { label: "First aid administered on-site", time: "Today, 8:24 AM" },
  { label: "Case marked stable, monitoring", time: "Today, 8:40 AM" },
];

export default function EmergencyManagementPage() {
  const [loading, setLoading] = useState(true);
  const [ambulanceRequested, setAmbulanceRequested] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · Emergency Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white flex items-center gap-2"><Siren size={15} className="text-rose-500" /> SOS & Medical Emergency Alerts</h3>
              <button onClick={() => setAmbulanceRequested(true)} className="bg-rose-500 hover:bg-rose-600 text-white text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition">
                <Ambulance size={14} /> Request Ambulance
              </button>
            </div>
            {ambulanceRequested && <div className="p-4"><InlineBanner tone="success" message="Ambulance requested for active case (demo)" /></div>}
            {EMERGENCY_CASES.length === 0 ? (
              <div className="p-6"><EmptyState icon={<Siren size={20} />} title="No active emergencies" description="Critical and emergency cases will appear here." /></div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {EMERGENCY_CASES.map((e) => (
                  <div key={e.id} className="p-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0"><ShieldAlert size={16} /></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{e.student} · {e.room}</p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400">{e.type} · {e.time}</p>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 shrink-0">{e.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Emergency Timeline — Active Case</h3>
            <ol className="space-y-3">
              {TIMELINE.map((t, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{t.label}</p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {t.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}
    </main>
  );
}

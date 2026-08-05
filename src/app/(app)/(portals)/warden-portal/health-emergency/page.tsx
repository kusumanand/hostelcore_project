"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Siren, Ambulance, Phone } from "lucide-react";
import { MEDICAL_ALERTS, EMERGENCY_CONTACTS } from "@/lib/data/warden-data";

export default function HealthEmergencyPage() {
  const [loading, setLoading] = useState(true);
  const [coordinated, setCoordinated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Warden Portal · Health & Emergency Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Siren size={14} className="text-rose-500" /> Medical Emergency / SOS Alerts</h3>
              <button onClick={() => setCoordinated(true)} className="bg-rose-500 hover:bg-rose-600 text-white text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 transition">
                <Ambulance size={14} /> Coordinate with Medical Officer
              </button>
            </div>
            {coordinated && <div className="p-4"><InlineBanner tone="success" message="Medical Officer notified" /></div>}
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {MEDICAL_ALERTS.map((m) => (
                <div key={m.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{m.student} · {m.room}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{m.issue}</p>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{m.status}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Emergency Contacts</h3>
            <ul className="space-y-2">
              {EMERGENCY_CONTACTS.map((c) => (
                <li key={c.label} className="flex items-center justify-between text-[12px]">
                  <span className="text-slate-500">{c.label}</span>
                  <a href={`tel:${c.phone}`} className="font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1 hover:text-gold"><Phone size={11} /> {c.phone}</a>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { FileText, AlertTriangle } from "lucide-react";
import { HR_POLICIES, COMPLIANCE_ALERTS } from "@/lib/data/hr-manager-data";

export default function CompliancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Compliance & Policy Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><AlertTriangle size={15} /> Compliance Alerts</h3>
            {COMPLIANCE_ALERTS.map((a) => (
              <div key={a.id} className="text-[12px] px-3 py-2.5 rounded-lg bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{a.text}</div>
            ))}
          </section>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">HR Policies & Company Documents</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {HR_POLICIES.map((p) => (
                <div key={p.id} className="p-4 flex items-center gap-3">
                  <FileText size={16} className="text-slate-400" />
                  <div>
                    <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.title}</p>
                    <p className="text-[11px] text-slate-400">Updated {p.updatedOn}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

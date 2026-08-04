"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { Percent, FileCheck2, AlertTriangle } from "lucide-react";
import { TAX_SUMMARY, COMPLIANCE_REPORTS } from "@/lib/data/accountant-data";

export default function TaxCompliancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Tax & Compliance" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<Percent size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="GST Collected" value={`₹${TAX_SUMMARY.gstCollected.toLocaleString("en-IN")}`} deltaTone="neutral" delta="This quarter" />
            <StatCard icon={<Percent size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="TDS Deducted" value={`₹${TAX_SUMMARY.tdsDeducted.toLocaleString("en-IN")}`} deltaTone="neutral" delta="This quarter" />
            <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Filings Due" value={String(TAX_SUMMARY.filingsDue)} deltaTone="down" delta="Upcoming" />
          </div>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><FileCheck2 size={14} /> Compliance & Statutory Reports</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {COMPLIANCE_REPORTS.map((c) => (
                <div key={c.id} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] text-slate-700 dark:text-slate-100">{c.title}</p>
                  <span className="text-[12px] text-emerald-600 dark:text-emerald-400">{c.status} · {c.date}</span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

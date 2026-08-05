"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Wallet, CheckCircle2, Clock, Play } from "lucide-react";
import { PAYROLL_STATUS, SALARY_STRUCTURE } from "@/lib/data/hr-manager-data";

export default function PayrollPage() {
  const [loading, setLoading] = useState(true);
  const [processed, setProcessed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · HR Manager Portal · Payroll & Compensation" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Processed" value={String(PAYROLL_STATUS.processed)} deltaTone="up" delta="Employees" />
            <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(PAYROLL_STATUS.pending)} deltaTone="down" delta="Employees" />
            <StatCard icon={<Wallet size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Payout" value={`₹${PAYROLL_STATUS.totalPayout.toLocaleString("en-IN")}`} deltaTone="neutral" delta="This cycle" />
          </div>

          <section className="card p-5">
            <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Process Payroll</h3>
            {processed && <div className="mb-3"><InlineBanner tone="success" message="Payroll processed for pending employees" /></div>}
            <button onClick={() => setProcessed(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
              <Play size={14} /> Run Payroll Cycle
            </button>
          </section>

          <section className="card overflow-x-auto">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Salary Structure by Grade</h3></div>
            <table className="w-full text-[12px] min-w-[480px]">
              <thead>
                <tr className="text-left text-slate-400 border-b border-slate-100 dark:border-navy-700">
                  <th className="p-3 font-medium">Grade</th><th className="p-3 font-medium">Basic</th><th className="p-3 font-medium">HRA</th><th className="p-3 font-medium">Allowances</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700">
                {SALARY_STRUCTURE.map((s, i) => (
                  <tr key={i}>
                    <td className="p-3 font-semibold text-slate-700 dark:text-slate-100">{s.grade}</td>
                    <td className="p-3 text-slate-500 dark:text-slate-400">₹{s.basic.toLocaleString("en-IN")}</td>
                    <td className="p-3 text-slate-500 dark:text-slate-400">₹{s.hra.toLocaleString("en-IN")}</td>
                    <td className="p-3 text-slate-500 dark:text-slate-400">₹{s.allowances.toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { Wallet, CheckCircle2, Clock, Play } from "lucide-react";
import { PAYROLL_SUMMARY, PAYROLL_RUNS } from "@/lib/data/accountant-data";

export default function AccountantPayrollPage() {
  const [loading, setLoading] = useState(true);
  const [processed, setProcessed] = useState(false);
  const [form, setForm] = useState({ cycleName: "July 2026", bonusPct: "0", deductions: "0", note: "" });
  const [success, setSuccess] = useState(false);
  const [lastRun, setLastRun] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProcessed(true);
    setLastRun(form.cycleName);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2200);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Payroll Management" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Processed" value={String(PAYROLL_SUMMARY.processed)} deltaTone="up" delta="Employees" />
            <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(PAYROLL_SUMMARY.pending)} deltaTone="down" delta="Employees" />
            <StatCard icon={<Wallet size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Payout" value={`₹${PAYROLL_SUMMARY.totalPayout.toLocaleString("en-IN")}`} deltaTone="neutral" delta="This cycle" />
          </div>

          <section className="card p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-1">Payroll Processing</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">Enter payroll cycle details, bonuses, deductions, and finalize payroll processing.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-slate-600 dark:bg-navy-700 dark:text-slate-300">
                Admin Form
              </div>
            </div>
            {processed && <div className="mt-4"><InlineBanner tone="success" message={`Payroll cycle processed: ${lastRun ?? "Latest"}`} /></div>}
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 mt-4">
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Payroll Cycle Name</span>
                <input value={form.cycleName} onChange={(e) => setForm({ ...form, cycleName: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Bonus %</span>
                <input value={form.bonusPct} onChange={(e) => setForm({ ...form, bonusPct: e.target.value })} type="number" min="0" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Deductions</span>
                <input value={form.deductions} onChange={(e) => setForm({ ...form, deductions: e.target.value })} type="number" min="0" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Notes</span>
                <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} rows={3} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
              </label>
              <div className="flex items-center justify-end md:col-span-2">
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
                  <Play size={14} /> Process Payroll
                </button>
              </div>
            </form>
          </section>

          <section className="card divide-y divide-slate-100 dark:divide-navy-700">
            {PAYROLL_RUNS.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.month}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{p.employees} employees</p>
                </div>
                <div className="text-right">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">₹{p.amount.toLocaleString("en-IN")}</p>
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400">{p.status}</span>
                </div>
              </div>
            ))}
          </section>
        </>
      )}
    </main>
  );
}

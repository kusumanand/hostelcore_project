"use client";

import { useEffect, useMemo, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { PieChart } from "lucide-react";
import { BUDGET_ALLOCATION } from "@/lib/data/accountant-data";

type BudgetAllocation = (typeof BUDGET_ALLOCATION)[number];

export default function BudgetPage() {
  const [loading, setLoading] = useState(true);
  const [allocations, setAllocations] = useState<BudgetAllocation[]>(BUDGET_ALLOCATION);
  const [selectedDepartment, setSelectedDepartment] = useState<string>(BUDGET_ALLOCATION[0]?.department ?? "");
  const [form, setForm] = useState({ allocated: "", used: "" });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const selected = allocations.find((allocation) => allocation.department === selectedDepartment);
    if (selected) {
      setForm({ allocated: String(selected.allocated), used: String(selected.used) });
    }
  }, [selectedDepartment, allocations]);

  const handleUpdate = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAllocations((prev) => prev.map((allocation) => {
      if (allocation.department !== selectedDepartment) return allocation;
      return {
        ...allocation,
        allocated: Number(form.allocated) || allocation.allocated,
        used: Number(form.used) || allocation.used,
      };
    }));
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2200);
  };

  const departments = useMemo(() => allocations.map((allocation) => allocation.department), [allocations]);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Budget Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="grid gap-4 xl:grid-cols-[1.4fr_0.9fr]">
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><PieChart size={14} /> Department Budget Allocation & Utilization</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {allocations.map((b, i) => {
                const pct = Math.round((b.used / b.allocated) * 100);
                return (
                  <div key={i} className="p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{b.department}</p>
                      <span className="text-[12px] text-slate-500 dark:text-slate-400">₹{b.used.toLocaleString("en-IN")} / ₹{b.allocated.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="min-w-[180px] flex-1">
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
                        <div className={`h-full ${pct > 90 ? "bg-rose-500" : "gold-gradient"}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                      </div>
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Budget Adjustment</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">Update allocation and spent amounts for an existing department.</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] text-slate-600 dark:bg-navy-700 dark:text-slate-300">Admin Form</span>
            </div>
            <form onSubmit={handleUpdate} className="space-y-4">
              <label className="block">
                <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Department</span>
                <select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200">
                  {departments.map((department) => (
                    <option key={department} value={department}>{department}</option>
                  ))}
                </select>
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Allocated Budget</span>
                  <input value={form.allocated} onChange={(e) => setForm((prev) => ({ ...prev, allocated: e.target.value }))} placeholder="Allocated amount" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
                </label>
                <label className="block">
                  <span className="text-[12.5px] font-medium text-slate-600 dark:text-slate-300">Used Budget</span>
                  <input value={form.used} onChange={(e) => setForm((prev) => ({ ...prev, used: e.target.value }))} placeholder="Used amount" className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 dark:border-navy-700 dark:bg-navy-800 dark:text-slate-200" />
                </label>
              </div>
              <div className="flex justify-end">
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
                  <PieChart size={14} /> Update Budget
                </button>
              </div>
              {success && <p className="text-[12px] text-emerald-600">Budget allocation updated successfully.</p>}
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

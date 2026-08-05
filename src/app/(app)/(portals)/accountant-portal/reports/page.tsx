"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { Download } from "lucide-react";
import { REVENUE_EXPENSE_TREND } from "@/lib/data/accountant-data";

export default function AccountantReportsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Reports & Analytics" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="flex justify-end">
            <button className="text-[12px] font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1.5">
              <Download size={14} /> Export Report (PDF/Excel)
            </button>
          </div>
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Revenue vs Expense (Profit & Loss Trend)</h3>
            <div className="min-h-[260px]">
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={REVENUE_EXPENSE_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="revenue" stroke="#0D9488" strokeWidth={2.5} dot={{ r: 3 }} name="Revenue" />
                  <Line type="monotone" dataKey="expense" stroke="#E11D48" strokeWidth={2.5} dot={{ r: 3 }} name="Expense" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Available Reports</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px] text-slate-600 dark:text-slate-300 list-disc list-inside">
              <li>Income Reports</li><li>Expense Reports</li><li>Profit & Loss Statement</li><li>Balance Sheet</li>
              <li>Cash Flow Statement</li><li>Student Fee Reports</li><li>Payroll Reports</li><li>Vendor Reports</li>
              <li>Tax Reports</li><li>Budget Reports</li><li>Outstanding Payments</li>
            </ul>
          </div>
        </>
      )}
    </main>
  );
}

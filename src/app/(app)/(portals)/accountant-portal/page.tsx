"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import {
  IndianRupee, TrendingDown, TrendingUp, Wallet, Percent, Truck, Wallet2,
  Receipt, FileText, Play, Megaphone, FileBarChart, ArrowRight,
} from "lucide-react";
import { FINANCE_OVERVIEW, STUDENT_FEES, ACC_NOTIFICATIONS } from "@/lib/data/accountant-data";

const QUICK_ACTIONS = [
  { label: "Collect Fees", href: "/accountant-portal/student-fees", icon: <IndianRupee size={16} /> },
  { label: "Generate Receipt", href: "/accountant-portal/invoices", icon: <Receipt size={16} /> },
  { label: "Process Payroll", href: "/accountant-portal/payroll", icon: <Play size={16} /> },
  { label: "Record Expense", href: "/accountant-portal/expenses", icon: <Wallet2 size={16} /> },
  { label: "Create Invoice", href: "/accountant-portal/invoices", icon: <FileText size={16} /> },
  { label: "Vendor Payment", href: "/accountant-portal/vendors", icon: <Truck size={16} /> },
  { label: "Broadcast", href: "/accountant-portal/communication", icon: <Megaphone size={16} /> },
  { label: "Generate Reports", href: "/accountant-portal/reports", icon: <FileBarChart size={16} /> },
];

export default function AccountantPortalDashboard() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Accountant Portal · Financial Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard icon={<IndianRupee size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Revenue" value={`₹${(FINANCE_OVERVIEW.totalRevenue / 100000).toFixed(1)}L`} deltaTone="up" delta="YTD" />
            <StatCard icon={<TrendingUp size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Monthly Income" value={`₹${(FINANCE_OVERVIEW.monthlyIncome / 1000).toFixed(0)}K`} deltaTone="up" delta="This month" />
            <StatCard icon={<TrendingDown size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Monthly Expenses" value={`₹${(FINANCE_OVERVIEW.monthlyExpenses / 1000).toFixed(0)}K`} deltaTone="down" delta="This month" />
            <StatCard icon={<Wallet size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Outstanding Fees" value={`₹${(FINANCE_OVERVIEW.outstandingFees / 1000).toFixed(0)}K`} deltaTone="down" delta="Pending" />
            <StatCard icon={<Percent size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Fee Collection Rate" value={`${FINANCE_OVERVIEW.feeCollectionRate}%`} deltaTone="up" delta="This quarter" />
            <StatCard icon={<Truck size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Vendor Payments Due" value={String(FINANCE_OVERVIEW.vendorPaymentsDue)} deltaTone="neutral" delta="Pending" />
            <StatCard icon={<Wallet2 size={18} />} iconColor="#0369A1" iconBg="#E3F2FB" label="Payroll Status" value={FINANCE_OVERVIEW.payrollStatus} deltaTone="neutral" delta="This cycle" />
            <StatCard icon={<TrendingUp size={18} />} iconColor="#DC2626" iconBg="#FEECEC" label="Budget Utilization" value={`${FINANCE_OVERVIEW.budgetUtilizationPct}%`} deltaTone="neutral" delta="Overall" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Recent Transactions</h3>
                <Link href="/accountant-portal/student-fees" className="text-[11px] font-medium text-gold-dark dark:text-gold hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></Link>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {STUDENT_FEES.map((f) => (
                  <div key={f.id} className="p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-slate-700 dark:text-slate-100">{f.student}</p>
                      <p className="text-[11px] text-slate-400">₹{f.amount.toLocaleString("en-IN")} · Due {f.dueDate}</p>
                    </div>
                    <span className={`text-[10.5px] font-semibold px-2 py-1 rounded-full shrink-0 ${f.status === "Paid" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : f.status === "Overdue" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>{f.status}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="text-[13px] font-semibold text-slate-800 dark:text-white">Financial Alerts & Notifications</h3></div>
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {ACC_NOTIFICATIONS.map((n) => (
                  <div key={n.id} className="p-3.5 flex items-start gap-2.5">
                    {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />}
                    <div className={n.read ? "pl-3.5" : ""}>
                      <p className="text-[12px] font-medium text-slate-700 dark:text-slate-100">{n.title}</p>
                      <p className="text-[11px] text-slate-400">{n.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section>
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
              {QUICK_ACTIONS.map((a) => (
                <Link key={a.label} href={a.href} className="card flex flex-col items-center justify-center gap-1.5 p-3 text-center hover:border-gold/50 hover:shadow-sm transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold-dark dark:text-gold flex items-center justify-center">{a.icon}</div>
                  <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300 leading-tight">{a.label}</span>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

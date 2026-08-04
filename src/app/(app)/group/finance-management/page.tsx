"use client";
import Link from "next/link";
import { Wallet, CreditCard, Receipt, Banknote, BarChart3, ArrowRight, LucideIcon, Landmark } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HubModule[] = [
  { label: "Fees", href: "/group/finance-fees", icon: CreditCard, description: "Fee collection, installments, scholarships, deposits and reminders", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Expenses", href: "/group/finance-expenses", icon: Receipt, description: "Expense tracking, budget planning and approval workflows", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Payroll", href: "/group/finance-payroll", icon: Banknote, description: "Salary processing, reports and payroll approvals", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Reports", href: "/group/finance-reporting", icon: BarChart3, description: "GST billing, P&L, balance sheet and financial analytics", color: "#DC2626", bgColor: "#FEE2E2" },
];
export default function FinanceManagementHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance Management" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Wallet size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Collection" value="₹12.5L" delta="This month" deltaTone="up" />
        <StatCard icon={<CreditCard size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Pending Fees" value="₹2.3L" delta="Overdue" deltaTone="down" />
        <StatCard icon={<Banknote size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Payroll" value="₹4.8L" delta="This month" deltaTone="neutral" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Expenses" value="₹3.1L" delta="This month" deltaTone="neutral" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {MODULES.map((m) => { const I=m.icon; return (
          <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{backgroundColor:m.bgColor,color:m.color}}><I size={24} /></div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{m.description}</p>
              </div>
              <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark shrink-0 mt-1 transition-colors" />
            </div>
          </Link>
        );})}
      </div>
    </main>
  );
}
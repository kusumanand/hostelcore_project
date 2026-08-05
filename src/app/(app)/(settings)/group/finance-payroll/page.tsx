"use client";
import Link from "next/link";
import { Wallet, ArrowRight, LucideIcon, FileText, TrendingUp, DollarSign } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Employee Payroll", href: "/payroll", icon: DollarSign, description: "Complete payroll management system", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Salary Processing", href: "/finance/salary-processing", icon: Wallet, description: "Process monthly salary disbursements", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Salary Reports", href: "/finance/salary-reports", icon: FileText, description: "Salary reports and payslip generation", color: "#7C3AED", bgColor: "#F1E9FE" },
];
export default function FinancePayrollPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance Management · Payroll" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<Wallet size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Monthly Payroll" value="₹4.5L" delta="This month" deltaTone="neutral" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Employees" value="12" delta="On payroll" deltaTone="up" />
        <StatCard icon={<FileText size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Approvals" value="2" delta="Needs review" deltaTone="down" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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

"use client";
import Link from "next/link";
import { Wallet, ArrowRight, LucideIcon, TrendingUp, TrendingDown, Receipt, Users, PieChart } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Fee Reports", href: "/reports/fee-reports", icon: Receipt, description: "Fee collection and pending reports", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Revenue Reports", href: "/reports/revenue-reports", icon: TrendingUp, description: "Revenue trends and forecasting", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Expense Reports", href: "/reports/expense-reports", icon: TrendingDown, description: "Expenditure analysis and tracking", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Budget Reports", href: "/reports/budget-reports", icon: PieChart, description: "Budget planning and utilization", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Payroll Reports", href: "/reports/payroll-reports", icon: Users, description: "Employee salary and payroll summary", color: "#B6852A", bgColor: "#FBF1DD" },
];
export default function AnalyticsFinancialPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Reports & Analytics · Financial" />
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      <StatCard icon={<Receipt size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Fee Collected" value="₹18.2L" delta="This month" deltaTone="up" />
      <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Revenue" value="₹28.5L" delta="MTD" deltaTone="up" />
      <StatCard icon={<TrendingDown size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Expenses" value="₹16.1L" delta="MTD" deltaTone="down" />
      <StatCard icon={<PieChart size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Budget Used" value="72%" delta="YTD utilization" deltaTone="neutral" />
      <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Payroll Cost" value="₹8.4L" delta="This month" deltaTone="neutral" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {MODULES.map((m) => { const I=m.icon; return (
        <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md transition-all duration-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{backgroundColor:m.bgColor,color:m.color}}><I size={24} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{m.description}</p>
            </div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark shrink-0 mt-1 transition-colors" />
          </div>
        </Link>
      );})}
    </div>
  </main>
); }

"use client";
import Link from "next/link";
import { PieChart, ArrowRight, LucideIcon, Receipt, TrendingUp, BarChart3, DollarSign, Landmark } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "GST Billing", href: "/finance/gst-billing", icon: Receipt, description: "Generate GST invoices and manage compliance", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Profit & Loss", href: "/finance/profit-loss", icon: TrendingUp, description: "P&L statements and financial performance", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Balance Sheet", href: "/finance-reports/balance-sheet", icon: Landmark, description: "Complete balance sheet management", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Revenue Analytics", href: "/finance-reports/revenue-analytics", icon: BarChart3, description: "Revenue trends and analytics dashboard", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Financial Reports", href: "/finance-reports/financial-reports", icon: PieChart, description: "Comprehensive financial reporting suite", color: "#0D9488", bgColor: "#E7F8F5" },
];
export default function FinanceReportingPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance Management · Reports" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<PieChart size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Monthly Revenue" value="₹28.5L" delta="This month" deltaTone="up" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Net Profit" value="₹12.3L" delta="43% margin" deltaTone="up" />
        <StatCard icon={<Receipt size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="GST Filed" value="12" delta="All compliant" deltaTone="up" />
        <StatCard icon={<DollarSign size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="YTD Revenue" value="₹1.2Cr" delta="Year to date" deltaTone="neutral" />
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

"use client";
import Link from "next/link";
import { Banknote, PieChart, ArrowRight, LucideIcon, TrendingDown, Receipt } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Expense Management", href: "/expenses", icon: Banknote, description: "Track and manage all operational expenses", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Budget Planning", href: "/finance/budget-planning", icon: PieChart, description: "Annual and monthly budget planning", color: "#059669", bgColor: "#E6F7EF" },
];
export default function FinanceExpensesPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance Management · Expenses" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard icon={<Banknote size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Monthly Expenses" value="₹12.2L" delta="Operational" deltaTone="down" />
        <StatCard icon={<Receipt size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Budget Remaining" value="₹4.3L" delta="This quarter" deltaTone="up" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

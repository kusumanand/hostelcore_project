"use client";

import Link from "next/link";
import {
  IndianRupee, Banknote, ArrowRight, LucideIcon,
  Receipt, ShieldCheck, Calendar,
  BookOpen, TrendingUp, RefreshCw,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule {
  label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string;
}

const MODULES: HubModule[] = [
  { label: "Fee Collection", href: "/fees", icon: IndianRupee, description: "Collect fees, manage payments and receipts", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Installments", href: "/finance/installments", icon: Calendar, description: "Manage installment plans and schedules", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Security Deposit", href: "/finance/security-deposit", icon: ShieldCheck, description: "Track security deposits and refunds", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Scholarships", href: "/finance/scholarships", icon: BookOpen, description: "Manage scholarship awards and disbursements", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Late Fine", href: "/finance/late-fine", icon: Receipt, description: "Configure and track late payment fines", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Auto Reminder", href: "/finance/auto-reminder", icon: RefreshCw, description: "Automated fee reminder notifications", color: "#9333EA", bgColor: "#F3E8FF" },
  { label: "Refund Management", href: "/finance/refund-management", icon: Banknote, description: "Process fee refunds and adjustments", color: "#15803D", bgColor: "#DCFCE7" },
];

export default function FinanceFeesHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance Management · Fees" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Collected" value="₹28.5L" delta="This month" deltaTone="up" />
        <StatCard icon={<Receipt size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Pending Dues" value="₹3.8L" delta="Outstanding" deltaTone="down" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Online Payments" value="₹18.2L" delta="64% of total" deltaTone="up" />
        <StatCard icon={<RefreshCw size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Reminders Sent" value="45" delta="This month" deltaTone="neutral" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MODULES.map((module) => {
          const Icon = module.icon;
          return (
            <Link key={module.href} href={module.href} className="card p-5 group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: module.bgColor, color: module.color }}><Icon size={24} /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{module.label}</h3>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{module.description}</p>
                </div>
                <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark shrink-0 mt-1 transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

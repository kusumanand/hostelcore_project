"use client";
import Link from "next/link";
import { Brain, ArrowRight, LucideIcon, TrendingUp, Wallet, BarChart3, Lightbulb } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Occupancy Analytics", href: "/reports/occupancy-analytics", icon: TrendingUp, description: "Occupancy trends and predictions", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Revenue Analytics", href: "/reports/revenue-analytics", icon: Wallet, description: "Revenue patterns and forecasting", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Defaulter Analytics", href: "/reports/defaulter-analytics", icon: BarChart3, description: "Fee default patterns and risk analysis", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Predictive Insights", href: "/reports/predictive-insights", icon: Lightbulb, description: "AI-powered actionable insights", color: "#7C3AED", bgColor: "#F1E9FE" },
];
export default function AnalyticsAIPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Reports & Analytics · AI Analytics" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<TrendingUp size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Occupancy Forecast" value="92%" delta="Next month prediction" deltaTone="up" />
      <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Revenue Forecast" value="₹32.5L" delta="Next month" deltaTone="up" />
      <StatCard icon={<BarChart3 size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="At-Risk Defaulters" value="12" delta="Flagged accounts" deltaTone="down" />
      <StatCard icon={<Lightbulb size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="AI Insights" value="8" delta="New this week" deltaTone="up" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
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

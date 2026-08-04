"use client";
import Link from "next/link";
import { Sparkles, ArrowRight, LucideIcon, TrendingUp, Wallet, Wrench, UserCheck, BarChart3, Mic, Bot } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Occupancy Prediction", href: "/automations/occupancy-prediction", icon: TrendingUp, description: "AI predicts future occupancy trends", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Revenue Forecast", href: "/automations/revenue-forecast", icon: Wallet, description: "Revenue projections and analysis", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Defaulter Prediction", href: "/automations/defaulter-prediction", icon: BarChart3, description: "Predict fee payment defaults", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Maintenance Prediction", href: "/automations/maintenance-prediction", icon: Wrench, description: "Predictive maintenance scheduling", color: "#EA580C", bgColor: "#FFF7ED" },
  { label: "AI Room Allocation", href: "/automations/ai-room-allocation", icon: UserCheck, description: "Smart room assignment algorithm", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "AI Occupancy Optimization", href: "/automations/ai-occupancy-optimization", icon: TrendingUp, description: "Maximize bed utilization with AI", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "AI Warden Assistant", href: "/automations/ai-warden-assistant", icon: Bot, description: "AI assistant for warden operations", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "AI Voice Assistant", href: "/automations/ai-voice-assistant", icon: Mic, description: "Voice-powered AI assistant", color: "#9333EA", bgColor: "#F3E8FF" },
];
export default function AutomationsAIPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Automations · AI Modules" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<Sparkles size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Active Models" value="6" delta="AI predictions running" deltaTone="up" />
      <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Avg Accuracy" value="94%" delta="Model performance" deltaTone="up" />
      <StatCard icon={<Wallet size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Revenue Forecast" value="₹32.5L" delta="Next month" deltaTone="up" />
      <StatCard icon={<BarChart3 size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Defaulters At Risk" value="12" delta="Needs intervention" deltaTone="down" />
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

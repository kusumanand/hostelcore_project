"use client";
import Link from "next/link";
import { MessageCircle, ArrowRight, LucideIcon, Sparkles } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "WhatsApp Automation", href: "/group/automations-whatsapp", icon: MessageCircle, description: "Auto fee reminders, attendance alerts & receipts via WhatsApp", color: "#25D366", bgColor: "#E6F7EF" },
  { label: "AI Modules", href: "/group/automations-ai", icon: Sparkles, description: "AI-powered predictions, optimization & intelligent assistants", color: "#7C3AED", bgColor: "#F1E9FE" },
];
export default function AutomationsHubPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Automations" />
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <StatCard icon={<MessageCircle size={18} />} iconColor="#25D366" iconBg="#E6F7EF" label="Messages Sent Today" value="2,450" delta="WhatsApp notifications" deltaTone="up" />
      <StatCard icon={<Sparkles size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="AI Predictions Active" value="6" delta="Active models" deltaTone="up" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {MODULES.map((m) => { const I=m.icon; return (
        <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md transition-all duration-200">
          <div className="flex flex-col items-center text-center gap-3 py-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{backgroundColor:m.bgColor,color:m.color}}><I size={32} /></div>
            <div>
              <h3 className="text-[16px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{m.description}</p>
            </div>
            <ArrowRight size={20} className="text-slate-300 group-hover:text-gold-dark transition-colors" />
          </div>
        </Link>
      );})}
    </div>
  </main>
); }

"use client";
import Link from "next/link";
import { MessageCircle, ArrowRight, LucideIcon, Bell, Receipt, UserCheck, Wallet, Megaphone, Bot } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Fee Reminder", href: "/automations/fee-reminder", icon: Wallet, description: "Automated fee payment reminders", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Attendance Alert", href: "/automations/attendance-alert", icon: Bell, description: "Attendance notifications to parents", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Complaint Updates", href: "/automations/complaint-updates", icon: Megaphone, description: "Real-time complaint status updates", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Receipt Sharing", href: "/automations/receipt-sharing", icon: Receipt, description: "Auto-share payment receipts", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Broadcast Notifications", href: "/automations/broadcast", icon: Megaphone, description: "Bulk WhatsApp broadcast messages", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "AI Chatbot", href: "/automations/ai-chatbot", icon: Bot, description: "AI-powered WhatsApp chatbot", color: "#0D9488", bgColor: "#E7F8F5" },
];
export default function AutomationsWhatsAppPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Automations · WhatsApp" />
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <StatCard icon={<MessageCircle size={18} />} iconColor="#25D366" iconBg="#E6F7EF" label="Sent Today" value="2,450" delta="Messages" deltaTone="up" />
      <StatCard icon={<Bell size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Pending Alerts" value="38" delta="Queued" deltaTone="neutral" />
      <StatCard icon={<Bot size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Chatbot Sessions" value="120" delta="Today" deltaTone="up" />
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

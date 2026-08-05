"use client";
import Link from "next/link";
import { MessageSquareWarning, ArrowRight, LucideIcon, Camera, Mic, AlertTriangle, Clock, SlidersHorizontal, ListChecks, Zap, Bot, CircleHelp, TrendingUp } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Complaint Ticket", href: "/complaints", icon: MessageSquareWarning, description: "Create and manage complaint tickets", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Photo Upload", href: "/ops/photo-upload", icon: Camera, description: "Upload photos with complaints", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Voice Complaint", href: "/ops/voice-complaint", icon: Mic, description: "Submit complaints via voice", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Ticket Priority", href: "/ops/ticket-priority", icon: AlertTriangle, description: "Set and manage ticket priorities", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Ticket Timeline", href: "/ops/ticket-timeline", icon: Clock, description: "Track ticket history and updates", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Escalation", href: "/ops/escalation", icon: TrendingUp, description: "Escalate unresolved tickets", color: "#EA580C", bgColor: "#FFF7ED" },
  { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: ListChecks, description: "Track complaint resolutions", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Service Requests", href: "/ops/service-requests", icon: CircleHelp, description: "Manage service requests", color: "#0369A1", bgColor: "#E3F2FB" },
  { label: "SLA Monitoring", href: "/ops/sla-monitoring", icon: Zap, description: "Monitor SLA compliance", color: "#9333EA", bgColor: "#F3E8FF" },
  { label: "AI Resolution Suggestions", href: "/ops/ai-resolution", icon: Bot, description: "AI-powered resolution suggestions", color: "#15803D", bgColor: "#DCFCE7" },
];
export default function OpsComplaintsPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Operations · Complaint & Helpdesk" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Open Tickets" value="8" delta="Needs attention" deltaTone="down" />
      <StatCard icon={<Clock size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved Today" value="12" delta="Closed" deltaTone="up" />
      <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="High Priority" value="3" delta="Urgent" deltaTone="down" />
      <StatCard icon={<Zap size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="SLA Breached" value="1" delta="Exceeded time" deltaTone="down" />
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

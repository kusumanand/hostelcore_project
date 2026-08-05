"use client";
import Link from "next/link";
import { Users, Eye, CalendarCheck, Wallet, CheckCircle2, MessageCircle, Star, FileText, ArrowRight, LucideIcon } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HubModule[] = [
  { label: "Parent Directory", href: "/parents/parents-directory", icon: Users, description: "Complete directory of parent/guardian contact information", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Student Monitoring", href: "/parents/student-monitoring", icon: Eye, description: "Monitor student activity, progress and hostel life", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Live Attendance", href: "/parents/live-attendance", icon: CalendarCheck, description: "Real-time attendance tracking for residents", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Live Fee Status", href: "/parents/live-fee-status", icon: Wallet, description: "View fee payments, dues and payment history", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Approval Requests", href: "/parents/approval-requests", icon: CheckCircle2, description: "Approve or reject parent consent requests", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Parent Communication", href: "/parents/parent-communication", icon: MessageCircle, description: "Communicate with parents via messages and notices", color: "#0EA5E9", bgColor: "#E0F2FE" },
  { label: "Parent Feedback", href: "/parents/parent-feedback", icon: Star, description: "Collect and review feedback from parents", color: "#F59E0B", bgColor: "#FEF3C7" },
  { label: "Monthly Reports", href: "/parents/monthly-reports", icon: FileText, description: "Generate and share monthly student reports", color: "#10B981", bgColor: "#D1FAE5" },
];
export default function PeopleParentsHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Parents / Guardians" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Parents" value="420" delta="Registered" deltaTone="up" />
        <StatCard icon={<Wallet size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Pending Approval" value="12" delta="Requests" deltaTone="neutral" />
        <StatCard icon={<MessageCircle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Messages" value="38" delta="This week" deltaTone="neutral" />
        <StatCard icon={<Star size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Feedback" value="4.6" delta="Avg rating" deltaTone="up" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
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
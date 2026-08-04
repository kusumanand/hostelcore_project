"use client";
import Link from "next/link";
import { BarChart3, ArrowRight, LucideIcon, Users, Calendar, MessageSquareWarning, UserCheck, UtensilsCrossed, Package } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Admission Reports", href: "/reports/admission-reports", icon: Users, description: "Admission trends and statistics", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Resident Reports", href: "/reports/resident-reports", icon: UserCheck, description: "Resident demographics and occupancy", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Attendance Reports", href: "/reports/attendance-reports", icon: Calendar, description: "Attendance summaries and patterns", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Complaint Reports", href: "/reports/complaint-reports", icon: MessageSquareWarning, description: "Complaint trends and resolution metrics", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Visitor Reports", href: "/reports/visitor-reports", icon: Users, description: "Visitor logs and frequency analysis", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Mess Reports", href: "/reports/mess-reports", icon: UtensilsCrossed, description: "Meal consumption and cost reports", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Inventory Reports", href: "/reports/inventory-reports", icon: Package, description: "Stock levels and asset utilization", color: "#9333EA", bgColor: "#F3E8FF" },
];
export default function AnalyticsOperationalPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Reports & Analytics · Operational" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Residents" value="420" delta="Currently housed" deltaTone="neutral" />
      <StatCard icon={<Calendar size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Avg Attendance" value="94%" delta="This month" deltaTone="up" />
      <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Complaints Resolved" value="89%" delta="Resolution rate" deltaTone="up" />
      <StatCard icon={<UtensilsCrossed size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Daily Meals Avg" value="1,240" delta="Served" deltaTone="up" />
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

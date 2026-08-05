"use client";
import Link from "next/link";
import { UtensilsCrossed, Package, BookOpen, HeartPulse, ArrowRight, LucideIcon, MessageSquareWarning } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HubModule[] = [
  { label: "Complaint & Helpdesk", href: "/group/operations-complaints", icon: MessageSquareWarning, description: "Complaint ticketing, SLA monitoring, and resolution tracking", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Mess Management", href: "/group/operations-mess", icon: UtensilsCrossed, description: "Menu planning, meal attendance, inventory and vendor management", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Inventory & Assets", href: "/group/operations-inventory", icon: Package, description: "Asset tracking, purchase orders, vendor management and stock alerts", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Library", href: "/group/operations-library", icon: BookOpen, description: "Book inventory, issue/return, fine management and reports", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Health & Wellness", href: "/group/operations-health", icon: HeartPulse, description: "Health records, vaccinations, medicine reminders and emergency services", color: "#DC2626", bgColor: "#FEE2E2" },
];
export default function OperationsHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations" />
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <StatCard icon={<MessageSquareWarning size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Open Complaints" value="8" delta="Pending action" deltaTone="down" />
        <StatCard icon={<UtensilsCrossed size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Meals Today" value="1,240" delta="Served" deltaTone="up" />
        <StatCard icon={<Package size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Low Stock Items" value="6" delta="Reorder needed" deltaTone="down" />
        <StatCard icon={<BookOpen size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Books Issued" value="85" delta="Currently issued" deltaTone="neutral" />
        <StatCard icon={<HeartPulse size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Health Records" value="420" delta="Students tracked" deltaTone="up" />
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

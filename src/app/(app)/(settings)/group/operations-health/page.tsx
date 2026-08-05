"use client";
import Link from "next/link";
import { HeartPulse, ArrowRight, LucideIcon, FileText, Syringe, Pill, Ambulance, Hospital } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Health Records", href: "/health-wellness", icon: HeartPulse, description: "Student health records management", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Medical Records", href: "/health-wellness", icon: FileText, description: "Detailed medical history and records", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Vaccination Records", href: "/health/vaccination", icon: Syringe, description: "Track student vaccination status", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Medicine Reminder", href: "/health/medicine-reminder", icon: Pill, description: "Medicine schedule and reminders", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Medical Emergencies", href: "/health/emergencies", icon: Ambulance, description: "Emergency response and management", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Hospital Tie-Ups", href: "/health/hospital-tieups", icon: Hospital, description: "Partner hospital management", color: "#0D9488", bgColor: "#E7F8F5" },
];
export default function OpsHealthPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Operations · Health & Wellness" />
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      <StatCard icon={<HeartPulse size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Health Records" value="420" delta="Students tracked" deltaTone="up" />
      <StatCard icon={<Pill size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Active Reminders" value="28" delta="Medicine schedules" deltaTone="neutral" />
      <StatCard icon={<Ambulance size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Emergencies" value="3" delta="This month" deltaTone="down" />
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

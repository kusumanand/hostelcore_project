"use client";
import Link from "next/link";
import { GraduationCap, ArrowRight, LucideIcon, BookOpen, ClipboardList, Calendar, Monitor } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Study Room", href: "/study-room", icon: BookOpen, description: "Book and manage study rooms", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Assignments", href: "/assignments", icon: ClipboardList, description: "Assignment management and submissions", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Events", href: "/events", icon: Calendar, description: "Event calendar and registration", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Learning Portal", href: "/learning-portal", icon: Monitor, description: "E-learning and educational resources", color: "#B6852A", bgColor: "#FBF1DD" },
];
export default function StudentServicesPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Student Services" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<BookOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Study Rooms" value="8" delta="Available today" deltaTone="neutral" />
      <StatCard icon={<ClipboardList size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Assignments" value="12" delta="Due this week" deltaTone="up" />
      <StatCard icon={<Calendar size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Upcoming Events" value="4" delta="This month" deltaTone="neutral" />
      <StatCard icon={<Monitor size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Portal Users" value="420" delta="Active learners" deltaTone="up" />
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

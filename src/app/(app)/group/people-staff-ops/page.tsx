"use client";

import Link from "next/link";
import {
  ClipboardList,
  Sparkles,
  Shirt,
  Wrench,
  Building2,
  Calendar,
  FileText,
  ArrowRight,
  LucideIcon,
  Users,
  Clock,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
  color: string;
  bgColor: string;
}

const MODULES: HubModule[] = [
  { label: "Task Assignment", href: "/staff-ops/task-assignment", icon: ClipboardList, description: "Assign and track daily tasks for staff members", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Cleaning Management", href: "/staff-ops/cleaning-management", icon: Sparkles, description: "Cleaning schedules, area assignments and inspection", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Laundry Management", href: "/staff-ops/laundry-management", icon: Shirt, description: "Laundry requests, processing and delivery tracking", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Housekeeping", href: "/staff-ops/housekeeping", icon: Building2, description: "Housekeeping roster, room cleaning and common areas", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Shift Allocation", href: "/staff-ops/shift-allocation", icon: Calendar, description: "Staff shift assignments and rotation management", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Daily Work Reports", href: "/staff-ops/daily-work-reports", icon: FileText, description: "Daily activity reports and productivity tracking", color: "#DC2626", bgColor: "#FEE2E2" },
];

export default function StaffOpsHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Staff · Staff Operations" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Operations Staff" value="24" delta="All departments" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Tasks Today" value="18" delta="Assigned tasks" deltaTone="up" />
        <StatCard icon={<ClipboardList size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Completed" value="14" delta="Completion rate" deltaTone="up" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {MODULES.map((module) => {
          const Icon = module.icon;
          return (
            <Link
              key={module.href}
              href={module.href}
              className="card p-5 group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: module.bgColor, color: module.color }}
                >
                  <Icon size={24} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                    {module.label}
                  </h3>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {module.description}
                  </p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-slate-300 group-hover:text-gold-dark dark:group-hover:text-gold shrink-0 mt-1 transition-colors"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}


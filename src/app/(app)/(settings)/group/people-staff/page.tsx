"use client";

import Link from "next/link";
import {
  Users,
  UserCheck,
  ClipboardList,
  Building2,
  Clock,
  Calendar,
  ArrowRight,
  LucideIcon,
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
  {
    label: "HR & Payroll",
    href: "/group/people-staff-hr",
    icon: Building2,
    description: "Employee management, recruitment, attendance, leave, payroll, performance reviews, training",
    color: "#4338CA",
    bgColor: "#EEF0FD",
  },
  {
    label: "Staff Operations",
    href: "/group/people-staff-ops",
    icon: ClipboardList,
    description: "Task assignment, cleaning management, laundry, housekeeping, shift allocation and reports",
    color: "#059669",
    bgColor: "#E6F7EF",
  },
  {
    label: "Employee Self Service",
    href: "/employee-self-service",
    icon: UserCheck,
    description: "Self attendance marking, leave applications, profile and document management",
    color: "#7C3AED",
    bgColor: "#F1E9FE",
  },
];

export default function PeopleStaffHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Staff" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Users size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Staff"
          value="42"
          delta="All departments"
          deltaTone="neutral"
        />
        <StatCard
          icon={<UserCheck size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Active Employees"
          value="38"
          delta="Currently working"
          deltaTone="up"
        />
        <StatCard
          icon={<Calendar size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="On Leave Today"
          value="4"
          delta="Planned absences"
          deltaTone="down"
        />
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

      <div className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
          Staff Department Overview
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="rounded-xl bg-blue-50 dark:bg-blue-500/10 p-4">
            <p className="text-xl font-bold text-blue-700 dark:text-blue-300">12</p>
            <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-1">Administration</p>
          </div>
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-4">
            <p className="text-xl font-bold text-emerald-700 dark:text-emerald-300">8</p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1">Security</p>
          </div>
          <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 p-4">
            <p className="text-xl font-bold text-amber-700 dark:text-amber-300">10</p>
            <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">Operations</p>
          </div>
          <div className="rounded-xl bg-purple-50 dark:bg-purple-500/10 p-4">
            <p className="text-xl font-bold text-purple-700 dark:text-purple-300">12</p>
            <p className="text-[11px] text-purple-600 dark:text-purple-400 mt-1">Mess & Support</p>
          </div>
        </div>
      </div>
    </main>
  );
}


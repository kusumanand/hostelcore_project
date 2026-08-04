"use client";

import Link from "next/link";
import {
  Users,
  UserPlus,
  UserCheck,
  Building2,
  UserCog,
  GraduationCap,
  Heart,
  Shield,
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
    label: "Admissions",
    href: "/admissions",
    icon: UserPlus,
    description: "Manage student applications, online admissions, KYC verification, and room allocation",
    color: "#4338CA",
    bgColor: "#EEF0FD",
  },
  {
    label: "Residents",
    href: "/residents",
    icon: Users,
    description: "Complete resident directory with profiles, vehicle details, disciplinary records and achievements",
    color: "#059669",
    bgColor: "#E6F7EF",
  },
  {
    label: "Staff",
    href: "/staff",
    icon: UserCheck,
    description: "Employee directory with attendance, salary, documents and performance tracking",
    color: "#7C3AED",
    bgColor: "#F1E9FE",
  },
  {
    label: "Recruitment",
    href: "/recruitment-management",
    icon: UserCog,
    description: "Job postings, applicant tracking, interviews and hiring pipeline",
    color: "#B6852A",
    bgColor: "#FBF1DD",
  },
  {
    label: "Employee Self Service",
    href: "/employee-self-service",
    icon: GraduationCap,
    description: "Self attendance, leave applications, profile management and salary slips",
    color: "#0D9488",
    bgColor: "#E7F8F5",
  },
  {
    label: "Roles & Permissions",
    href: "/roles-permissions",
    icon: Shield,
    description: "Role-based access control, permission management and staff assignments",
    color: "#DC2626",
    bgColor: "#FEE2E2",
  },
  {
    label: "Parent Portal",
    href: "/parent-portal",
    icon: Heart,
    description: "Parent login, student monitoring, live attendance and fee status",
    color: "#0369A1",
    bgColor: "#E3F2FB",
  },
  {
    label: "HR & Payroll",
    href: "/group/people-staff-hr",
    icon: Building2,
    description: "HR management, payroll processing, leave management and training",
    color: "#C2410C",
    bgColor: "#FDEDE1",
  },
  {
    label: "Staff Operations",
    href: "/group/people-staff-ops",
    icon: UserCog,
    description: "Task assignment, housekeeping, laundry and shift allocation",
    color: "#6D28D9",
    bgColor: "#F3E8FF",
  },
];

export default function PeopleManagementHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Users size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Residents"
          value="1,250"
          delta="Active directory"
          deltaTone="neutral"
        />
        <StatCard
          icon={<UserCheck size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Active Staff"
          value="42"
          delta="Currently employed"
          deltaTone="up"
        />
        <StatCard
          icon={<UserPlus size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Pending Applications"
          value="18"
          delta="Needs review"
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
          Quick Personnel Summary
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="rounded-xl bg-blue-50 dark:bg-blue-500/10 p-4">
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">1,250</p>
            <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-1">Residents</p>
          </div>
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-500/10 p-4">
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">42</p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1">Staff</p>
          </div>
          <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 p-4">
            <p className="text-2xl font-bold text-amber-700 dark:text-amber-300">18</p>
            <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-1">Open Roles</p>
          </div>
          <div className="rounded-xl bg-purple-50 dark:bg-purple-500/10 p-4">
            <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">8</p>
            <p className="text-[11px] text-purple-600 dark:text-purple-400 mt-1">Departments</p>
          </div>
        </div>
      </div>
    </main>
  );
}


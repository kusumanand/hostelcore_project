"use client";

import Link from "next/link";
import {
  Building2,
  Users,
  Calendar,
  Clock,
  DollarSign,
  FileText,
  Star,
  BarChart3,
  TrendingUp,
  LucideIcon,
  Wallet,
  Award,
  BookOpen,
  ArrowRight,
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
  { label: "Employee Directory", href: "/staff", icon: Users, description: "Complete staff profiles, contact info, and employment details", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Recruitment", href: "/recruitment-management", icon: TrendingUp, description: "Job postings, applicant tracking, and hiring pipeline", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Attendance", href: "/attendance", icon: Clock, description: "Daily attendance tracking, check-in/out logs and reports", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Shift Management", href: "/hr/shift-management", icon: Calendar, description: "Shift scheduling, rotation planning and assignments", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Shift Calendar", href: "/hr/shift-calendar", icon: Calendar, description: "Visual shift calendar view for all departments", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Leave Management", href: "/hr/leave-management", icon: Clock, description: "Leave applications, approvals, balances and policies", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Payroll", href: "/payroll", icon: DollarSign, description: "Salary processing, payroll runs and payment management", color: "#0369A1", bgColor: "#E3F2FB" },
  { label: "Salary Slips", href: "/hr/salary-slips", icon: FileText, description: "Generate and distribute employee salary slips", color: "#C2410C", bgColor: "#FDEDE1" },
  { label: "Payroll Approval", href: "/hr/payroll-approval", icon: Wallet, description: "Payroll approval workflow and verification process", color: "#6D28D9", bgColor: "#F3E8FF" },
  { label: "Performance Review", href: "/hr/performance-review", icon: Star, description: "Employee evaluations, metrics tracking and feedback", color: "#D97706", bgColor: "#FEF3C7" },
  { label: "Loan & Advance", href: "/hr/loan-advance", icon: Wallet, description: "Employee loan requests, disbursement and EMI tracking", color: "#0891B2", bgColor: "#E0F2FE" },
  { label: "Training Management", href: "/hr/training-management", icon: BookOpen, description: "Training programs, certifications and skill development", color: "#059669", bgColor: "#E6F7EF" },
  { label: "HR Analytics", href: "/hr/analytics", icon: BarChart3, description: "HR metrics, headcount reports and workforce analytics", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Role Management", href: "/roles-permissions", icon: Award, description: "Role definitions, permissions and user access control", color: "#9333EA", bgColor: "#F3E8FF" },
  { label: "Employee Self Service", href: "/employee-self-service", icon: Users, description: "Self-service portal for attendance, leave and payslips", color: "#0D9488", bgColor: "#E7F8F5" },
];

export default function HrPayrollHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Staff · HR & Payroll" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Employees" value="42" delta="All departments" deltaTone="neutral" />
        <StatCard icon={<DollarSign size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Payroll (Monthly)" value="₹8.2L" delta="Current month" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Leaves" value="5" delta="Awaiting approval" deltaTone="down" />
        <StatCard icon={<Star size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Avg Performance" value="4.3/5" delta="Last review cycle" deltaTone="up" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {MODULES.map((module) => {
          const Icon = module.icon;
          return (
            <Link
              key={module.href}
              href={module.href}
              className="card p-4 group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: module.bgColor, color: module.color }}
                >
                  <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark dark:group-hover:text-gold transition-colors">
                    {module.label}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {module.description}
                  </p>
                </div>
                <ArrowRight size={14} className="text-slate-300 group-hover:text-gold-dark shrink-0 transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}


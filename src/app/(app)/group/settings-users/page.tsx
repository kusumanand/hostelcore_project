"use client";

import Link from "next/link";
import { Users, Shield, Lock, Building2, ArrowRight, UserPlus, UserCheck, UserCog } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "User Accounts",
    href: "/settings/user-accounts",
    icon: Users,
    description: "Create, edit, and manage all user accounts in the system",
    color: "#4338CA",
    bg: "#EEF0FD",
  },
  {
    label: "Role-Based Access Control",
    href: "/roles-permissions",
    icon: Shield,
    description: "Define roles and assign granular permissions to control access",
    color: "#059669",
    bg: "#E6F7EF",
  },
  {
    label: "Permissions",
    href: "/settings/permissions",
    icon: Lock,
    description: "Configure module-level and feature-level access permissions",
    color: "#B6852A",
    bg: "#FBF1DD",
  },
  {
    label: "Departments",
    href: "/settings/departments",
    icon: Building2,
    description: "Create and manage organizational departments and hierarchies",
    color: "#DC2626",
    bg: "#FEE2E2",
  },
];

export default function SettingsUsersPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings · User Management" />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="User Modules" value="4" delta="Account management" deltaTone="neutral" />
        <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Role Controls" value="RBAC" delta="Granular permissions" deltaTone="up" />
        <StatCard icon={<UserCog size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Departments" value="Multi-level" delta="Hierarchical org chart" deltaTone="neutral" />
      </div>

      {/* Modules */}
      <section className="card p-4">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">User Management Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.label}
                href={mod.href}
                className="flex items-start gap-3 p-4 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:border-gold/50 dark:hover:border-gold/50 transition group"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: mod.bg, color: mod.color }}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold text-slate-700 dark:text-slate-200 group-hover:text-gold transition">{mod.label}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{mod.description}</p>
                </div>
                <ArrowRight size={16} className="mt-1.5 shrink-0 text-slate-300 group-hover:text-gold transition" />
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}


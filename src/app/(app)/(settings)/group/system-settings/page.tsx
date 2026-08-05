"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Settings, Shield, Users, Building2, Globe, Lock, Database, Bell, Mail, ArrowRight, Puzzle, Cloud, RefreshCw, Monitor } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "User Accounts",
    href: "/settings/user-accounts",
    icon: Users,
    description: "Manage user accounts, roles, departments and permissions",
    color: "#4338CA",
    bg: "#EEF0FD",
    group: "User Management",
  },
  {
    label: "Role-Based Access Control",
    href: "/roles-permissions",
    icon: Shield,
    description: "Define roles and configure granular access permissions",
    color: "#059669",
    bg: "#E6F7EF",
    group: "User Management",
  },
  {
    label: "Permissions",
    href: "/settings/permissions",
    icon: Lock,
    description: "Configure module-level permissions and feature access",
    color: "#B6852A",
    bg: "#FBF1DD",
    group: "User Management",
  },
  {
    label: "Departments",
    href: "/settings/departments",
    icon: Building2,
    description: "Create and manage organizational departments",
    color: "#DC2626",
    bg: "#FEE2E2",
    group: "User Management",
  },
  {
    label: "Multi Hostel Management",
    href: "/settings/multi-hostel",
    icon: Building2,
    description: "Manage multiple hostel properties under one system",
    color: "#7C3AED",
    bg: "#F1E9FE",
    group: "Enterprise Settings",
  },
  {
    label: "Branch Management",
    href: "/settings/branch-management",
    icon: Globe,
    description: "Configure branch offices and regional settings",
    color: "#0D9488",
    bg: "#E7F8F5",
    group: "Enterprise Settings",
  },
  {
    label: "White Label SaaS",
    href: "/settings/white-label",
    icon: Monitor,
    description: "Brand the platform with your own logo and domain",
    color: "#EA580C",
    bg: "#FFF7ED",
    group: "Enterprise Settings",
  },
  {
    label: "Franchise Management",
    href: "/settings/franchise",
    icon: Building2,
    description: "Manage franchise partners and multi-site operations",
    color: "#2563EB",
    bg: "#DBEAFE",
    group: "Enterprise Settings",
  },
  {
    label: "Multi Language",
    href: "/settings/multi-language",
    icon: Globe,
    description: "Enable multilingual interface for users",
    color: "#D97706",
    bg: "#FEF3C7",
    group: "Enterprise Settings",
  },
  {
    label: "Multi Currency",
    href: "/settings/multi-currency",
    icon: RefreshCw,
    description: "Configure multi-currency financial operations",
    color: "#0891B2",
    bg: "#CFFAFE",
    group: "Enterprise Settings",
  },
  {
    label: "API Marketplace",
    href: "/settings/api-marketplace",
    icon: Puzzle,
    description: "Browse and integrate third-party APIs",
    color: "#4338CA",
    bg: "#EEF0FD",
    group: "Integrations",
  },
  {
    label: "Third-Party Integrations",
    href: "/settings/integrations",
    icon: Globe,
    description: "Connect with external services and platforms",
    color: "#059669",
    bg: "#E6F7EF",
    group: "Integrations",
  },
  {
    label: "Audit Logs",
    href: "/settings/audit-logs",
    icon: Database,
    description: "View system activity and change history logs",
    color: "#B6852A",
    bg: "#FBF1DD",
    group: "Security",
  },
  {
    label: "Session Management",
    href: "/settings/sessions",
    icon: Shield,
    description: "Monitor and manage active user sessions",
    color: "#DC2626",
    bg: "#FEE2E2",
    group: "Security",
  },
  {
    label: "Device Login History",
    href: "/settings/device-history",
    icon: Monitor,
    description: "Track user device access and login history",
    color: "#7C3AED",
    bg: "#F1E9FE",
    group: "Security",
  },
  {
    label: "IP Tracking",
    href: "/settings/ip-tracking",
    icon: Globe,
    description: "Monitor IP addresses and geographic access patterns",
    color: "#0D9488",
    bg: "#E7F8F5",
    group: "Security",
  },
  {
    label: "Two Factor Authentication",
    href: "/settings/two-factor",
    icon: Lock,
    description: "Enable 2FA for enhanced account security",
    color: "#EA580C",
    bg: "#FFF7ED",
    group: "Security",
  },
  {
    label: "Cloud Backup",
    href: "/settings/cloud-backup",
    icon: Cloud,
    description: "Configure automated cloud backup schedules",
    color: "#2563EB",
    bg: "#DBEAFE",
    group: "Backup & Recovery",
  },
  {
    label: "Disaster Recovery",
    href: "/settings/disaster-recovery",
    icon: Database,
    description: "Plan and manage disaster recovery procedures",
    color: "#D97706",
    bg: "#FEF3C7",
    group: "Backup & Recovery",
  },
  {
    label: "Organization Settings",
    href: "/settings/organization",
    icon: Building2,
    description: "Configure your organization profile and branding",
    color: "#0891B2",
    bg: "#CFFAFE",
    group: "General Settings",
  },
  {
    label: "Notification Settings",
    href: "/settings/notifications",
    icon: Bell,
    description: "Configure system notifications and alerts",
    color: "#4338CA",
    bg: "#EEF0FD",
    group: "General Settings",
  },
  {
    label: "Email & SMS Configuration",
    href: "/settings/email-sms",
    icon: Mail,
    description: "Set up email and SMS communication channels",
    color: "#059669",
    bg: "#E6F7EF",
    group: "General Settings",
  },
  {
    label: "Report Builder",
    href: "/settings/report-builder",
    icon: Settings,
    description: "Create custom reports with drag-and-drop builder",
    color: "#B6852A",
    bg: "#FBF1DD",
    group: "General Settings",
  },
];

const GROUPS = [
  "User Management",
  "Enterprise Settings",
  "Integrations",
  "Security",
  "Backup & Recovery",
  "General Settings",
];

export default function SystemSettingsPage() {
  const groupedModules = useMemo(() => {
    return GROUPS.map((group) => ({
      group,
      modules: MODULES.filter((m) => m.group === group),
    }));
  }, []);

  const totalModules = MODULES.length;
  const totalGroups = GROUPS.length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings" />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard
          icon={<Settings size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Setting Modules"
          value={String(totalModules)}
          delta="All settings"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Shield size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Security Modules"
          value="5"
          delta="Audit, 2FA, sessions"
          deltaTone="up"
        />
        <StatCard
          icon={<Building2 size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Setting Groups"
          value={String(totalGroups)}
          delta="Organized categories"
          deltaTone="neutral"
        />
      </div>

      {/* Groups */}
      <div className="space-y-5">
        {groupedModules.map(({ group, modules }) => (
          <section key={group} className="card overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700/60">
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">{group}</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                {modules.length} setting{modules.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {modules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={mod.label}
                    href={mod.href}
                    className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:border-gold/50 dark:hover:border-gold/50 transition group"
                  >
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: mod.bg, color: mod.color }}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 group-hover:text-gold transition">
                        {mod.label}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {mod.description}
                      </p>
                    </div>
                    <ArrowRight size={14} className="mt-1 shrink-0 text-slate-300 group-hover:text-gold transition" />
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}


"use client";

import Link from "next/link";
import { Cloud, Database, ArrowRight, HardDrive, RefreshCw, Shield } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "Cloud Backup",
    href: "/settings/cloud-backup",
    icon: Cloud,
    description: "Configure automated cloud backup schedules and retention policies",
    color: "#2563EB",
    bg: "#DBEAFE",
  },
  {
    label: "Disaster Recovery",
    href: "/settings/disaster-recovery",
    icon: Database,
    description: "Plan and manage disaster recovery procedures and restore points",
    color: "#D97706",
    bg: "#FEF3C7",
  },
];

export default function SettingsBackupPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings · Backup & Recovery" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={<Cloud size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Backup Modules" value="2" delta="Data protection" deltaTone="neutral" />
        <StatCard icon={<HardDrive size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Auto Backup" value="Cloud-based" delta="Scheduled backups" deltaTone="up" />
        <StatCard icon={<RefreshCw size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Recovery" value="DR ready" delta="Business continuity" deltaTone="neutral" />
      </div>

      <section className="card p-4">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Backup & Recovery Modules</h2>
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


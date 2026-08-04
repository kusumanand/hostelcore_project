"use client";

import Link from "next/link";
import { Shield, Lock, Database, Monitor, Globe, ArrowRight, Fingerprint, History, MapPin } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "Audit Logs",
    href: "/settings/audit-logs",
    icon: Database,
    description: "View comprehensive system activity and change history logs",
    color: "#4338CA",
    bg: "#EEF0FD",
  },
  {
    label: "Session Management",
    href: "/settings/sessions",
    icon: Shield,
    description: "Monitor and manage active user sessions across the system",
    color: "#059669",
    bg: "#E6F7EF",
  },
  {
    label: "Device Login History",
    href: "/settings/device-history",
    icon: Monitor,
    description: "Track user device access patterns and login history",
    color: "#B6852A",
    bg: "#FBF1DD",
  },
  {
    label: "IP Tracking",
    href: "/settings/ip-tracking",
    icon: MapPin,
    description: "Monitor IP addresses and geographic access patterns",
    color: "#DC2626",
    bg: "#FEE2E2",
  },
  {
    label: "Two Factor Authentication",
    href: "/settings/two-factor",
    icon: Lock,
    description: "Enable 2FA with TOTP, SMS, or email verification",
    color: "#7C3AED",
    bg: "#F1E9FE",
  },
];

export default function SettingsSecurityPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings · Security" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={<Shield size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Security Modules" value="5" delta="Protection layers" deltaTone="neutral" />
        <StatCard icon={<Lock size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Authentication" value="2FA Ready" delta="Enhanced security" deltaTone="up" />
        <StatCard icon={<Fingerprint size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Monitoring" value="Audit trail" delta="Full visibility" deltaTone="neutral" />
      </div>

      <section className="card p-4">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Security Modules</h2>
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


"use client";

import Link from "next/link";
import { Building2, Bell, Mail, Settings, ArrowRight, FileText, MessageSquare, Sliders } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "Organization Settings",
    href: "/settings/organization",
    icon: Building2,
    description: "Configure your organization profile, branding, and contact information",
    color: "#0891B2",
    bg: "#CFFAFE",
  },
  {
    label: "Notification Settings",
    href: "/settings/notifications",
    icon: Bell,
    description: "Configure system notifications, alerts, and delivery preferences",
    color: "#4338CA",
    bg: "#EEF0FD",
  },
  {
    label: "Email & SMS Configuration",
    href: "/settings/email-sms",
    icon: Mail,
    description: "Set up SMTP email and SMS gateway for automated communications",
    color: "#059669",
    bg: "#E6F7EF",
  },
  {
    label: "Report Builder",
    href: "/settings/report-builder",
    icon: FileText,
    description: "Create custom reports with a drag-and-drop visual builder",
    color: "#B6852A",
    bg: "#FBF1DD",
  },
];

export default function SettingsGeneralPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings · General Settings" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={<Settings size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="General Modules" value="4" delta="Platform config" deltaTone="neutral" />
        <StatCard icon={<MessageSquare size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Communications" value="Email+SMS" delta="Multi-channel" deltaTone="up" />
        <StatCard icon={<Sliders size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Customization" value="Branding" delta="Organization profile" deltaTone="neutral" />
      </div>

      <section className="card p-4">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">General Settings Modules</h2>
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


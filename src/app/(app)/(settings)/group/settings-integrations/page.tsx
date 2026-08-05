"use client";

import Link from "next/link";
import { Puzzle, Globe, ArrowRight, Cpu, Network, Code } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "API Marketplace",
    href: "/settings/api-marketplace",
    icon: Puzzle,
    description: "Browse, discover, and integrate third-party APIs and services",
    color: "#4338CA",
    bg: "#EEF0FD",
  },
  {
    label: "Third-Party Integrations",
    href: "/settings/integrations",
    icon: Globe,
    description: "Connect with external platforms like payment gateways, SMS, email",
    color: "#059669",
    bg: "#E6F7EF",
  },
];

export default function SettingsIntegrationsPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings · Integrations" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={<Puzzle size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Integration Modules" value="2" delta="Extend platform" deltaTone="neutral" />
        <StatCard icon={<Code size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="API Ready" value="RESTful" delta="Standard endpoints" deltaTone="up" />
        <StatCard icon={<Network size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Extensible" value="Plugin-based" delta="Third-party support" deltaTone="neutral" />
      </div>

      <section className="card p-4">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Integration Modules</h2>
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


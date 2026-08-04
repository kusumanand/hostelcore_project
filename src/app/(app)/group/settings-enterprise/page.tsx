"use client";

import Link from "next/link";
import { Building2, Globe, Monitor, RefreshCw, ArrowRight, Store, Languages, DollarSign } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const MODULES = [
  {
    label: "Multi Hostel Management",
    href: "/settings/multi-hostel",
    icon: Building2,
    description: "Manage multiple hostel properties under a single system",
    color: "#7C3AED",
    bg: "#F1E9FE",
  },
  {
    label: "Branch Management",
    href: "/settings/branch-management",
    icon: Globe,
    description: "Configure branch offices and regional operational settings",
    color: "#0D9488",
    bg: "#E7F8F5",
  },
  {
    label: "White Label SaaS",
    href: "/settings/white-label",
    icon: Monitor,
    description: "Brand the platform with your own logo, domain, and color scheme",
    color: "#EA580C",
    bg: "#FFF7ED",
  },
  {
    label: "Franchise Management",
    href: "/settings/franchise",
    icon: Store,
    description: "Manage franchise partners and multi-site hostel operations",
    color: "#2563EB",
    bg: "#DBEAFE",
  },
  {
    label: "Multi Language",
    href: "/settings/multi-language",
    icon: Languages,
    description: "Enable multilingual interface support for diverse user base",
    color: "#D97706",
    bg: "#FEF3C7",
  },
  {
    label: "Multi Currency",
    href: "/settings/multi-currency",
    icon: DollarSign,
    description: "Configure multi-currency support for financial transactions",
    color: "#0891B2",
    bg: "#CFFAFE",
  },
];

export default function SettingsEnterprisePage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · System Settings · Enterprise Settings" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard icon={<Building2 size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Enterprise Modules" value="6" delta="Business features" deltaTone="neutral" />
        <StatCard icon={<Globe size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Scalability" value="Multi-site" delta="Unlimited properties" deltaTone="up" />
        <StatCard icon={<RefreshCw size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Localization" value="Languages" delta="Regional adaptation" deltaTone="neutral" />
      </div>

      <section className="card p-4">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Enterprise Settings Modules</h2>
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


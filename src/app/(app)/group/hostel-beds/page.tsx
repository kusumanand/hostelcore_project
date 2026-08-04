"use client";

import Link from "next/link";
import {
  BedDouble,
  ArrowRight,
  LucideIcon,
  CheckCircle2,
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
  { label: "Bed Allocation", href: "/beds", icon: BedDouble, description: "Allocate beds to residents and manage assignments", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Bed Availability", href: "/hostel/bed-availability", icon: CheckCircle2, description: "Real-time bed availability across all blocks", color: "#059669", bgColor: "#E6F7EF" },
];

export default function HostelBedsHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Beds" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <StatCard icon={<BedDouble size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Beds" value="1,224" delta="All blocks" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available Beds" value="124" delta="Ready to allot" deltaTone="up" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark dark:group-hover:text-gold shrink-0 mt-1 transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import {
  Wrench,
  Sparkles,
  Zap,
  FileText,
  Hammer,
  Truck,
  ClipboardList,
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
  { label: "Room Maintenance", href: "/maintenance", icon: Wrench, description: "Track and resolve room maintenance requests", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Cleaning Schedule", href: "/hostel/cleaning-schedule", icon: Sparkles, description: "Room and common area cleaning schedules", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Electricity Reading", href: "/hostel/electricity-reading", icon: Zap, description: "Track electricity meter readings and usage", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Damage History", href: "/hostel/damage-history", icon: FileText, description: "Property damage records and resolution", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Preventive Maintenance", href: "/hostel/preventive-maintenance", icon: Hammer, description: "Scheduled inspections and preventive tasks", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "AMC Tracking", href: "/ops/amc-tracking", icon: ClipboardList, description: "Annual maintenance contracts tracking", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Vendor Assignment", href: "/hostel/vendor-assignment", icon: Truck, description: "Assign vendors and track work orders", color: "#0369A1", bgColor: "#E3F2FB" },
];

export default function HostelMaintenanceHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Maintenance" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Wrench size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Open Requests" value="12" delta="Pending resolution" deltaTone="down" />
        <StatCard icon={<Sparkles size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Cleaning Done" value="24" delta="Today" deltaTone="up" />
        <StatCard icon={<Zap size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Elec. Readings" value="18" delta="This week" deltaTone="neutral" />
        <StatCard icon={<Hammer size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Scheduled PM" value="5" delta="Upcoming tasks" deltaTone="neutral" />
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
                <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark dark:group-hover:text-gold shrink-0 mt-1 transition-colors" />
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}

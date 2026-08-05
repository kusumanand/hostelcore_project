"use client";
import Link from "next/link";
import { Building2, BedDouble, Wrench, DoorOpen, ArrowRight, LucideIcon, LayoutGrid } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HubModule[] = [
  { label: "Building Management", href: "/group/hostel-buildings", icon: Building2, description: "Blocks, floors and building configuration", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Rooms", href: "/group/hostel-rooms", icon: DoorOpen, description: "Room allocation, transfers, guest bookings and vacancy tracking", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Beds", href: "/group/hostel-beds", icon: BedDouble, description: "Bed allocation and availability tracking", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Maintenance", href: "/group/hostel-maintenance", icon: Wrench, description: "Room maintenance, cleaning, electricity and preventive maintenance", color: "#DC2626", bgColor: "#FEE2E2" },
];
export default function HostelManagementHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Building2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Blocks" value="6" delta="Active" deltaTone="up" />
        <StatCard icon={<DoorOpen size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Rooms" value="240" delta="Occupied 210" deltaTone="neutral" />
        <StatCard icon={<BedDouble size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Beds" value="480" delta="Available 60" deltaTone="neutral" />
        <StatCard icon={<Wrench size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Open Requests" value="12" delta="Needs attention" deltaTone="down" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {MODULES.map((m) => { const I=m.icon; return (
          <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{backgroundColor:m.bgColor,color:m.color}}><I size={24} /></div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{m.description}</p>
              </div>
              <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark shrink-0 mt-1 transition-colors" />
            </div>
          </Link>
        );})}
      </div>
    </main>
  );
}
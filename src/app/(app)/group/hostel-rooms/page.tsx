"use client";
import Link from "next/link";
import { DoorOpen, ArrowRightLeft, BedDouble, UserPlus, ArrowRight, LucideIcon, Sparkles } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface HubModule { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HubModule[] = [
  { label: "Room Management", href: "/rooms", icon: DoorOpen, description: "Manage room inventory, configuration and room details", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Room Allocation", href: "/room-allocation", icon: UserPlus, description: "Allocate rooms to residents and manage assignments", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Room Transfer", href: "/hostel/room-transfer", icon: ArrowRightLeft, description: "Process room transfers and change requests", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Guest Room Booking", href: "/hostel/guest-room-booking", icon: BedDouble, description: "Book guest rooms for visitors and parents", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Vacancy Tracking", href: "/hostel/vacancy-tracking", icon: DoorOpen, description: "Track room and bed vacancies across blocks", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Smart Allocation", href: "/hostel/smart-allocation", icon: Sparkles, description: "AI-assisted smart room allocation", color: "#0EA5E9", bgColor: "#E0F2FE" },
];
export default function HostelRoomsHubPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Rooms" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<DoorOpen size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Rooms" value="240" delta="Occupied 210" deltaTone="neutral" />
        <StatCard icon={<BedDouble size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Available Beds" value="60" delta="Ready" deltaTone="up" />
        <StatCard icon={<ArrowRightLeft size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Transfer Requests" value="8" delta="Pending" deltaTone="neutral" />
        <StatCard icon={<UserPlus size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Occupancy" value="87%" delta="210 / 240" deltaTone="neutral" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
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
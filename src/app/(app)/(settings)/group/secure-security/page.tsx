"use client";
import Link from "next/link";
import { Shield, ArrowRight, LucideIcon, LogIn, Camera, Fingerprint, Moon, Bell, Radio, Monitor } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Gate Pass", href: "/gate-entry", icon: LogIn, description: "Gate entry and exit management", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Check-In / Check-Out", href: "/secure/check-in-out", icon: LogIn, description: "Student check-in and check-out", color: "#059669", bgColor: "#E6F7EF" },
  { label: "CCTV Integration", href: "/cctv-logs", icon: Camera, description: "CCTV camera feeds and logs", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "RFID Access", href: "/secure/rfid-access", icon: Fingerprint, description: "RFID-based access control", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Curfew Monitoring", href: "/secure/curfew-monitoring", icon: Moon, description: "Curfew compliance tracking", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "SOS Alert", href: "/secure/sos-alert", icon: Bell, description: "Emergency SOS alert system", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Device Logs", href: "/secure/device-logs", icon: Monitor, description: "Security device activity logs", color: "#EA580C", bgColor: "#FFF7ED" },
];
export default function SecureSecurityPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Security & Attendance · Security" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<LogIn size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Gate Entries" value="245" delta="Today" deltaTone="neutral" />
      <StatCard icon={<Camera size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="CCTV Cameras" value="48" delta="Active feeds" deltaTone="up" />
      <StatCard icon={<Moon size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Curfew Check" value="950" delta="In premises" deltaTone="up" />
      <StatCard icon={<Bell size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="SOS Alerts" value="0" delta="No active alerts" deltaTone="up" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {MODULES.map((m) => { const I=m.icon; return (
        <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md transition-all duration-200">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{backgroundColor:m.bgColor,color:m.color}}><I size={24} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{m.description}</p>
            </div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark shrink-0 mt-1 transition-colors" />
          </div>
        </Link>
      );})}
    </div>
  </main>
); }

"use client";
import Link from "next/link";
import { Fingerprint, ArrowRight, LucideIcon, Shield, Users, Camera, MapPin, QrCode, Moon, BellOff, LogIn } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Attendance", href: "/group/secure-attendance", icon: QrCode, description: "QR, face, and biometric attendance systems", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Visitors", href: "/group/secure-visitors", icon: Users, description: "Visitor registration, passes and tracking", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Security", href: "/group/secure-security", icon: Shield, description: "Gate pass, CCTV, RFID and curfew monitoring", color: "#7C3AED", bgColor: "#F1E9FE" },
];
export default function SecurityAttendanceHubPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Security & Attendance" />
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard icon={<QrCode size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Today Present" value="1,080" delta="88% attendance" deltaTone="up" />
      <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Visitors Today" value="38" delta="Checked in" deltaTone="up" />
      <StatCard icon={<Shield size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Security Alerts" value="2" delta="Flagged entries" deltaTone="down" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {MODULES.map((m) => { const I=m.icon; return (
        <Link key={m.href} href={m.href} className="card p-5 group hover:shadow-md transition-all duration-200">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{backgroundColor:m.bgColor,color:m.color}}><I size={28} /></div>
            <div>
              <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white group-hover:text-gold-dark transition-colors">{m.label}</h3>
              <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">{m.description}</p>
            </div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-gold-dark transition-colors" />
          </div>
        </Link>
      );})}
    </div>
  </main>
); }

"use client";
import Link from "next/link";
import { QrCode, ArrowRight, LucideIcon, Camera, MapPin, Moon, BellOff, Fingerprint } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "QR Attendance", href: "/attendance", icon: QrCode, description: "QR code based attendance marking", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "Face Attendance", href: "/secure/face-attendance", icon: Camera, description: "Face recognition attendance system", color: "#059669", bgColor: "#E6F7EF" },
  { label: "Biometric Integration", href: "/biometric", icon: Fingerprint, description: "Biometric device integration", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Geo Fencing", href: "/secure/geo-fencing", icon: MapPin, description: "Location-based attendance validation", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Live Location", href: "/secure/live-location", icon: MapPin, description: "Real-time location tracking", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Night Roll Call", href: "/secure/night-roll-call", icon: Moon, description: "Night-time attendance verification", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Auto Absent", href: "/secure/auto-absent", icon: BellOff, description: "Automatic absent marking system", color: "#EA580C", bgColor: "#FFF7ED" },
];
export default function SecureAttendancePage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Security & Attendance · Attendance Systems" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<Camera size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Today Present" value="1,080" delta="88% attendance" deltaTone="up" />
      <StatCard icon={<Moon size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Night Roll Call" value="950" delta="Checked in" deltaTone="neutral" />
      <StatCard icon={<BellOff size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Auto Absent" value="45" delta="Marked today" deltaTone="down" />
      <StatCard icon={<Fingerprint size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Biometric Users" value="1,200" delta="Registered" deltaTone="up" />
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

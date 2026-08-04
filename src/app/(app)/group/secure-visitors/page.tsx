"use client";
import Link from "next/link";
import { Users, ArrowRight, LucideIcon, QrCode, ShieldCheck, Camera, History, Ban, Car, Package, ClipboardList } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
interface HM { label: string; href: string; icon: LucideIcon; description: string; color: string; bgColor: string; }
const MODULES: HM[] = [
  { label: "Visitor Registration", href: "/visitors", icon: Users, description: "Register new visitors at gate", color: "#4338CA", bgColor: "#EEF0FD" },
  { label: "QR Visitor Pass", href: "/secure/qr-visitor-pass", icon: QrCode, description: "Generate QR-based visitor passes", color: "#059669", bgColor: "#E6F7EF" },
  { label: "OTP Verification", href: "/secure/otp-verification", icon: ShieldCheck, description: "OTP-based visitor verification", color: "#7C3AED", bgColor: "#F1E9FE" },
  { label: "Face Capture", href: "/secure/face-capture", icon: Camera, description: "Capture visitor face for records", color: "#B6852A", bgColor: "#FBF1DD" },
  { label: "Visitor Approval", href: "/secure/visitor-approval", icon: ClipboardList, description: "Approve or reject visitor requests", color: "#0D9488", bgColor: "#E7F8F5" },
  { label: "Visitor History", href: "/secure/visitor-history", icon: History, description: "Complete visitor log history", color: "#0369A1", bgColor: "#E3F2FB" },
  { label: "Visitor Blacklist", href: "/secure/visitor-blacklist", icon: Ban, description: "Block unwanted visitors", color: "#DC2626", bgColor: "#FEE2E2" },
  { label: "Vehicle Entry", href: "/secure/vehicle-entry", icon: Car, description: "Vehicle registration and tracking", color: "#9333EA", bgColor: "#F3E8FF" },
  { label: "Courier Management", href: "/secure/courier-management", icon: Package, description: "Track incoming and outgoing couriers", color: "#EA580C", bgColor: "#FFF7ED" },
];
export default function SecureVisitorsPage() { return (
  <main className="flex-1 overflow-y-auto p-5 space-y-5">
    <WelcomeHeader subtitle="HostelCore · Security & Attendance · Visitors" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Visitors Today" value="38" delta="Checked in" deltaTone="up" />
      <StatCard icon={<ClipboardList size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Pending Approvals" value="5" delta="Awaiting action" deltaTone="neutral" />
      <StatCard icon={<History size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="This Week" value="215" delta="Total visitors" deltaTone="up" />
      <StatCard icon={<Ban size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Blacklisted" value="12" delta="Blocked entries" deltaTone="down" />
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

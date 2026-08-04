"use client";

import { useState, useMemo } from "react";
import {
  UserCheck2,
  Search,
  RefreshCw,
  User,
  Clock,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  Phone,
  MapPin,
  Camera,
  QrCode,
  Shield,
  Ban,
  Truck,
  Plus,
  Filter,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface VisitorEntry {
  id: string;
  visitorName: string;
  phone: string;
  idType: string;
  idNumber: string;
  purpose: string;
  residentToMeet: string;
  residentRoom: string;
  vehicleNumber: string;
  inTime: string;
  outTime: string | null;
  status: "checked-in" | "checked-out" | "pending" | "blacklisted";
  approvalStatus: "approved" | "pending" | "rejected";
  qrCode: string;
}

const VISITORS: VisitorEntry[] = [
  { id: "VIS-001", visitorName: "Rajesh Sharma", phone: "+91-98765-43210", idType: "Aadhar", idNumber: "1234-5678-9012", purpose: "Family Visit", residentToMeet: "Rahul Sharma", residentRoom: "A-101", vehicleNumber: "UP 32 AB 1234", inTime: "2026-04-05 10:30", outTime: "2026-04-05 14:00", status: "checked-out", approvalStatus: "approved", qrCode: "QR-VIS-001" },
  { id: "VIS-002", visitorName: "Priya Patel", phone: "+91-87654-32109", idType: "Driving License", idNumber: "DL-2026-98765", purpose: "Friend Visit", residentToMeet: "Sneha Patel", residentRoom: "B-205", vehicleNumber: "", inTime: "2026-04-06 15:00", outTime: null, status: "checked-in", approvalStatus: "approved", qrCode: "QR-VIS-002" },
  { id: "VIS-003", visitorName: "Amit Verma", phone: "+91-76543-21098", idType: "PAN Card", idNumber: "ABCDE1234F", purpose: "Delivery", residentToMeet: "Vikram Joshi", residentRoom: "C-201", vehicleNumber: "UP 32 CD 5678", inTime: "2026-04-06 09:15", outTime: "2026-04-06 09:45", status: "checked-out", approvalStatus: "approved", qrCode: "QR-VIS-003" },
  { id: "VIS-004", visitorName: "Neha Gupta", phone: "+91-65432-10987", idType: "Aadhar", idNumber: "9876-5432-1098", purpose: "Family Visit", residentToMeet: "Neha Gupta", residentRoom: "A-203", vehicleNumber: "", inTime: "2026-04-07 11:00", outTime: null, status: "checked-in", approvalStatus: "approved", qrCode: "QR-VIS-004" },
  { id: "VIS-005", visitorName: "Sunil Kumar", phone: "+91-54321-09876", idType: "Voter ID", idNumber: "VOT-2026-12345", purpose: "Interview", residentToMeet: "Warden", residentRoom: "Admin Office", vehicleNumber: "UP 32 EF 9012", inTime: "", outTime: null, status: "pending", approvalStatus: "pending", qrCode: "QR-VIS-005" },
  { id: "VIS-006", visitorName: "Rohit Singh", phone: "+91-43210-98765", idType: "Aadhar", idNumber: "4567-8901-2345", purpose: "Friend Visit", residentToMeet: "Rohit Singh", residentRoom: "B-106", vehicleNumber: "", inTime: "2026-04-07 17:30", outTime: null, status: "checked-in", approvalStatus: "approved", qrCode: "QR-VIS-006" },
  { id: "VIS-007", visitorName: "Unknown Person", phone: "+91-32109-87654", idType: "None", idNumber: "—", purpose: "Suspicious Activity", residentToMeet: "None", residentRoom: "", vehicleNumber: "UP 32 GH 3456", inTime: "2026-04-04 22:00", outTime: "2026-04-04 22:30", status: "blacklisted", approvalStatus: "rejected", qrCode: "QR-VIS-007" },
  { id: "VIS-008", visitorName: "Karan Mehta", phone: "+91-21098-76543", idType: "Driving License", idNumber: "DL-2026-54321", purpose: "Delivery - Food", residentToMeet: "Priya Singh", residentRoom: "B-205", vehicleNumber: "UP 32 IJ 7890", inTime: "2026-04-07 12:00", outTime: "2026-04-07 12:20", status: "checked-out", approvalStatus: "approved", qrCode: "QR-VIS-008" },
];

export default function VisitorsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return VISITORS.filter((v) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = v.visitorName.toLowerCase().includes(q) || v.id.toLowerCase().includes(q) || v.residentToMeet.toLowerCase().includes(q) || v.phone.includes(q);
      const matchesStatus = statusFilter === "All" || v.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const checkedIn = VISITORS.filter((v) => v.status === "checked-in").length;
  const checkedOut = VISITORS.filter((v) => v.status === "checked-out").length;
  const pending = VISITORS.filter((v) => v.status === "pending").length;
  const blacklisted = VISITORS.filter((v) => v.status === "blacklisted").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      "checked-in": "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      "checked-out": "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400",
      pending: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      blacklisted: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.pending;
  };

  const approvalBadge = (status: string) => {
    const styles: Record<string, string> = {
      approved: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      pending: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      rejected: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.pending;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Visitors" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<UserCheck2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Visitors" value={String(VISITORS.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<ArrowDownLeft size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Checked In" value={String(checkedIn)} delta="Currently inside" deltaTone="up" />
        <StatCard icon={<ArrowUpRight size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Checked Out" value={String(checkedOut)} delta="Departed" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Pending" value={String(pending)} delta="Awaiting approval" deltaTone="neutral" />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <Link href="/secure/qr-visitor-pass" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><QrCode size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">QR Pass</span>
        </Link>
        <Link href="/secure/otp-verification" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Shield size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">OTP Verify</span>
        </Link>
        <Link href="/secure/face-capture" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Camera size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Face Capture</span>
        </Link>
        <Link href="/secure/visitor-approval" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><CheckCircle2 size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Approvals</span>
        </Link>
        <Link href="/secure/visitor-blacklist" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Ban size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Blacklist</span>
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <Link href="/secure/visitor-history" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Clock size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">History</span>
        </Link>
        <Link href="/secure/vehicle-entry" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Truck size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Vehicles</span>
        </Link>
        <Link href="/secure/courier-management" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Package size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Couriers</span>
        </Link>
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name, ID, resident..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="checked-in">Checked In</option>
            <option value="checked-out">Checked Out</option>
            <option value="pending">Pending</option>
            <option value="blacklisted">Blacklisted</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Visitor</th>
                <th className="px-4 py-3 font-semibold">ID Proof</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
                <th className="px-4 py-3 font-semibold">Meeting</th>
                <th className="px-4 py-3 font-semibold">In Time</th>
                <th className="px-4 py-3 font-semibold">Out Time</th>
                <th className="px-4 py-3 font-semibold">Approval</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((v) => (
                <tr key={v.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{v.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">{v.visitorName}</p>
                    <p className="text-[10px] text-slate-400">{v.phone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">{v.idType}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{v.idNumber}</p>
                  </td>
                  <td className="px-4 py-3">{v.purpose}</td>
                  <td className="px-4 py-3">
                    <p className="text-slate-700 dark:text-slate-200">{v.residentToMeet}</p>
                    <p className="text-[10px] text-slate-400">{v.residentRoom}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{v.inTime || <span className="text-slate-400">—</span>}</td>
                  <td className="px-4 py-3 text-slate-500">{v.outTime || <span className="text-slate-400">—</span>}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-medium ${approvalBadge(v.approvalStatus)}`}>
                      {v.approvalStatus.charAt(0).toUpperCase() + v.approvalStatus.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(v.status)}`}>
                      {v.status === "checked-in" ? "Checked In" : v.status === "checked-out" ? "Checked Out" : v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-[13px] text-slate-400">No visitors found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

function Package({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16.5 9.4 7.55 4.24" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  HeartPulse,
  Search,
  RefreshCw,
  User,
  CalendarDays,
  Activity,
  Thermometer,
  Weight,
  Droplets,
  Plus,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Stethoscope,
  Pill,
  Syringe,
  Ambulance,
  Building2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface HealthRecord {
  id: string;
  residentName: string;
  residentId: string;
  bloodGroup: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  allergies: string[];
  chronicConditions: string[];
  lastCheckup: string;
  nextCheckup: string;
  status: "fit" | "attention" | "critical";
}

const HEALTH_RECORDS: HealthRecord[] = [
  { id: "HR-001", residentName: "Rahul Sharma", residentId: "STU-001", bloodGroup: "O+", age: 21, gender: "Male", height: 175, weight: 72, allergies: ["Pollen", "Dust"], chronicConditions: [], lastCheckup: "2026-03-15", nextCheckup: "2026-06-15", status: "fit" },
  { id: "HR-002", residentName: "Priya Singh", residentId: "STU-002", bloodGroup: "A+", age: 20, gender: "Female", height: 162, weight: 55, allergies: ["Peanuts"], chronicConditions: ["Asthma"], lastCheckup: "2026-02-20", nextCheckup: "2026-05-20", status: "attention" },
  { id: "HR-003", residentName: "Amit Kumar", residentId: "STU-003", bloodGroup: "B+", age: 22, gender: "Male", height: 180, weight: 78, allergies: [], chronicConditions: [], lastCheckup: "2026-04-01", nextCheckup: "2026-07-01", status: "fit" },
  { id: "HR-004", residentName: "Sneha Patel", residentId: "STU-004", bloodGroup: "AB+", age: 19, gender: "Female", height: 158, weight: 52, allergies: ["Shellfish"], chronicConditions: ["Diabetes Type 1"], lastCheckup: "2026-01-10", nextCheckup: "2026-04-10", status: "critical" },
  { id: "HR-005", residentName: "Vikram Joshi", residentId: "STU-005", bloodGroup: "O-", age: 23, gender: "Male", height: 172, weight: 68, allergies: [], chronicConditions: ["Hypertension"], lastCheckup: "2026-03-28", nextCheckup: "2026-06-28", status: "attention" },
  { id: "HR-006", residentName: "Neha Gupta", residentId: "STU-006", bloodGroup: "A-", age: 20, gender: "Female", height: 165, weight: 58, allergies: ["Penicillin"], chronicConditions: [], lastCheckup: "2026-03-05", nextCheckup: "2026-06-05", status: "fit" },
  { id: "HR-007", residentName: "Rohit Singh", residentId: "STU-007", bloodGroup: "B-", age: 21, gender: "Male", height: 178, weight: 75, allergies: [], chronicConditions: [], lastCheckup: "2026-04-02", nextCheckup: "2026-07-02", status: "fit" },
  { id: "HR-008", residentName: "Priya Mehta", residentId: "STU-008", bloodGroup: "O+", age: 22, gender: "Female", height: 160, weight: 54, allergies: ["Latex"], chronicConditions: ["Thyroid"], lastCheckup: "2026-02-15", nextCheckup: "2026-05-15", status: "attention" },
];

export default function HealthWellnessPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return HEALTH_RECORDS.filter((r) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = r.residentName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.bloodGroup.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const fitCount = HEALTH_RECORDS.filter((r) => r.status === "fit").length;
  const attentionCount = HEALTH_RECORDS.filter((r) => r.status === "attention").length;
  const criticalCount = HEALTH_RECORDS.filter((r) => r.status === "critical").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      fit: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      attention: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      critical: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.fit;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Health & Wellness" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<HeartPulse size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Records" value={String(HEALTH_RECORDS.length)} delta="Residents tracked" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Fit" value={String(fitCount)} delta={`${Math.round((fitCount / HEALTH_RECORDS.length) * 100)}%`} deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Needs Attention" value={String(attentionCount)} delta="Follow-up required" deltaTone="neutral" />
        <StatCard icon={<Ambulance size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Critical" value={String(criticalCount)} delta="Immediate care needed" deltaTone="neutral" />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link href="/health/vaccination" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Syringe size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Vaccination</span>
        </Link>
        <Link href="/health/medicine-reminder" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Pill size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Medicine Reminder</span>
        </Link>
        <Link href="/health/emergencies" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Ambulance size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Emergencies</span>
        </Link>
        <Link href="/health/hospital-tieups" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Building2 size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Hospital Tie-Ups</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name, ID, blood group..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="fit">Fit</option>
            <option value="attention">Needs Attention</option>
            <option value="critical">Critical</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Health Records Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Blood Group</th>
                <th className="px-4 py-3 font-semibold">Age/Gender</th>
                <th className="px-4 py-3 font-semibold">Height/Weight</th>
                <th className="px-4 py-3 font-semibold">Allergies</th>
                <th className="px-4 py-3 font-semibold">Conditions</th>
                <th className="px-4 py-3 font-semibold">Last Checkup</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((record) => (
                <tr key={record.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{record.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">{record.residentName}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{record.residentId}</p>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{record.bloodGroup}</td>
                  <td className="px-4 py-3">{record.age} / {record.gender}</td>
                  <td className="px-4 py-3">{record.height}cm / {record.weight}kg</td>
                  <td className="px-4 py-3">
                    {record.allergies.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {record.allergies.map((a) => (
                          <span key={a} className="inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-medium bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">{a}</span>
                        ))}
                      </div>
                    ) : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    {record.chronicConditions.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {record.chronicConditions.map((c) => (
                          <span key={c} className="inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-medium bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300">{c}</span>
                        ))}
                      </div>
                    ) : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="px-4 py-3 text-slate-500">{record.lastCheckup}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(record.status)}`}>
                      {record.status === "fit" ? "Fit" : record.status === "attention" ? "Attention" : "Critical"}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-[13px] text-slate-400">No health records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Blood Group Distribution */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Blood Group Distribution</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => {
            const count = HEALTH_RECORDS.filter((r) => r.bloodGroup === bg).length;
            if (count === 0) return null;
            return (
              <div key={bg} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Blood Group</p>
                <p className="text-[18px] font-bold text-slate-800 dark:text-white mt-1">{bg}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{count} resident{count > 1 ? "s" : ""}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
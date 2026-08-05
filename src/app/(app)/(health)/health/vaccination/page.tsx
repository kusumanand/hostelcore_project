"use client";

import { useState, useMemo } from "react";
import {
  Syringe,
  Search,
  RefreshCw,
  User,
  CalendarDays,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Shield,
  Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface VaccinationRecord {
  id: string;
  residentName: string;
  residentId: string;
  vaccineName: string;
  doseNumber: number;
  totalDoses: number;
  scheduledDate: string;
  administeredDate: string | null;
  administeredBy: string;
  status: "completed" | "scheduled" | "overdue" | "missed";
  sideEffects: string;
  batchNumber: string;
  hospital: string;
}

const VACCINATIONS: VaccinationRecord[] = [
  { id: "VAC-001", residentName: "Rahul Sharma", residentId: "STU-001", vaccineName: "COVID-19 Booster", doseNumber: 3, totalDoses: 3, scheduledDate: "2026-03-01", administeredDate: "2026-03-01", administeredBy: "Dr. Mehta", status: "completed", sideEffects: "None", batchNumber: "COV-2026-001", hospital: "City Hospital" },
  { id: "VAC-002", residentName: "Priya Singh", residentId: "STU-002", vaccineName: "Hepatitis B", doseNumber: 2, totalDoses: 3, scheduledDate: "2026-04-10", administeredDate: null, administeredBy: "—", status: "scheduled", sideEffects: "—", batchNumber: "HEP-2026-002", hospital: "University Health Center" },
  { id: "VAC-003", residentName: "Amit Kumar", residentId: "STU-003", vaccineName: "Typhoid", doseNumber: 1, totalDoses: 1, scheduledDate: "2026-02-15", administeredDate: "2026-02-15", administeredBy: "Dr. Sharma", status: "completed", sideEffects: "Mild fever", batchNumber: "TYPH-2026-003", hospital: "City Hospital" },
  { id: "VAC-004", residentName: "Sneha Patel", residentId: "STU-004", vaccineName: "COVID-19 Booster", doseNumber: 3, totalDoses: 3, scheduledDate: "2026-01-20", administeredDate: null, administeredBy: "—", status: "missed", sideEffects: "—", batchNumber: "COV-2026-004", hospital: "City Hospital" },
  { id: "VAC-005", residentName: "Vikram Joshi", residentId: "STU-005", vaccineName: "Hepatitis B", doseNumber: 1, totalDoses: 3, scheduledDate: "2026-03-25", administeredDate: "2026-03-25", administeredBy: "Nurse Priya", status: "completed", sideEffects: "None", batchNumber: "HEP-2026-005", hospital: "University Health Center" },
  { id: "VAC-006", residentName: "Neha Gupta", residentId: "STU-006", vaccineName: "Influenza", doseNumber: 1, totalDoses: 1, scheduledDate: "2026-04-15", administeredDate: null, administeredBy: "—", status: "scheduled", sideEffects: "—", batchNumber: "FLU-2026-006", hospital: "City Hospital" },
  { id: "VAC-007", residentName: "Rohit Singh", residentId: "STU-007", vaccineName: "Hepatitis B", doseNumber: 3, totalDoses: 3, scheduledDate: "2026-03-05", administeredDate: "2026-03-05", administeredBy: "Dr. Mehta", status: "completed", sideEffects: "None", batchNumber: "HEP-2026-007", hospital: "University Health Center" },
  { id: "VAC-008", residentName: "Priya Mehta", residentId: "STU-008", vaccineName: "Typhoid", doseNumber: 1, totalDoses: 1, scheduledDate: "2026-03-30", administeredDate: null, administeredBy: "—", status: "overdue", sideEffects: "—", batchNumber: "TYPH-2026-008", hospital: "City Hospital" },
  { id: "VAC-009", residentName: "Rahul Sharma", residentId: "STU-001", vaccineName: "Hepatitis B", doseNumber: 1, totalDoses: 3, scheduledDate: "2026-04-20", administeredDate: null, administeredBy: "—", status: "scheduled", sideEffects: "—", batchNumber: "HEP-2026-009", hospital: "University Health Center" },
  { id: "VAC-010", residentName: "Amit Kumar", residentId: "STU-003", vaccineName: "Influenza", doseNumber: 1, totalDoses: 1, scheduledDate: "2026-04-25", administeredDate: null, administeredBy: "—", status: "scheduled", sideEffects: "—", batchNumber: "FLU-2026-010", hospital: "City Hospital" },
];

export default function VaccinationPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return VACCINATIONS.filter((v) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = v.residentName.toLowerCase().includes(q) || v.vaccineName.toLowerCase().includes(q) || v.id.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || v.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const completedCount = VACCINATIONS.filter((v) => v.status === "completed").length;
  const scheduledCount = VACCINATIONS.filter((v) => v.status === "scheduled").length;
  const overdueCount = VACCINATIONS.filter((v) => v.status === "overdue" || v.status === "missed").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      completed: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      scheduled: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
      overdue: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      missed: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.scheduled;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Health · Vaccination Records" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Syringe size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Records" value={String(VACCINATIONS.length)} delta="All vaccinations" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={String(completedCount)} delta="Administered" deltaTone="up" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#2563EB" iconBg="#E3F2FB" label="Scheduled" value={String(scheduledCount)} delta="Upcoming" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Overdue/Missed" value={String(overdueCount)} delta="Action required" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name, vaccine, ID..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="completed">Completed</option>
            <option value="scheduled">Scheduled</option>
            <option value="overdue">Overdue</option>
            <option value="missed">Missed</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/health-wellness" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Health & Wellness
          </Link>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Vaccine</th>
                <th className="px-4 py-3 font-semibold">Dose</th>
                <th className="px-4 py-3 font-semibold">Scheduled</th>
                <th className="px-4 py-3 font-semibold">Administered</th>
                <th className="px-4 py-3 font-semibold">Batch #</th>
                <th className="px-4 py-3 font-semibold">Hospital</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((v) => (
                <tr key={v.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{v.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-700 dark:text-slate-200">{v.residentName}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{v.residentId}</p>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{v.vaccineName}</td>
                  <td className="px-4 py-3">Dose {v.doseNumber}/{v.totalDoses}</td>
                  <td className="px-4 py-3 text-slate-500">{v.scheduledDate}</td>
                  <td className="px-4 py-3 text-slate-500">{v.administeredDate || <span className="text-slate-400">—</span>}</td>
                  <td className="px-4 py-3 font-mono text-[10px] text-slate-500">{v.batchNumber}</td>
                  <td className="px-4 py-3 text-slate-500">{v.hospital}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(v.status)}`}>
                      {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-[13px] text-slate-400">No vaccination records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vaccine Summary */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Vaccine Coverage</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["COVID-19 Booster", "Hepatitis B", "Typhoid", "Influenza"].map((vaccine) => {
            const total = VACCINATIONS.filter((v) => v.vaccineName === vaccine).length;
            const completed = VACCINATIONS.filter((v) => v.vaccineName === vaccine && v.status === "completed").length;
            return (
              <div key={vaccine} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{vaccine}</p>
                <p className="text-[18px] font-bold text-slate-800 dark:text-white mt-1">{completed}/{total}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{Math.round((completed / total) * 100)}% completed</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
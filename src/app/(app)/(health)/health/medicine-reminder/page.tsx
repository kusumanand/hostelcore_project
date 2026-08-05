"use client";

import { useState, useMemo } from "react";
import {
  Pill,
  Search,
  RefreshCw,
  User,
  Clock,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  Bell,
  BellOff,
  Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface MedicineReminder {
  id: string;
  residentName: string;
  residentId: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  times: string[];
  startDate: string;
  endDate: string;
  prescribedBy: string;
  status: "active" | "completed" | "paused";
  refillReminder: boolean;
  refillDate: string;
  notes: string;
}

const REMINDERS: MedicineReminder[] = [
  { id: "MED-001", residentName: "Priya Singh", residentId: "STU-002", medicineName: "Salbutamol Inhaler", dosage: "2 puffs", frequency: "Twice daily", times: ["08:00", "20:00"], startDate: "2026-01-15", endDate: "2026-07-15", prescribedBy: "Dr. Sharma", status: "active", refillReminder: true, refillDate: "2026-04-20", notes: "Use before meals. Rinse mouth after use." },
  { id: "MED-002", residentName: "Sneha Patel", residentId: "STU-004", medicineName: "Insulin (NovoRapid)", dosage: "10 units", frequency: "Three times daily", times: ["07:30", "12:30", "19:30"], startDate: "2025-11-01", endDate: "2026-11-01", prescribedBy: "Dr. Mehta", status: "active", refillReminder: true, refillDate: "2026-04-15", notes: "Inject 15 mins before meals. Monitor blood sugar." },
  { id: "MED-003", residentName: "Vikram Joshi", residentId: "STU-005", medicineName: "Amlodipine 5mg", dosage: "1 tablet", frequency: "Once daily", times: ["08:00"], startDate: "2026-02-01", endDate: "2026-08-01", prescribedBy: "Dr. Sharma", status: "active", refillReminder: false, refillDate: "2026-05-01", notes: "Take at same time daily. Monitor BP weekly." },
  { id: "MED-004", residentName: "Priya Mehta", residentId: "STU-008", medicineName: "Thyroxine 50mcg", dosage: "1 tablet", frequency: "Once daily", times: ["06:00"], startDate: "2025-09-15", endDate: "2026-09-15", prescribedBy: "Dr. Mehta", status: "active", refillReminder: true, refillDate: "2026-04-10", notes: "Take on empty stomach, 30 mins before breakfast." },
  { id: "MED-005", residentName: "Rahul Sharma", residentId: "STU-001", medicineName: "Cetirizine 10mg", dosage: "1 tablet", frequency: "As needed", times: ["22:00"], startDate: "2026-03-01", endDate: "2026-06-01", prescribedBy: "Dr. Sharma", status: "active", refillReminder: false, refillDate: "2026-05-15", notes: "Take only when allergy symptoms appear." },
  { id: "MED-006", residentName: "Amit Kumar", residentId: "STU-003", medicineName: "Multivitamin", dosage: "1 tablet", frequency: "Once daily", times: ["09:00"], startDate: "2026-01-01", endDate: "2026-04-01", prescribedBy: "Dr. Mehta", status: "completed", refillReminder: false, refillDate: "2026-03-15", notes: "Take with food." },
  { id: "MED-007", residentName: "Neha Gupta", residentId: "STU-006", medicineName: "Amoxicillin 500mg", dosage: "1 capsule", frequency: "Three times daily", times: ["08:00", "14:00", "20:00"], startDate: "2026-03-28", endDate: "2026-04-11", prescribedBy: "Dr. Sharma", status: "active", refillReminder: false, refillDate: "2026-04-05", notes: "Complete full course even if feeling better." },
  { id: "MED-008", residentName: "Rohit Singh", residentId: "STU-007", medicineName: "Ibuprofen 400mg", dosage: "1 tablet", frequency: "Twice daily", times: ["08:00", "20:00"], startDate: "2026-04-01", endDate: "2026-04-08", prescribedBy: "Dr. Mehta", status: "active", refillReminder: false, refillDate: "2026-04-05", notes: "Take with food to avoid stomach upset." },
];

export default function MedicineReminderPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return REMINDERS.filter((r) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = r.residentName.toLowerCase().includes(q) || r.medicineName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const activeCount = REMINDERS.filter((r) => r.status === "active").length;
  const completedCount = REMINDERS.filter((r) => r.status === "completed").length;
  const refillDueCount = REMINDERS.filter((r) => r.refillReminder && r.status === "active").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      active: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      completed: "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400",
      paused: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
    };
    return styles[status] || styles.active;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Health · Medicine Reminder" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Pill size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Active Reminders" value={String(activeCount)} delta="Currently active" deltaTone="neutral" />
        <StatCard icon={<Bell size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Refill Needed" value={String(refillDueCount)} delta="Refill reminders" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Completed" value={String(completedCount)} delta="Finished courses" deltaTone="neutral" />
        <StatCard icon={<User size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Patients" value={String(new Set(REMINDERS.filter((r) => r.status === "active").map((r) => r.residentId)).size)} delta="On medication" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name, medicine, ID..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="paused">Paused</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/health-wellness" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Health & Wellness
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((reminder) => (
          <div key={reminder.id} className="card p-4">
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <Pill size={18} className="text-emerald-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{reminder.medicineName}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{reminder.id}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{reminder.residentName} · {reminder.residentId}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {reminder.refillReminder && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[9px] font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
                    <Bell size={10} /> Refill Due
                  </span>
                )}
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(reminder.status)}`}>
                  {reminder.status.charAt(0).toUpperCase() + reminder.status.slice(1)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Dosage</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5">{reminder.dosage}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Frequency</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{reminder.frequency}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Schedule</p>
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {reminder.times.map((t) => (
                    <span key={t} className="inline-flex items-center rounded-md bg-slate-100 dark:bg-navy-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-600 dark:text-slate-300">{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Duration</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{reminder.startDate} → {reminder.endDate}</p>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
              <span className="text-[10px] text-slate-400 shrink-0">📝</span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{reminder.notes}</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-[13px] text-slate-400">No medicine reminders found.</div>
        )}
      </div>
    </main>
  );
}
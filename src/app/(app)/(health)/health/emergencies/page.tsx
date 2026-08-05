"use client";

import { useState, useMemo } from "react";
import {
  Ambulance,
  Search,
  RefreshCw,
  User,
  Clock,
  CheckCircle2,
  AlertTriangle,
  CalendarDays,
  Phone,
  MapPin,
  Activity,
  HeartPulse,
  Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface EmergencyIncident {
  id: string;
  residentName: string;
  residentId: string;
  type: string;
  severity: "critical" | "moderate" | "minor";
  description: string;
  location: string;
  reportedAt: string;
  attendedBy: string;
  hospitalTransported: string;
  status: "active" | "resolved" | "transported";
  resolvedAt: string | null;
  followUpRequired: boolean;
  followUpDate: string;
}

const EMERGENCIES: EmergencyIncident[] = [
  { id: "EMG-001", residentName: "Sneha Patel", residentId: "STU-004", type: "Diabetic Emergency", severity: "critical", description: "Blood sugar dropped to 45 mg/dL. Experiencing dizziness and confusion.", location: "Block A - Room 102", reportedAt: "2026-03-28 14:30", attendedBy: "Dr. Mehta", hospitalTransported: "City Hospital", status: "resolved", resolvedAt: "2026-03-28 16:45", followUpRequired: true, followUpDate: "2026-03-30" },
  { id: "EMG-002", residentName: "Rahul Sharma", residentId: "STU-001", type: "Allergic Reaction", severity: "moderate", description: "Severe hives and itching after eating peanuts in mess.", location: "Mess Hall", reportedAt: "2026-04-01 12:15", attendedBy: "Nurse Priya", hospitalTransported: "University Health Center", status: "resolved", resolvedAt: "2026-04-01 14:00", followUpRequired: false, followUpDate: "" },
  { id: "EMG-003", residentName: "Vikram Joshi", residentId: "STU-005", type: "High BP", severity: "moderate", description: "BP reading 170/100. Complaining of headache and chest tightness.", location: "Block C - Room 201", reportedAt: "2026-04-02 09:00", attendedBy: "Dr. Sharma", hospitalTransported: "City Hospital", status: "resolved", resolvedAt: "2026-04-02 11:30", followUpRequired: true, followUpDate: "2026-04-05" },
  { id: "EMG-004", residentName: "Amit Kumar", residentId: "STU-003", type: "Injury - Sprain", severity: "minor", description: "Ankle sprain while playing cricket. Swelling observed.", location: "Sports Ground", reportedAt: "2026-04-03 16:45", attendedBy: "Nurse Priya", hospitalTransported: "", status: "resolved", resolvedAt: "2026-04-03 17:30", followUpRequired: false, followUpDate: "" },
  { id: "EMG-005", residentName: "Priya Singh", residentId: "STU-002", type: "Asthma Attack", severity: "critical", description: "Acute asthma attack. Difficulty breathing, wheezing.", location: "Block B - Room 205", reportedAt: "2026-04-05 22:15", attendedBy: "Dr. Mehta", hospitalTransported: "City Hospital", status: "active", resolvedAt: null, followUpRequired: true, followUpDate: "2026-04-06" },
  { id: "EMG-006", residentName: "Neha Gupta", residentId: "STU-006", type: "Fever - High", severity: "moderate", description: "Temperature 103°F. Body ache and chills since morning.", location: "Block A - Room 203", reportedAt: "2026-04-06 08:30", attendedBy: "Dr. Sharma", hospitalTransported: "", status: "active", resolvedAt: null, followUpRequired: true, followUpDate: "2026-04-07" },
  { id: "EMG-007", residentName: "Rohit Singh", residentId: "STU-007", type: "Minor Cut", severity: "minor", description: "Cut on finger while in kitchen. Bleeding controlled.", location: "Block B - Kitchen", reportedAt: "2026-04-06 19:00", attendedBy: "Nurse Priya", hospitalTransported: "", status: "resolved", resolvedAt: "2026-04-06 19:20", followUpRequired: false, followUpDate: "" },
  { id: "EMG-008", residentName: "Priya Mehta", residentId: "STU-008", type: "Fainting", severity: "critical", description: "Fainted in corridor. Low BP and pale. Possible dehydration.", location: "Block C - Corridor", reportedAt: "2026-04-07 11:00", attendedBy: "Dr. Mehta", hospitalTransported: "City Hospital", status: "active", resolvedAt: null, followUpRequired: true, followUpDate: "2026-04-08" },
];

export default function EmergenciesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  const filtered = useMemo(() => {
    return EMERGENCIES.filter((e) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = e.residentName.toLowerCase().includes(q) || e.type.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.location.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || e.status === statusFilter;
      const matchesSeverity = severityFilter === "All" || e.severity === severityFilter;
      return matchesSearch && matchesStatus && matchesSeverity;
    });
  }, [searchQuery, statusFilter, severityFilter]);

  const activeCount = EMERGENCIES.filter((e) => e.status === "active").length;
  const criticalCount = EMERGENCIES.filter((e) => e.severity === "critical").length;
  const transportedCount = EMERGENCIES.filter((e) => e.hospitalTransported !== "").length;

  const severityBadge = (severity: string) => {
    const styles: Record<string, string> = {
      critical: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      moderate: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      minor: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
    };
    return styles[severity] || styles.minor;
  };

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      active: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      resolved: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      transported: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
    };
    return styles[status] || styles.active;
  };

  const getTimeSince = (reportedAt: string) => {
    const now = new Date();
    const reported = new Date(reportedAt);
    const diff = Math.floor((now.getTime() - reported.getTime()) / (1000 * 60));
    if (diff < 60) return `${diff} mins ago`;
    const hours = Math.floor(diff / 60);
    return `${hours}h ${diff % 60}m ago`;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Health · Medical Emergencies" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Ambulance size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Total Incidents" value={String(EMERGENCIES.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Active" value={String(activeCount)} delta="Requires attention" deltaTone="neutral" />
        <StatCard icon={<HeartPulse size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Critical" value={String(criticalCount)} delta="Severe cases" deltaTone="neutral" />
        <StatCard icon={<Activity size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value={String(EMERGENCIES.filter((e) => e.status === "resolved").length)} delta="Handled" deltaTone="up" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search incidents..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="active">Active</option>
            <option value="resolved">Resolved</option>
            <option value="transported">Transported</option>
          </select>
          <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Severity</option>
            <option value="critical">Critical</option>
            <option value="moderate">Moderate</option>
            <option value="minor">Minor</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); setSeverityFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/health-wellness" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Health & Wellness
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((incident) => (
          <div key={incident.id} className={`card p-4 border-l-4 ${incident.severity === "critical" ? "border-l-red-500" : incident.severity === "moderate" ? "border-l-amber-500" : "border-l-blue-500"}`}>
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${incident.severity === "critical" ? "bg-red-50 dark:bg-red-500/10" : incident.severity === "moderate" ? "bg-amber-50 dark:bg-amber-500/10" : "bg-blue-50 dark:bg-blue-500/10"}`}>
                  <Ambulance size={18} className={incident.severity === "critical" ? "text-red-500" : incident.severity === "moderate" ? "text-amber-500" : "text-blue-500"} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{incident.type}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{incident.id}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{incident.residentName} · {incident.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${severityBadge(incident.severity)}`}>
                  {incident.severity.charAt(0).toUpperCase() + incident.severity.slice(1)}
                </span>
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(incident.status)}`}>
                  {incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}
                </span>
              </div>
            </div>

            <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-3">{incident.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Reported</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{incident.reportedAt}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Attended By</p>
                <p className="text-[12px] font-medium text-slate-700 dark:text-slate-200 mt-0.5">{incident.attendedBy}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Hospital</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{incident.hospitalTransported || <span className="text-slate-400">Not required</span>}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wide">{incident.status === "active" ? "Elapsed" : "Resolved At"}</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5">{incident.status === "active" ? getTimeSince(incident.reportedAt) : incident.resolvedAt}</p>
              </div>
            </div>

            {incident.followUpRequired && (
              <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20">
                <CalendarDays size={12} className="text-amber-500" />
                <span className="text-[11px] text-amber-700 dark:text-amber-300">Follow-up scheduled: {incident.followUpDate}</span>
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-[13px] text-slate-400">No emergency incidents found.</div>
        )}
      </div>
    </main>
  );
}
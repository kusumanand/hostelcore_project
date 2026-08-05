"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  Moon,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Play,
  Square,
  RefreshCw,
  Users,
  Loader2,
  UserCheck,
  UserX,
  History,
  FileWarning,
  ShieldCheck,
  Zap,
  Bell,
  Search,
  Eye,
  Timer,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  ROLL_CALL_RESIDENTS,
  SEC_RESIDENTS,
  initials,
  initialsColor,
  type RollCallResident,
} from "@/lib/data/security-attendance-data";

type SessionStatus = "idle" | "running" | "completed";

const statusStyle: Record<RollCallResident["status"], string> = {
  Present: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Missing: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function NightRollCallPage() {
  const [residents, setResidents] = useState<RollCallResident[]>(ROLL_CALL_RESIDENTS);
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>("idle");
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [showExceptions, setShowExceptions] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const total = residents.length;
  const present = residents.filter((r) => r.status === "Present").length;
  const missing = residents.filter((r) => r.status === "Missing").length;
  const pending = residents.filter((r) => r.status === "Pending").length;

  const startSession = useCallback(() => {
    setSessionStatus("running");
    setProgress(0);
    setElapsed(0);
    setResidents((prev) => prev.map((r) => ({ ...r, status: "Pending" as const, responseTime: undefined })));
  }, []);

  const endSession = useCallback(() => {
    setSessionStatus("completed");
    // Mark remaining pending as missing
    setResidents((prev) => prev.map((r) => (r.status === "Pending" ? { ...r, status: "Missing" as const, note: "No response" } : r)));
  }, []);

  // Simulated roll-call progression
  useEffect(() => {
    if (sessionStatus !== "running") return;
    const timer = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        setProgress(Math.min(100, Math.round((next / 20) * 100)));
        // Mark a resident present periodically
        setResidents((prev) => {
          const idx = prev.findIndex((r) => r.status === "Pending");
          if (idx === -1) return prev;
          const updated = [...prev];
          const shouldMiss = updated[idx].id === "RES-007"; // Reyansh is outside campus
          updated[idx] = {
            ...updated[idx],
            status: shouldMiss ? "Missing" : "Present",
            responseTime: `${(elapsed + 1) * 3}s`,
          };
          return updated;
        });
        if (next >= 20) {
          clearInterval(timer);
          endSession();
          return next;
        }
        return next;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [sessionStatus, elapsed, endSession]);

  const filteredResidents = useMemo(() => {
    return residents.filter((r) => {
      const matchesQ = !searchQuery || (r.name + " " + r.room + " " + r.block).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesS = filterStatus === "All" || r.status === filterStatus;
      return matchesQ && matchesS;
    });
  }, [residents, searchQuery, filterStatus]);

  const resetSession = () => {
    setSessionStatus("idle");
    setProgress(0);
    setElapsed(0);
    setResidents(ROLL_CALL_RESIDENTS);
  };

  const manualMark = (id: string, status: "Present" | "Missing") => {
    setResidents((prev) => prev.map((r) => (r.id === id ? { ...r, status, responseTime: status === "Present" ? "Manual" : undefined, note: status === "Missing" ? "Manual mark" : r.note } : r)));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security & Attendance · Night Roll Call" />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Residents" value={String(total)} delta="Night roll call" deltaTone="neutral" />
        <StatCard icon={<UserCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(present)} delta={`${Math.round((present / total) * 100)}%`} deltaTone="up" />
        <StatCard icon={<UserX size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Missing" value={String(missing)} delta={missing > 0 ? "Alerts sent" : "All accounted"} deltaTone={missing > 0 ? "down" : "up"} />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pending)} delta={sessionStatus === "running" ? "Roll call in progress" : "Idle"} deltaTone="neutral" />
      </div>

      {/* Session Control */}
      <section className="card p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${sessionStatus === "running" ? "bg-amber-50 text-amber-600 dark:bg-amber-500/10" : sessionStatus === "completed" ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10" : "bg-slate-100 text-slate-400 dark:bg-navy-700"}`}>
              {sessionStatus === "running" ? <Loader2 size={22} className="animate-spin" /> : <Moon size={22} />}
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">
                {sessionStatus === "running" ? "Night Roll Call In Progress" : sessionStatus === "completed" ? "Roll Call Completed" : "Night Roll Call"}
              </h2>
              <p className="text-[12px] text-slate-400 mt-0.5">
                {sessionStatus === "running" ? `Auto-checking residents · ${Math.round((present / total) * 100)}% verified` : sessionStatus === "completed" ? `${present} present · ${missing} missing · ${elapsed}s duration` : "Conduct automated roll call after curfew (10:00 PM)"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {sessionStatus === "idle" && (
              <button onClick={startSession} className="flex items-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-xl hover:brightness-105 transition">
                <Play size={15} /> Start Roll Call
              </button>
            )}
            {sessionStatus === "running" && (
              <button onClick={endSession} className="flex items-center gap-2 border border-rose-200 text-rose-600 text-[13px] font-semibold px-5 py-2.5 rounded-xl hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition">
                <Square size={15} /> End Early
              </button>
            )}
            {sessionStatus === "completed" && (
              <button onClick={resetSession} className="flex items-center gap-2 border border-slate-200 text-slate-600 text-[13px] font-semibold px-5 py-2.5 rounded-xl hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <RefreshCw size={15} /> New Session
              </button>
            )}
            <button onClick={() => setShowExceptions(true)} className="flex items-center gap-2 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-xl hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
              <FileWarning size={15} /> Exceptions
            </button>
          </div>
        </div>

        {/* Progress bar */}
        {sessionStatus === "running" && (
          <div className="mt-5">
            <div className="flex items-center justify-between mb-2 text-[12px]">
              <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Timer size={13} className="text-gold" /> Elapsed: {Math.floor(elapsed / 60)}m {elapsed % 60}s
              </span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{progress}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-slate-100 dark:bg-navy-700 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-gold-light to-gold transition-all duration-700" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-400">
              <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-emerald-500" /> {present} Present</span>
              <span className="flex items-center gap-1"><AlertTriangle size={12} className="text-amber-500" /> {pending} Pending</span>
              <span className="flex items-center gap-1"><XCircle size={12} className="text-rose-500" /> {missing} Missing</span>
            </div>
          </div>
        )}
      </section>

      {/* Resident Grid */}
      <section className="card p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <UserCheck size={16} className="text-gold" /> Roll Call Status
          </h2>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search residents..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Present">Present</option>
              <option value="Missing">Missing</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {filteredResidents.map((r) => (
            <div key={r.id} className={`rounded-xl border p-4 transition-all ${r.status === "Present" ? "border-emerald-200 bg-emerald-50/40 dark:border-emerald-700/30 dark:bg-emerald-900/10" : r.status === "Missing" ? "border-rose-200 bg-rose-50/40 dark:border-rose-700/30 dark:bg-rose-900/10" : "border-amber-200 bg-amber-50/40 dark:border-amber-700/30 dark:bg-amber-900/10"}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${initialsColor(r.name)} flex items-center justify-center text-white text-[11px] font-bold shrink-0 ${r.status === "Pending" ? "animate-pulse" : ""}`}>
                  {initials(r.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 truncate">{r.name}</p>
                  <p className="text-[11px] text-slate-400">{r.room} · {r.block}</p>
                </div>
                <span className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyle[r.status]}`}>
                  {r.status === "Present" ? <CheckCircle2 size={10} /> : r.status === "Missing" ? <XCircle size={10} /> : <Loader2 size={10} className="animate-spin" />}
                  {r.status}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-[11px] text-slate-400">
                  {r.status === "Present" && r.responseTime ? (
                    <span className="flex items-center gap-1"><Clock size={11} /> Responded in {r.responseTime}</span>
                  ) : r.status === "Missing" && r.note ? (
                    <span className="flex items-center gap-1 text-rose-500"><AlertTriangle size={11} /> {r.note}</span>
                  ) : r.method ? (
                    <span className="flex items-center gap-1"><ShieldCheck size={11} /> {r.method}</span>
                  ) : (
                    <span>—</span>
                  )}
                </div>
                {sessionStatus === "completed" && (
                  <div className="flex gap-1">
                    <button onClick={() => manualMark(r.id, "Present")} className="rounded-lg border border-emerald-200 p-1 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition" title="Mark present">
                      <CheckCircle2 size={13} className="text-emerald-600" />
                    </button>
                    <button onClick={() => manualMark(r.id, "Missing")} className="rounded-lg border border-rose-200 p-1 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition" title="Mark missing">
                      <XCircle size={13} className="text-rose-500" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        {!filteredResidents.length && (
          <div className="text-center py-8 text-slate-400">
            <Search size={28} className="mx-auto mb-2 text-slate-300" />
            <p className="text-[13px]">No residents match your filters.</p>
          </div>
        )}
      </section>

      {/* Past Sessions */}
      <section className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <History size={16} className="text-gold" /> Past Roll Call Sessions
        </h2>
        <div className="space-y-2">
          {[
            { date: "13 Jul 2026", time: "10:05 PM", present: 11, missing: 1, duration: "3m 12s" },
            { date: "12 Jul 2026", time: "10:02 PM", present: 12, missing: 0, duration: "2m 48s" },
            { date: "11 Jul 2026", time: "10:10 PM", present: 10, missing: 2, duration: "4m 05s" },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center">
                  <Moon size={14} className="text-slate-500" />
                </div>
                <div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{s.date} · {s.time}</p>
                  <p className="text-[11px] text-slate-400">Duration: {s.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <CheckCircle2 size={11} /> {s.present} present
                </span>
                {s.missing > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                    <XCircle size={11} /> {s.missing} missing
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Exceptions Modal */}
      {showExceptions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Pre-Approved Exceptions</h3>
              <button onClick={() => setShowExceptions(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              {[
                { name: "Sai Kumar", room: "C-302", reason: "Night study · Library till 12 AM", method: "Geo-Location" },
                { name: "Ananya Gupta", room: "F-601", reason: "Medical appointment · Hospital", method: "Biometric" },
              ].map((e, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl border border-slate-100 dark:border-navy-700/60">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                    {initials(e.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{e.name} <span className="text-slate-400 font-normal">({e.room})</span></p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{e.reason}</p>
                    <span className="inline-flex items-center gap-1 mt-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                      <ShieldCheck size={10} /> {e.method}
                    </span>
                  </div>
                </div>
              ))}
              <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 p-3 flex items-center gap-2 text-[12px] text-amber-700 dark:text-amber-300">
                <Bell size={14} /> Exempted residents are not marked absent during roll call.
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


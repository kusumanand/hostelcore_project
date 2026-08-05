"use client";
import { Moon, AlertTriangle, CheckCircle2, Clock, Users, ShieldAlert } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { ROLL_CALL_RESIDENTS } from "@/lib/data/security-attendance-data";

export default function CurfewMonitoringPage() {
  const present = ROLL_CALL_RESIDENTS.filter((r) => r.status === "Present").length;
  const missing = ROLL_CALL_RESIDENTS.filter((r) => r.status === "Missing").length;
  const pending = ROLL_CALL_RESIDENTS.filter((r) => r.status === "Pending").length;
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Curfew Monitoring" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Residents" value={String(ROLL_CALL_RESIDENTS.length)} delta="Tracked" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Present" value={String(present)} delta="In hostel" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Missing" value={String(missing)} delta="Needs action" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pending)} delta="Awaiting" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex items-center gap-2">
          <Moon size={16} className="text-gold" />
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Night Roll Call · Curfew Status</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Block</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {ROLL_CALL_RESIDENTS.map((r) => (
                <tr key={r.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3">{r.room}</td>
                  <td className="px-4 py-3">{r.block}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      r.status === "Present" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" :
                      r.status === "Missing" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" :
                      "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                    }`}>
                      {r.status === "Present" ? <CheckCircle2 size={10} /> : r.status === "Missing" ? <AlertTriangle size={10} /> : <Clock size={10} />}
                      {r.status}{r.responseTime ? ` · ${r.responseTime}` : ""}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{r.method ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
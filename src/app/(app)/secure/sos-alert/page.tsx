"use client";
import { Siren, AlertTriangle, CheckCircle2, Clock, MapPin } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { ACTIVE_EMERGENCIES, EMERGENCY_TIMELINE } from "@/lib/data/security-attendance-data";

export default function SOSAlertPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · SOS Alert" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Siren size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Active Alerts" value={String(ACTIVE_EMERGENCIES.length)} delta="Needs response" deltaTone="down" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Today's Alerts" value="3" delta="Total" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value="2" delta="Handled" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Avg Response" value="2m" delta="Fast" deltaTone="up" />
      </div>
      <div className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Active Emergencies</h2>
        <div className="space-y-3">
          {ACTIVE_EMERGENCIES.map((e) => (
            <div key={e.id} className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50/60 dark:bg-rose-500/5 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rose-100 dark:bg-rose-500/20 flex items-center justify-center shrink-0">
                  <Siren size={20} className="text-rose-600 dark:text-rose-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-slate-800 dark:text-white">{e.student} · {e.room}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5"><MapPin size={10} />{e.type} · {e.time}</p>
                </div>
                <span className="shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                  <AlertTriangle size={10} /> {e.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Response Timeline</h2>
        <div className="space-y-2">
          {EMERGENCY_TIMELINE.map((t, i) => (
            <div key={i} className="flex items-center gap-3 text-[12px]">
              <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
              <span className="text-slate-600 dark:text-slate-300 flex-1">{t.label}</span>
              <span className="text-slate-400">{t.time}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
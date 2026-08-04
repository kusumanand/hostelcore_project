"use client";
import { QrCode, Users, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { VISITORS, GATE_PASSES } from "@/lib/data/security-attendance-data";

export default function QRVisitorPassPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · QR Visitor Pass" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<QrCode size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Active Passes" value="14" delta="Today" deltaTone="up" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Visitors" value={String(VISITORS.length)} delta="Today" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Validated" value="11" delta="Scanned" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Expired" value="3" delta="Needs attention" deltaTone="down" />
      </div>
      <div className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">QR Visitor Passes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VISITORS.slice(0, 4).map((v) => (
            <div key={v.id} className="rounded-xl border border-slate-200 dark:border-navy-700/60 p-4 flex items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center">
                <QrCode size={28} className="text-slate-600 dark:text-slate-300" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{v.name}</p>
                <p className="text-[11px] text-slate-400">Visiting {v.visiting} · {v.relation}</p>
                <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-1"><Clock size={10} />{v.time}</p>
              </div>
              <span className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                v.status === "Checked In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" :
                v.status === "Pending Approval" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" :
                "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"
              }`}>{v.status}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
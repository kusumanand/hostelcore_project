"use client";
import { Ban, AlertTriangle, CheckCircle2, Clock, UserX } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { VISITOR_BLACKLIST } from "@/lib/data/security-attendance-data";

export default function VisitorBlacklistPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Visitor Blacklist" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Ban size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Blacklisted" value={String(VISITOR_BLACKLIST.length)} delta="Blocked" deltaTone="down" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Attempts" value="3" delta="This month" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Auto-Alerts" value="2" delta="Triggered" deltaTone="up" />
        <StatCard icon={<UserX size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Removed" value="1" delta="This year" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Blacklist Registry</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Individuals restricted from entering the hostel</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Added On</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {VISITOR_BLACKLIST.map((b) => (
                <tr key={b.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{b.id}</td>
                  <td className="px-4 py-3 font-medium">{b.name}</td>
                  <td className="px-4 py-3">{b.reason}</td>
                  <td className="px-4 py-3 text-slate-500">{b.addedOn}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                      <Ban size={10} /> Blacklisted
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
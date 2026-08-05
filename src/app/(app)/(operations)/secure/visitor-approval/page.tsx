"use client";
import { UserCheck, CheckCircle2, XCircle, Clock, AlertTriangle } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { VISITORS, VISITOR_BLACKLIST } from "@/lib/data/security-attendance-data";

export default function VisitorApprovalPage() {
  const pending = VISITORS.filter((v) => v.status === "Pending Approval").length;
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Visitor Approval" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<UserCheck size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Pending Approval" value={String(pending)} delta="Needs review" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Approved Today" value="8" delta="Approved" deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Rejected" value="2" delta="Denied" deltaTone="down" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Blacklisted" value={String(VISITOR_BLACKLIST.length)} delta="Blocked" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Visitor Approval Queue</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Review and approve visitor requests</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Visitor</th>
                <th className="px-4 py-3 font-semibold">Visiting</th>
                <th className="px-4 py-3 font-semibold">Relation</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {VISITORS.map((v) => (
                <tr key={v.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-navy-700 text-[10px] font-bold text-slate-500 dark:text-slate-300">
                        {v.name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase()}
                      </span>
                      <span className="font-medium">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{v.visiting}</td>
                  <td className="px-4 py-3">{v.relation}</td>
                  <td className="px-4 py-3 text-slate-500">{v.time}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      v.status === "Checked In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" :
                      v.status === "Pending Approval" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" :
                      v.status === "Denied" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" :
                      "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"
                    }`}>
                      {v.status === "Checked In" ? <CheckCircle2 size={10} /> : v.status === "Pending Approval" ? <Clock size={10} /> : v.status === "Denied" ? <XCircle size={10} /> : <UserCheck size={10} />}
                      {v.status}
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
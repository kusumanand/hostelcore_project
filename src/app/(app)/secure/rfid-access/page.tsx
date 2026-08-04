"use client";
import { CreditCard, ShieldCheck, AlertTriangle, Clock, Users } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const RFID_LOGS = [
  { id: "RF-1001", resident: "Aarav Sharma", room: "A-101", card: "CARD-001", gate: "Main Gate", time: "7:42 AM", status: "Allowed" },
  { id: "RF-1002", resident: "Ananya Gupta", room: "F-601", card: "CARD-003", gate: "Block F Entry", time: "7:48 AM", status: "Allowed" },
  { id: "RF-1003", resident: "Unknown", room: "-", card: "CARD-999", gate: "Main Gate", time: "8:15 AM", status: "Denied" },
  { id: "RF-1004", resident: "Krishna Nair", room: "E-501", card: "CARD-006", gate: "Block E Entry", time: "8:09 AM", status: "Allowed" },
  { id: "RF-1005", resident: "Sneha Patel", room: "F-602", card: "CARD-008", gate: "Block F Entry", time: "8:30 AM", status: "Allowed" },
];

export default function RFIDAccessPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · RFID Access" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<CreditCard size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Active Cards" value="420" delta="Issued" deltaTone="up" />
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Access Allowed" value="386" delta="Today" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Denied" value="4" delta="Today" deltaTone="down" />
        <StatCard icon={<Users size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Gates Active" value="8" delta="Systems" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">RFID Access Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Recent access attempts</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Card</th>
                <th className="px-4 py-3 font-semibold">Gate</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {RFID_LOGS.map((r) => (
                <tr key={r.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{r.id}</td>
                  <td className="px-4 py-3 font-medium">{r.resident}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{r.card}</td>
                  <td className="px-4 py-3">{r.gate}</td>
                  <td className="px-4 py-3 text-slate-500">{r.time}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${r.status === "Allowed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                      {r.status === "Allowed" ? <ShieldCheck size={10} /> : <AlertTriangle size={10} />}
                      {r.status}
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
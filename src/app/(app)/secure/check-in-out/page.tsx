"use client";
import { LogIn, LogOut, Users, Clock, ArrowRight, LucideIcon } from "lucide-react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { SEC_RESIDENTS, MOVEMENT_LOGS } from "@/lib/data/security-attendance-data";

export default function CheckInOutPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Check-In / Check-Out" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Inside Hostel" value="174" delta="of 180" deltaTone="neutral" />
        <StatCard icon={<LogIn size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Check-Ins Today" value="142" delta="Verified" deltaTone="up" />
        <StatCard icon={<LogOut size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Check-Outs Today" value="38" delta="Logged" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value="6" delta="Needs action" deltaTone="down" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Movement Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Recent check-in / check-out activity</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Student</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {MOVEMENT_LOGS.map((m) => (
                <tr key={m.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-medium">{m.student}</td>
                  <td className="px-4 py-3">{m.room}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${m.type === "Check-In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                      {m.type === "Check-In" ? <LogIn size={10} /> : <LogOut size={10} />}
                      {m.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{m.time}</td>
                </tr>
              ))}
              {SEC_RESIDENTS.slice(0, 4).map((r) => (
                <tr key={r.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3">{r.room}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                      <LogIn size={10} /> Check-In
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{r.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
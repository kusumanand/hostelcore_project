"use client";
import { History, Users, CheckCircle2, XCircle, Clock } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { VISITORS } from "@/lib/data/security-attendance-data";

const VISITOR_HISTORY = [
  { id: "V-4401", name: "Rakesh Mehta", visiting: "Aarav Mehta", relation: "Father", date: "29 Jul 2026", time: "5:00 PM", status: "Checked In" },
  { id: "V-4390", name: "Rohan Mehta", visiting: "Aarav Mehta", relation: "Cousin", date: "29 Jul 2026", time: "3:00 PM", status: "Checked Out" },
  { id: "V-4385", name: "Anita Sen", visiting: "Kabir Sen", relation: "Mother", date: "28 Jul 2026", time: "6:00 PM", status: "Checked In" },
  { id: "V-4380", name: "Suresh Nair", visiting: "Warden Office", relation: "Staff", date: "28 Jul 2026", time: "11:00 AM", status: "Checked Out" },
  { id: "V-4375", name: "Dr. Neha Kapoor", visiting: "Medical Room", relation: "Medical", date: "27 Jul 2026", time: "2:30 PM", status: "Checked In" },
];

export default function VisitorHistoryPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Visitor History" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<History size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Visits" value="1,248" delta="All time" deltaTone="neutral" />
        <StatCard icon={<Users size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="This Month" value="186" delta="Visitors" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Completed" value="1,210" delta="Checked out" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="In Campus" value="38" delta="Currently" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Visitor History Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Complete visitor visit history</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Visitor</th>
                <th className="px-4 py-3 font-semibold">Visiting</th>
                <th className="px-4 py-3 font-semibold">Relation</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {VISITOR_HISTORY.map((v) => (
                <tr key={v.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{v.id}</td>
                  <td className="px-4 py-3 font-medium">{v.name}</td>
                  <td className="px-4 py-3">{v.visiting}</td>
                  <td className="px-4 py-3">{v.relation}</td>
                  <td className="px-4 py-3 text-slate-500">{v.date}</td>
                  <td className="px-4 py-3 text-slate-500">{v.time}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${v.status === "Checked In" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-slate-100 text-slate-500 dark:bg-navy-700 dark:text-slate-400"}`}>
                      {v.status === "Checked In" ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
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
"use client";
import { Server, CheckCircle2, XCircle, Clock, Cpu, RefreshCw } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { BIOMETRIC_DEVICES } from "@/lib/data/security-attendance-data";

const DEVICE_LOGS = [
  { id: "DL-101", device: "Main Gate Scanner", event: "Firmware Update", time: "2:30 AM", status: "Completed" },
  { id: "DL-102", device: "Hostel B Terminal", event: "Battery Low", time: "6:12 AM", status: "Warning" },
  { id: "DL-103", device: "Mess Hall Scanner", event: "Sync Complete", time: "7:00 AM", status: "Completed" },
  { id: "DL-104", device: "Library Gate Terminal", event: "Connection Lost", time: "Yesterday 11 PM", status: "Error" },
  { id: "DL-105", device: "Hostel D Scanner", event: "Network Reconnected", time: "Yesterday 9 PM", status: "Completed" },
];

export default function DeviceLogsPage() {
  const online = BIOMETRIC_DEVICES.filter((d) => d.status === "Online").length;
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Device Logs" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Server size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Devices" value={String(BIOMETRIC_DEVICES.length)} delta="Registered" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Online" value={String(online)} delta="Connected" deltaTone="up" />
        <StatCard icon={<Cpu size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Events" value="1,248" delta="This month" deltaTone="neutral" />
        <StatCard icon={<RefreshCw size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Sync Pending" value="3" delta="Needs attention" deltaTone="down" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Device Event Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Audit trail of all device events</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Device</th>
                <th className="px-4 py-3 font-semibold">Event</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {DEVICE_LOGS.map((l) => (
                <tr key={l.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{l.id}</td>
                  <td className="px-4 py-3 font-medium">{l.device}</td>
                  <td className="px-4 py-3">{l.event}</td>
                  <td className="px-4 py-3 text-slate-500 flex items-center gap-1"><Clock size={11} />{l.time}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      l.status === "Completed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" :
                      l.status === "Warning" ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300" :
                      "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                    }`}>
                      {l.status === "Completed" ? <CheckCircle2 size={10} /> : l.status === "Warning" ? <Clock size={10} /> : <XCircle size={10} />}
                      {l.status}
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
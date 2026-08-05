"use client";
import { Package, Bell, CheckCircle2, Clock, ArrowRight, LucideIcon } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const COURIERS = [
  { id: "C-441", resident: "Aarav Sharma", room: "A-101", type: "Amazon Package", received: "10:15 AM", status: "Pickup Pending" },
  { id: "C-440", resident: "Ananya Gupta", room: "F-601", type: "Courier Letter", received: "9:40 AM", status: "Delivered" },
  { id: "C-439", resident: "Krishna Nair", room: "E-501", type: "Flipkart Package", received: "9:12 AM", status: "Pickup Pending" },
  { id: "C-438", resident: "Vivaan Singh", room: "A-102", type: "Speed Post", received: "8:55 AM", status: "Delivered" },
];

export default function CourierManagementPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Courier Management" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Package size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Today's Couriers" value="24" delta="Received" deltaTone="up" />
        <StatCard icon={<Bell size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Notifications" value="18" delta="Sent" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Delivered" value="16" delta="Completed" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Pending Pickup" value="8" delta="Awaiting" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Courier Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Incoming and outgoing courier records</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Room</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {COURIERS.map((c) => (
                <tr key={c.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{c.id}</td>
                  <td className="px-4 py-3 font-medium">{c.resident}</td>
                  <td className="px-4 py-3">{c.room}</td>
                  <td className="px-4 py-3">{c.type}</td>
                  <td className="px-4 py-3 text-slate-500">{c.received}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${c.status === "Delivered" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"}`}>
                      {c.status === "Delivered" ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                      {c.status}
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
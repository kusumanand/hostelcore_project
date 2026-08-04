"use client";
import { Car, AlertTriangle, CheckCircle2, Clock, ParkingCircle } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const VEHICLE_LOGS = [
  { id: "VE-201", plate: "MP 04 AB 1234", owner: "Aarav Sharma", type: "Bike", gate: "Main Gate", time: "7:42 AM", status: "Allowed" },
  { id: "VE-202", plate: "MP 04 CD 5678", owner: "Staff - Kumar", type: "Car", gate: "Staff Gate", time: "8:15 AM", status: "Allowed" },
  { id: "VE-203", plate: "UP 32 XY 9101", owner: "Unknown", type: "Car", gate: "Main Gate", time: "9:30 AM", status: "Denied" },
  { id: "VE-204", plate: "MP 04 EF 2468", owner: "Ananya Gupta", type: "Scooter", gate: "Main Gate", time: "10:05 AM", status: "Allowed" },
  { id: "VE-205", plate: "RJ 14 PQ 1357", owner: "Visitor - R. Mehta", type: "Car", gate: "Visitor Gate", time: "5:00 PM", status: "Pending" },
];

export default function VehicleEntryPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · Vehicle Entry" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Car size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Registered" value="186" delta="Vehicles" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Allowed Today" value="42" delta="Entries" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Denied" value="5" delta="Blocked" deltaTone="down" />
        <StatCard icon={<ParkingCircle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Parked Now" value="28" delta="In campus" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Vehicle Entry Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Recent vehicle entries and exits</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Plate</th>
                <th className="px-4 py-3 font-semibold">Owner</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Gate</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {VEHICLE_LOGS.map((v) => (
                <tr key={v.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{v.id}</td>
                  <td className="px-4 py-3 font-mono text-[11px] font-semibold">{v.plate}</td>
                  <td className="px-4 py-3 font-medium">{v.owner}</td>
                  <td className="px-4 py-3">{v.type}</td>
                  <td className="px-4 py-3">{v.gate}</td>
                  <td className="px-4 py-3 text-slate-500">{v.time}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      v.status === "Allowed" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" :
                      v.status === "Denied" ? "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300" :
                      "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                    }`}>
                      {v.status === "Allowed" ? <CheckCircle2 size={10} /> : v.status === "Denied" ? <AlertTriangle size={10} /> : <Clock size={10} />}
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
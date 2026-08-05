"use client";
import { ShieldCheck, Clock, CheckCircle2, XCircle, Smartphone } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

const OTP_LOGS = [
  { id: "OTP-881", resident: "Aarav Sharma", room: "A-101", phone: "+91 98200 10001", time: "7:42 AM", status: "Verified" },
  { id: "OTP-880", visitor: "Rakesh Mehta", visiting: "Aarav Mehta", phone: "+91 98200 10001", time: "5:00 PM", status: "Verified" },
  { id: "OTP-879", resident: "Ananya Gupta", room: "F-601", phone: "+91 98200 10003", time: "7:48 AM", status: "Verified" },
  { id: "OTP-878", visitor: "Unknown Person", visiting: "-", phone: "+91 99999 00000", time: "8:15 AM", status: "Failed" },
  { id: "OTP-877", resident: "Krishna Nair", room: "E-501", phone: "+91 98200 10006", time: "8:09 AM", status: "Verified" },
];

export default function OTPVerificationPage() {
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Security · OTP Verification" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Smartphone size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="OTPs Today" value="124" delta="Sent" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Verified" value="118" delta="Successful" deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Failed" value="6" delta="Needs review" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value="2" delta="Awaiting" deltaTone="neutral" />
      </div>
      <div className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">OTP Verification Log</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Recent OTP verification activity</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Person</th>
                <th className="px-4 py-3 font-semibold">Detail</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {OTP_LOGS.map((o) => (
                <tr key={o.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{o.id}</td>
                  <td className="px-4 py-3 font-medium">{"resident" in o ? o.resident : o.visitor}</td>
                  <td className="px-4 py-3">{"room" in o ? o.room : o.visiting}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{o.phone}</td>
                  <td className="px-4 py-3 text-slate-500">{o.time}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${o.status === "Verified" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"}`}>
                      {o.status === "Verified" ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                      {o.status}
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
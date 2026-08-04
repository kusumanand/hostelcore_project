"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

export default function AttendanceAlertPage() {
  const [recentAlerts] = useState([
    { id: 1, student: "Rahul Sharma", status: "Absent", date: "2026-07-31", sent: true },
    { id: 2, student: "Priya Patel", status: "Late", date: "2026-07-31", sent: true },
    { id: 3, student: "Amit Kumar", status: "Absent", date: "2026-07-30", sent: true },
    { id: 4, student: "Sneha Gupta", status: "Half-Day", date: "2026-07-30", sent: false },
  ]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Attendance Alert" description="Real-time attendance notifications to parents via WhatsApp" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard label="Alerts Sent Today" value="89" icon={<AlertTriangle size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Pending Alerts" value="12" icon={<AlertTriangle size={18} />} color="#D97706" bgColor="#FFFBEB" />
        <StatsCard label="Auto-Send Enabled" value="Yes" icon={<CheckCircle size={18} />} trend="up" color="#059669" bgColor="#ECFDF5" />
      </div>

      <div className="card p-4 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Attendance Alert Template</h3>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
          <p className="text-[12px] text-slate-600 dark:text-slate-400">
            Dear Parent, your ward <strong className="text-slate-800 dark:text-slate-200">{`{student}`}</strong> was marked <strong className="text-slate-800 dark:text-slate-200">{`{status}`}</strong> today (<strong className="text-slate-800 dark:text-slate-200">{`{date}`}</strong>). For any queries, please contact the hostel warden. - Hostel Management
          </p>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Recent Alerts</h3>
          <button className="px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg text-[11px] font-semibold hover:bg-indigo-700">
            Send Pending
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Student</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Status</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Date</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Sent</th>
              </tr>
            </thead>
            <tbody>
              {recentAlerts.map((alert) => (
                <tr key={alert.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2.5 text-slate-700 dark:text-slate-300">{alert.student}</td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                      alert.status === "Absent" ? "bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400" :
                      alert.status === "Late" ? "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" :
                      "bg-orange-50 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400"
                    }`}>{alert.status}</span>
                  </td>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">{alert.date}</td>
                  <td className="py-2.5">
                    {alert.sent
                      ? <CheckCircle size={16} className="text-emerald-500" />
                      : <XCircle size={16} className="text-rose-400" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
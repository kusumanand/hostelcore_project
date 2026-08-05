"use client";

import { useState } from "react";
import { Activity, CheckCircle, Clock } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

export default function ComplaintUpdatesPage() {
  const [complaints] = useState([
    { id: "CMP-001", student: "Rahul Sharma", issue: "AC not working", status: "Resolved", updated: true },
    { id: "CMP-002", student: "Priya Patel", issue: "Water leakage", status: "In Progress", updated: true },
    { id: "CMP-003", student: "Amit Kumar", issue: "Broken chair", status: "Pending", updated: false },
    { id: "CMP-004", student: "Sneha Gupta", issue: "Light bulb replacement", status: "Resolved", updated: true },
  ]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Complaint Updates" description="Automated complaint status updates via WhatsApp" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard label="Updates Sent Today" value="45" icon={<Activity size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Pending Updates" value="8" icon={<Clock size={18} />} color="#D97706" bgColor="#FFFBEB" />
        <StatsCard label="Auto-Update Enabled" value="Yes" icon={<CheckCircle size={18} />} trend="up" color="#059669" bgColor="#ECFDF5" />
      </div>

      <div className="card p-4 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Complaint Update Template</h3>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
          <p className="text-[12px] text-slate-600 dark:text-slate-400">
            Dear <strong className="text-slate-800 dark:text-slate-200">{`{student}`}</strong>, your complaint #<strong className="text-slate-800 dark:text-slate-200">{`{ticketId}`}</strong> regarding <strong className="text-slate-800 dark:text-slate-200">{`{issue}`}</strong> has been updated to '<strong className="text-slate-800 dark:text-slate-200">{`{status}`}</strong>'. - Hostel Management
          </p>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Recent Complaints</h3>
          <button className="px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg text-[11px] font-semibold hover:bg-indigo-700">
            Send Pending Updates
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Ticket</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Student</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Issue</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Status</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Updated</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2.5 text-slate-700 dark:text-slate-300">{c.id}</td>
                  <td className="py-2.5 text-slate-700 dark:text-slate-300">{c.student}</td>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">{c.issue}</td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                      c.status === "Resolved" ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                      c.status === "In Progress" ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400" :
                      "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    }`}>{c.status}</span>
                  </td>
                  <td className="py-2.5">
                    {c.updated
                      ? <CheckCircle size={16} className="text-emerald-500" />
                      : <Clock size={16} className="text-amber-500" />}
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
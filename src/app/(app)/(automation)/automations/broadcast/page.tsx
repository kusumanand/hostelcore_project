"use client";

import { useState } from "react";
import { Megaphone, Send, Users, Clock, CheckCircle, XCircle, Plus } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

export default function BroadcastPage() {
  const [broadcasts] = useState([
    { id: "BC-001", title: "Parent-Teacher Meeting", recipients: 245, status: "sent", sentAt: "2026-07-30" },
    { id: "BC-002", title: "Fee Payment Reminder", recipients: 180, status: "sent", sentAt: "2026-07-29" },
    { id: "BC-003", title: "Holiday Notice", recipients: 320, status: "scheduled", sentAt: "2026-08-01" },
    { id: "BC-004", title: "Emergency Alert", recipients: 320, status: "draft", sentAt: "-" },
  ]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Broadcast Notifications" description="Send bulk WhatsApp messages to parents and students" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard label="Total Broadcasts" value="12" icon={<Megaphone size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Total Recipients" value="1,065" icon={<Users size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Delivery Rate" value="97.2%" icon={<CheckCircle size={18} />} trend="up" trendValue="+0.8%" color="#7C3AED" bgColor="#F5F3FF" />
      </div>

      <div className="card p-4 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Create New Broadcast</h3>
        <div className="space-y-3">
          <input type="text" placeholder="Broadcast title (e.g., Urgent: Parent-Teacher Meeting)" className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
          <textarea rows={3} placeholder="Type your broadcast message here..." className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
              <option>All Parents</option>
              <option>Defaulters</option>
              <option>Specific Students</option>
              <option>Custom Group</option>
            </select>
            <select className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500">
              <option>Send Now</option>
              <option>Schedule Later</option>
            </select>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-[12px] font-semibold hover:bg-indigo-700">
              <Send size={14} /> Send Now
            </button>
            <button className="flex items-center gap-1 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-[12px] font-semibold hover:bg-slate-200 dark:hover:bg-slate-700">
              Save as Draft
            </button>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Broadcast History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Title</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Recipients</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Status</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Date</th>
              </tr>
            </thead>
            <tbody>
              {broadcasts.map((b) => (
                <tr key={b.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2.5 text-slate-700 dark:text-slate-300">{b.title}</td>
                  <td className="py-2.5">
                    <div className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Users size={14} />
                      <span>{b.recipients}</span>
                    </div>
                  </td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-medium flex items-center gap-1 w-fit ${
                      b.status === "sent" ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" :
                      b.status === "scheduled" ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400" :
                      "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}>
                      {b.status === "sent" ? <CheckCircle size={12} /> :
                       b.status === "scheduled" ? <Clock size={12} /> :
                       <XCircle size={12} />}
                      {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">{b.sentAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
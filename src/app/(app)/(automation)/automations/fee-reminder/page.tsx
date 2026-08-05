"use client";

import { useState } from "react";
import { Send, Plus, Trash2, ToggleLeft, ToggleRight, Bell } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

export default function FeeReminderPage() {
  const [schedules] = useState([
    { id: "sch-1", name: "Daily Fee Reminder", type: "daily", isActive: true, lastRun: "2026-07-30", nextRun: "2026-07-31" },
    { id: "sch-2", name: "Weekly Fee Summary", type: "weekly", isActive: false, lastRun: "2026-07-24", nextRun: "2026-07-31" },
    { id: "sch-3", name: "Overdue Alert", type: "daily", isActive: true, lastRun: "2026-07-30", nextRun: "2026-07-31" },
  ]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Fee Reminder" description="Automated fee payment reminders via WhatsApp" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard label="Messages Sent Today" value="156" icon={<Send size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Pending Reminders" value="23" icon={<Bell size={18} />} color="#D97706" bgColor="#FFFBEB" />
        <StatsCard label="Success Rate" value="98.7%" icon={<Send size={18} />} trend="up" trendValue="+1.2%" color="#059669" bgColor="#ECFDF5" />
      </div>

      <div className="card p-4 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Fee Reminder Template</h3>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
          <p className="text-[12px] text-slate-600 dark:text-slate-400">
            Dear Parent, this is a reminder that the hostel fee of <strong className="text-slate-800 dark:text-slate-200">₹{`{amount}`}</strong> for <strong className="text-slate-800 dark:text-slate-200">{`{student}`}</strong> is due on <strong className="text-slate-800 dark:text-slate-200">{`{dueDate}`}</strong>. Please make the payment at the earliest. - Hostel Management
          </p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["amount", "student", "dueDate"].map((variable) => (
            <span key={variable} className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[11px] font-medium">
              {`{${variable}}`}
            </span>
          ))}
        </div>
      </div>

      <div className="card p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Automation Schedules</h3>
          <button className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-[11px] font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-500/20">
            <Plus size={14} /> Add Schedule
          </button>
        </div>
        <div className="space-y-2">
          {schedules.map((schedule) => (
            <div key={schedule.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{schedule.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Last: {schedule.lastRun} | Next: {schedule.nextRun}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 dark:text-slate-500 capitalize">{schedule.type}</span>
                <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded">
                  {schedule.isActive ? <ToggleRight size={16} className="text-emerald-500" /> : <ToggleLeft size={16} className="text-slate-400" />}
                </button>
                <button className="p-1 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded text-rose-400">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Send Test Message</h3>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter phone number (e.g., +919XXXXXXXXX)"
            className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
          <button className="flex items-center gap-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-[12px] font-semibold hover:bg-indigo-700">
            <Send size={14} /> Send Test
          </button>
        </div>
      </div>
    </div>
  );
}
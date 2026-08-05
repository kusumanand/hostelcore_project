"use client";

import { useState } from "react";
import { Receipt, Send, Search } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";

export default function ReceiptSharingPage() {
  const [receipts] = useState([
    { id: "RCT-001", student: "Rahul Sharma", amount: "₹15,000", date: "2026-07-30", shared: true },
    { id: "RCT-002", student: "Priya Patel", amount: "₹12,000", date: "2026-07-29", shared: true },
    { id: "RCT-003", student: "Amit Kumar", amount: "₹15,000", date: "2026-07-28", shared: false },
    { id: "RCT-004", student: "Sneha Gupta", amount: "₹18,000", date: "2026-07-27", shared: true },
  ]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Receipt Sharing" description="Instant payment receipt sharing via WhatsApp" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatsCard label="Receipts Shared Today" value="34" icon={<Receipt size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Pending Sharing" value="7" icon={<Receipt size={18} />} color="#D97706" bgColor="#FFFBEB" />
        <StatsCard label="Auto-Share Enabled" value="Yes" icon={<Send size={18} />} trend="up" color="#059669" bgColor="#ECFDF5" />
      </div>

      <div className="card p-4 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Receipt Template</h3>
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4">
          <p className="text-[12px] text-slate-600 dark:text-slate-400">
            Dear Parent, thank you for your payment of <strong className="text-slate-800 dark:text-slate-200">₹{`{amount}`}</strong> for <strong className="text-slate-800 dark:text-slate-200">{`{student}`}</strong>. Receipt #<strong className="text-slate-800 dark:text-slate-200">{`{receiptNo}`}</strong> has been generated. - Hostel Management
          </p>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Recent Receipts</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search..." className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg text-[12px] text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" />
            </div>
            <button className="px-2.5 py-1.5 bg-indigo-600 text-white rounded-lg text-[11px] font-semibold hover:bg-indigo-700">
              Share Pending
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Receipt No.</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Student</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Amount</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Date</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Status</th>
                <th className="text-left py-2 font-medium text-slate-500 dark:text-slate-400">Action</th>
              </tr>
            </thead>
            <tbody>
              {receipts.map((r) => (
                <tr key={r.id} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2.5 text-slate-700 dark:text-slate-300">{r.id}</td>
                  <td className="py-2.5 text-slate-700 dark:text-slate-300">{r.student}</td>
                  <td className="py-2.5 text-slate-700 dark:text-slate-300 font-medium">{r.amount}</td>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400">{r.date}</td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                      r.shared ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    }`}>
                      {r.shared ? "Shared" : "Pending"}
                    </span>
                  </td>
                  <td className="py-2.5">
                    <button className="p-1 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded text-indigo-500">
                      <Send size={14} />
                    </button>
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
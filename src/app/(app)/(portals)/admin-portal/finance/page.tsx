"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { IndianRupee, Wallet, RefreshCw } from "lucide-react";
import { FINANCE_SUMMARY, FEE_COLLECTION_TREND } from "@/lib/data/admin-portal-data";

export default function AdminFinancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Admin Portal · Fee & Finance Overview" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={<IndianRupee size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Fees Collected" value={`₹${(FINANCE_SUMMARY.collected / 100000).toFixed(1)}L`} deltaTone="up" delta="YTD" />
            <StatCard icon={<Wallet size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Pending Fees" value={`₹${(FINANCE_SUMMARY.pending / 1000).toFixed(0)}K`} deltaTone="down" delta="Outstanding" />
            <StatCard icon={<RefreshCw size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Refund Requests" value={String(FINANCE_SUMMARY.refundRequests)} deltaTone="neutral" delta="Pending" />
          </div>
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Fee Collection Trend</h3>
            <div className="min-h-[240px]">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={FEE_COLLECTION_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Line type="monotone" dataKey="collected" stroke="#0D9488" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <p className="text-[11px] text-slate-400">Detailed accounting, payroll processing, taxation, and ledgers are managed by the Accountant.</p>
        </>
      )}
    </main>
  );
}

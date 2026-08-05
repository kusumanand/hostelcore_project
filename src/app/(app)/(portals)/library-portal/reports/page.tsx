"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import StatCard from "@/components/ui/StatCard";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Download, IndianRupee, Clock } from "lucide-react";
import { ISSUES_TREND, POPULAR_BOOKS, FINE_COLLECTION } from "@/lib/data/librarian-data";

export default function LibraryReportsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Reports & Analytics" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="flex justify-end">
            <button className="text-[12px] font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1.5">
              <Download size={14} /> Export Report (PDF/Excel)
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard icon={<IndianRupee size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Fine Collected This Month" value={`₹${FINE_COLLECTION.thisMonth.toLocaleString("en-IN")}`} deltaTone="up" delta="Collected" />
            <StatCard icon={<Clock size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Fine Pending" value={`₹${FINE_COLLECTION.pending.toLocaleString("en-IN")}`} deltaTone="down" delta="Outstanding" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Monthly Issues Trend (Daily / Monthly Reports)</h3>
              <div className="min-h-[240px]">
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={ISSUES_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                    <Line type="monotone" dataKey="issues" stroke="#4338CA" strokeWidth={2.5} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Popular Books (Student Usage)</h3>
              <div className="min-h-[240px]">
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={POPULAR_BOOKS} layout="vertical" margin={{ top: 4, right: 12, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                    <XAxis type="number" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="title" width={140} tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                    <Bar dataKey="issues" fill="#B6852A" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Star, Award } from "lucide-react";
import { STAFF_PERFORMANCE, PRODUCTIVITY_TREND } from "@/lib/data/staff-manager-data";

export default function PerformancePage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Staff Manager Portal · Performance & Productivity" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Monthly Productivity Score</h3>
            <div className="min-h-[220px]">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={PRODUCTIVITY_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Line type="monotone" dataKey="score" stroke="#0D9488" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2"><Award size={14} /> Staff Performance Comparison</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {STAFF_PERFORMANCE.map((p, i) => (
                <div key={i} className="p-4 flex items-center justify-between">
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{p.staff}</p>
                  <div className="flex items-center gap-4 text-[12px] text-slate-500 dark:text-slate-400">
                    <span>{p.taskCompletion}% completion</span>
                    <span>{p.avgResponseTime} avg</span>
                    <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-100"><Star size={12} className="fill-gold text-gold" /> {p.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

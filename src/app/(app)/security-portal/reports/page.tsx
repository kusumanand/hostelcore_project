"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { DAILY_REPORTS, INCIDENTS, GATE_PASSES } from "@/lib/data/security-guard-data";

export default function SecurityReportsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Reports" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">Daily Security Report (Visitors & Passes)</h3>
            <div className="min-h-[240px]">
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={DAILY_REPORTS} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Bar dataKey="visitors" fill="#4338CA" radius={[6, 6, 0, 0]} name="Visitors" />
                  <Bar dataKey="gatePasses" fill="#B6852A" radius={[6, 6, 0, 0]} name="Gate Passes" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Gate Pass Report</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {GATE_PASSES.map((g) => (
                <div key={g.id} className="p-3.5 flex items-center justify-between">
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-100">{g.student} · {g.purpose}</p>
                  <span className="text-[11px] text-slate-400">{g.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card lg:col-span-2">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Incident Report Summary</h3></div>
            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {INCIDENTS.map((i) => (
                <div key={i.id} className="p-3.5 flex items-center justify-between">
                  <p className="text-[12.5px] text-slate-700 dark:text-slate-100">{i.title}</p>
                  <span className="text-[11px] text-slate-400">{i.category} · {i.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

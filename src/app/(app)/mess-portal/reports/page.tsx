"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Download } from "lucide-react";
import { MEALS_SERVED_TREND, COST_ANALYSIS, WASTAGE_ANALYSIS } from "@/lib/data/mess-manager-data";

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-4 h-full flex flex-col">
      <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">{title}</h3>
      <div className="flex-1 min-h-[240px]">{children}</div>
    </div>
  );
}

export default function MessReportsPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Mess Manager Portal · Reports & Analytics" />
      {loading ? (
        <PageSkeleton />
      ) : (
        <>
          <div className="flex justify-end">
            <button className="text-[12px] font-medium px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1.5">
              <Download size={14} /> Export Report (PDF/Excel)
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <ChartCard title="Meals Served (Weekly)">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MEALS_SERVED_TREND} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Line type="monotone" dataKey="meals" stroke="#0D9488" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Cost Analysis by Category">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={COST_ANALYSIS} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="category" tick={{ fontSize: 10, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Bar dataKey="cost" fill="#B6852A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Food Wastage Analysis (%)">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WASTAGE_ANALYSIS} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="meal" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                  <Bar dataKey="wastagePct" fill="#E11D48" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <div className="card p-4">
              <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Available Reports</h3>
              <ul className="space-y-2 text-[12px] text-slate-600 dark:text-slate-300 list-disc list-inside">
                <li>Student Attendance at Meals</li>
                <li>Menu Performance (most/least popular items)</li>
                <li>Inventory Usage Report</li>
                <li>Vendor Performance Report</li>
                <li>Complaint & Feedback Summary</li>
              </ul>
            </div>
          </div>
        </>
      )}
    </main>
  );
}

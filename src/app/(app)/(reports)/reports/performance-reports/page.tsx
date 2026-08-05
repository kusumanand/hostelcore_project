"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { TrendingUp, Star, Users, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatPercentage } from "@/lib/utils/report-utils";

const PERF_DATA = [
  { month: "Feb", avgScore: 82, reviews: 12, improvements: 8 },
  { month: "Mar", avgScore: 84, reviews: 14, improvements: 10 },
  { month: "Apr", avgScore: 83, reviews: 11, improvements: 9 },
  { month: "May", avgScore: 86, reviews: 15, improvements: 11 },
  { month: "Jun", avgScore: 88, reviews: 13, improvements: 12 },
  { month: "Jul", avgScore: 87, reviews: 16, improvements: 10 },
];

const RATINGS = [
  { name: "Excellent", value: 30, color: "#4338CA" },
  { name: "Good", value: 40, color: "#059669" },
  { name: "Average", value: 20, color: "#7C3AED" },
  { name: "Below Avg", value: 10, color: "#F59E0B" },
];

const PERF_RECORDS = [
  { emp: "EMP001", name: "Rajesh Kumar", dept: "Admin", score: 92, rating: "Excellent", reviews: 3, trend: "Up" },
  { emp: "EMP002", name: "Suresh Singh", dept: "Security", score: 85, rating: "Good", reviews: 2, trend: "Stable" },
  { emp: "EMP003", name: "Meena Devi", dept: "Housekeeping", score: 78, rating: "Average", reviews: 2, trend: "Up" },
  { emp: "EMP004", name: "Ravi Sharma", dept: "Mess", score: 88, rating: "Good", reviews: 3, trend: "Up" },
  { emp: "EMP005", name: "Anil Verma", dept: "Maintenance", score: 82, rating: "Good", reviews: 2, trend: "Stable" },
  { emp: "EMP006", name: "Priya Singh", dept: "Admin", score: 95, rating: "Excellent", reviews: 3, trend: "Up" },
  { emp: "EMP007", name: "Vijay Patel", dept: "Security", score: 80, rating: "Average", reviews: 2, trend: "Down" },
  { emp: "EMP008", name: "Amit Kumar", dept: "Mess", score: 75, rating: "Average", reviews: 1, trend: "Stable" },
  { emp: "EMP009", name: "Deepak Joshi", dept: "Maintenance", score: 70, rating: "Below Avg", reviews: 1, trend: "Up" },
  { emp: "EMP010", name: "Kavita Sharma", dept: "Admin", score: 90, rating: "Excellent", reviews: 2, trend: "Stable" },
];

const COLUMNS = [
  { key: "emp", label: "ID", width: "70px" },
  { key: "name", label: "Name" },
  { key: "dept", label: "Department" },
  { key: "score", label: "Score", render: (v: unknown) => <span className="font-medium">{v as number}</span> },
  { key: "rating", label: "Rating", render: (v: unknown) => {
    const s = v as string;
    const colors: Record<string, string> = { Excellent: "bg-emerald-100 text-emerald-700", Good: "bg-blue-100 text-blue-700", Average: "bg-amber-100 text-amber-700", "Below Avg": "bg-rose-100 text-rose-700" };
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>{s}</span>;
  }},
  { key: "reviews", label: "Reviews" },
  { key: "trend", label: "Trend", render: (v: unknown) => {
    const s = v as string;
    const colors: Record<string, string> = { Up: "text-emerald-600", Stable: "text-slate-400", Down: "text-rose-600" };
    return <span className={`font-medium ${colors[s] ?? ""}`}>{s}</span>;
  }},
];

export default function PerformanceReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => PERF_DATA, []);
  const ratings = useMemo(() => RATINGS, []);
  const records = useMemo(() => PERF_RECORDS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [`${Number(v) || 0}`, ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Performance Reports" description="Track employee performance scores, reviews, and improvement trends." exportData={records} filename="performance-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Avg Score" value="85.2" trend="up" trendValue="+2.1%" subtitle="this period" icon={<TrendingUp size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Total Reviews" value="81" trend="up" trendValue="+15.2%" subtitle="this period" icon={<Star size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Excellent Rated" value="30%" trend="up" trendValue="+5%" subtitle="this period" icon={<Users size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Improvements" value="60" trend="up" trendValue="+12.5%" subtitle="this period" icon={<TrendingUp size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Performance Score Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} domain={[60, 100]} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Line type="monotone" dataKey="avgScore" stroke="#4338CA" strokeWidth={2} dot={{ fill: "#4338CA", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Rating Distribution</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ratings} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {ratings.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Employee Performance" columns={COLUMNS} data={records} filename="employee-performance" searchPlaceholder="Search by name or department..." />
    </div>
  );
}
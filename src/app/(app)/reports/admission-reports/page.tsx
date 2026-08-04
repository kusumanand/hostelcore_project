"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Users, TrendingUp, UserPlus, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber } from "@/lib/utils/report-utils";

// ─── Sample Data ────────────────────────────────────────────────────────

const MONTHLY_ADMISSIONS = [
  { month: "Feb", new: 18, total: 320, dropout: 2 },
  { month: "Mar", new: 22, total: 340, dropout: 3 },
  { month: "Apr", new: 19, total: 356, dropout: 1 },
  { month: "May", new: 27, total: 382, dropout: 4 },
  { month: "Jun", new: 31, total: 409, dropout: 2 },
  { month: "Jul", new: 24, total: 431, dropout: 3 },
];

const ADMISSION_SOURCES = [
  { name: "Online Portal", value: 45, color: "#4338CA" },
  { name: "Referral", value: 25, color: "#059669" },
  { name: "Walk-in", value: 15, color: "#7C3AED" },
  { name: "Education Fair", value: 10, color: "#F59E0B" },
  { name: "Other", value: 5, color: "#E11D48" },
];

const ADMISSION_RECORDS = [
  { id: "ADM001", name: "Rahul Sharma", course: "B.Tech CSE", date: "01 Jul 2026", source: "Online Portal", status: "Confirmed" },
  { id: "ADM002", name: "Priya Patel", course: "BBA", date: "01 Jul 2026", source: "Referral", status: "Confirmed" },
  { id: "ADM003", name: "Amit Singh", course: "B.Tech ME", date: "02 Jul 2026", source: "Walk-in", status: "Pending" },
  { id: "ADM004", name: "Sneha Reddy", course: "B.Com", date: "02 Jul 2026", source: "Online Portal", status: "Confirmed" },
  { id: "ADM005", name: "Vikram Joshi", course: "B.Tech CSE", date: "03 Jul 2026", source: "Education Fair", status: "Confirmed" },
  { id: "ADM006", name: "Ananya Gupta", course: "BCA", date: "03 Jul 2026", source: "Online Portal", status: "Pending" },
  { id: "ADM007", name: "Arjun Kumar", course: "B.Tech EE", date: "04 Jul 2026", source: "Referral", status: "Confirmed" },
  { id: "ADM008", name: "Divya Nair", course: "BBA", date: "04 Jul 2026", source: "Online Portal", status: "Confirmed" },
  { id: "ADM009", name: "Karan Mehta", course: "B.Tech CSE", date: "05 Jul 2026", source: "Walk-in", status: "Pending" },
  { id: "ADM010", name: "Neha Verma", course: "B.Com", date: "05 Jul 2026", source: "Referral", status: "Confirmed" },
  { id: "ADM011", name: "Rohit Desai", course: "B.Tech ME", date: "06 Jul 2026", source: "Online Portal", status: "Confirmed" },
  { id: "ADM012", name: "Pooja Iyer", course: "BCA", date: "06 Jul 2026", source: "Education Fair", status: "Pending" },
];

const COLUMNS = [
  { key: "id", label: "Adm ID", width: "80px" },
  { key: "name", label: "Name" },
  { key: "course", label: "Course" },
  { key: "date", label: "Date", width: "100px" },
  { key: "source", label: "Source" },
  {
    key: "status",
    label: "Status",
    render: (value: unknown) => {
      const s = value as string;
      return (
        <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
          s === "Confirmed" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
        }`}>
          {s}
        </span>
      );
    },
  },
];

export default function AdmissionReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const monthlyData = useMemo(() => MONTHLY_ADMISSIONS, []);
  const sources = useMemo(() => ADMISSION_SOURCES, []);
  const records = useMemo(() => ADMISSION_RECORDS, []);

  const totalNew = monthlyData.reduce((s, m) => s + m.new, 0);
  const totalDropouts = monthlyData.reduce((s, m) => s + m.dropout, 0);
  const currentTotal = monthlyData[monthlyData.length - 1]?.total ?? 0;
  const avgMonthly = Math.round(totalNew / monthlyData.length);

  const handleImport = (data: Record<string, unknown>[]) => {
    console.log("Imported admission data:", data);
    setRefreshKey((k) => k + 1);
  };

  const numberFormatter = (value: unknown) => [formatNumber(Number(value) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader
        title="Admission Reports"
        description="Track admission trends, sources, and enrollment statistics across all courses."
        exportData={records}
        filename="admission-report"
        onImport={handleImport}
        actions={[
          { label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) },
        ]}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Enrolled" value={formatNumber(currentTotal)} trend="up" trendValue="+5.4%" subtitle="this period" icon={<Users size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="New Admissions" value={formatNumber(totalNew)} trend="up" trendValue="+12.8%" subtitle="this period" icon={<UserPlus size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Avg Monthly" value={formatNumber(avgMonthly)} trend="up" trendValue="+3.2%" subtitle="vs last period" icon={<TrendingUp size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Dropouts" value={formatNumber(totalDropouts)} trend="down" trendValue="-8.5%" subtitle="this period" icon={<Users size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Admissions Bar Chart */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Monthly Admissions</h3>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" /> New</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-400 inline-block" /> Dropouts</span>
            </div>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={numberFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="new" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="dropout" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Admission Sources Pie Chart */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Admission Sources</h3>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sources} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {sources.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={numberFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {sources.map((s) => (
              <span key={s.name} className="flex items-center gap-1 text-[11px] text-slate-500">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: s.color }} /> {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Admissions Table */}
      <DataTable title="Recent Admissions" columns={COLUMNS} data={records} filename="admission-records" searchPlaceholder="Search by name, course, or ID..." />
    </div>
  );
}
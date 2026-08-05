"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Fingerprint, TrendingUp, UserCheck, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatPercentage } from "@/lib/utils/report-utils";

const MONTHLY_ATTENDANCE = [
  { month: "Feb", present: 92, absent: 5, late: 3 },
  { month: "Mar", present: 94, absent: 4, late: 2 },
  { month: "Apr", present: 91, absent: 6, late: 3 },
  { month: "May", present: 95, absent: 3, late: 2 },
  { month: "Jun", present: 93, absent: 4, late: 3 },
  { month: "Jul", present: 96, absent: 2, late: 2 },
];

const ATTENDANCE_RECORDS = [
  { id: "ATD001", name: "Rahul Sharma", date: "01 Jul 2026", timeIn: "08:15 AM", timeOut: "06:30 PM", status: "Present" },
  { id: "ATD002", name: "Priya Patel", date: "01 Jul 2026", timeIn: "08:45 AM", timeOut: "05:45 PM", status: "Present" },
  { id: "ATD003", name: "Amit Singh", date: "01 Jul 2026", timeIn: "09:30 AM", timeOut: "04:00 PM", status: "Late" },
  { id: "ATD004", name: "Sneha Reddy", date: "01 Jul 2026", timeIn: "-", timeOut: "-", status: "Absent" },
  { id: "ATD005", name: "Vikram Joshi", date: "02 Jul 2026", timeIn: "08:00 AM", timeOut: "07:00 PM", status: "Present" },
  { id: "ATD006", name: "Ananya Gupta", date: "02 Jul 2026", timeIn: "08:30 AM", timeOut: "06:00 PM", status: "Present" },
  { id: "ATD007", name: "Arjun Kumar", date: "02 Jul 2026", timeIn: "10:00 AM", timeOut: "05:30 PM", status: "Late" },
  { id: "ATD008", name: "Divya Nair", date: "02 Jul 2026", timeIn: "-", timeOut: "-", status: "Absent" },
  { id: "ATD009", name: "Karan Mehta", date: "03 Jul 2026", timeIn: "08:10 AM", timeOut: "06:45 PM", status: "Present" },
  { id: "ATD010", name: "Neha Verma", date: "03 Jul 2026", timeIn: "08:50 AM", timeOut: "05:30 PM", status: "Present" },
  { id: "ATD011", name: "Rohit Desai", date: "03 Jul 2026", timeIn: "09:15 AM", timeOut: "04:30 PM", status: "Late" },
  { id: "ATD012", name: "Pooja Iyer", date: "03 Jul 2026", timeIn: "-", timeOut: "-", status: "Absent" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "80px" },
  { key: "name", label: "Name" },
  { key: "date", label: "Date", width: "100px" },
  { key: "timeIn", label: "Time In", width: "80px" },
  { key: "timeOut", label: "Time Out", width: "80px" },
  {
    key: "status", label: "Status",
    render: (value: unknown) => {
      const s = value as string;
      const colors: Record<string, string> = {
        Present: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        Late: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        Absent: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
      };
      return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>{s}</span>;
    },
  },
];

export default function AttendanceReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => MONTHLY_ATTENDANCE, []);
  const records = useMemo(() => ATTENDANCE_RECORDS, []);
  const avgPresent = data.reduce((s, m) => s + m.present, 0) / data.length;
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [`${Number(v) || 0}%`, ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Attendance Reports" description="Track attendance patterns, compliance rates, and punctuality across all residents." exportData={records} filename="attendance-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Avg Attendance" value={formatPercentage(avgPresent)} trend="up" trendValue="+2.1%" subtitle="this period" icon={<Fingerprint size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Present Today" value="142" trend="up" trendValue="+5" subtitle="vs yesterday" icon={<UserCheck size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Late Today" value="8" trend="down" trendValue="-2" subtitle="vs yesterday" icon={<TrendingUp size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Absent Today" value="6" trend="down" trendValue="-3" subtitle="vs yesterday" icon={<Fingerprint size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Monthly Attendance Rate</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v}%`} domain={[80, 100]} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="present" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Attendance Breakdown</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{ name: "Present", value: 85, color: "#4338CA" }, { name: "Late", value: 8, color: "#F59E0B" }, { name: "Absent", value: 7, color: "#E11D48" }]} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {[{ name: "Present", value: 85, color: "#4338CA" }, { name: "Late", value: 8, color: "#F59E0B" }, { name: "Absent", value: 7, color: "#E11D48" }].map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Attendance Records" columns={COLUMNS} data={records} filename="attendance-records" searchPlaceholder="Search by name or ID..." />
    </div>
  );
}
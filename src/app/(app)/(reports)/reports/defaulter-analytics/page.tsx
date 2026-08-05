"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { AlertTriangle, TrendingUp, Users, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency, formatNumber } from "@/lib/utils/report-utils";

const DEFAULTER_DATA = [
  { month: "Feb", defaulters: 12, amount: 180000, recovered: 120000 },
  { month: "Mar", defaulters: 10, amount: 150000, recovered: 135000 },
  { month: "Apr", defaulters: 14, amount: 210000, recovered: 140000 },
  { month: "May", defaulters: 9, amount: 135000, recovered: 125000 },
  { month: "Jun", defaulters: 8, amount: 120000, recovered: 110000 },
  { month: "Jul", defaulters: 6, amount: 90000, recovered: 85000 },
];

const RISK_LEVELS = [
  { name: "Low Risk", value: 45, color: "#059669" },
  { name: "Medium Risk", value: 30, color: "#F59E0B" },
  { name: "High Risk", value: 15, color: "#E11D48" },
  { name: "Critical", value: 10, color: "#7C3AED" },
];

const DEFAULTERS = [
  { id: "DEF001", name: "Rohit Desai", room: "A-102", amount: 15000, dueDays: 45, risk: "High", status: "Overdue" },
  { id: "DEF002", name: "Sneha Reddy", room: "C-302", amount: 20000, dueDays: 60, risk: "Critical", status: "Overdue" },
  { id: "DEF003", name: "Amit Singh", room: "A-105", amount: 5000, dueDays: 15, risk: "Low", status: "Reminder Sent" },
  { id: "DEF004", name: "Ananya Gupta", room: "A-201", amount: 13000, dueDays: 30, risk: "Medium", status: "Notice Sent" },
  { id: "DEF005", name: "Arjun Kumar", room: "C-101", amount: 15000, dueDays: 55, risk: "High", status: "Overdue" },
  { id: "DEF006", name: "Neha Verma", room: "C-201", amount: 18000, dueDays: 35, risk: "Medium", status: "Notice Sent" },
  { id: "DEF007", name: "Vikram Joshi", room: "B-101", amount: 2000, dueDays: 10, risk: "Low", status: "Reminder Sent" },
  { id: "DEF008", name: "Divya Nair", room: "B-205", amount: 1000, dueDays: 5, risk: "Low", status: "Reminder Sent" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "name", label: "Name" },
  { key: "room", label: "Room", width: "70px" },
  { key: "amount", label: "Amount", render: (v: unknown) => <span className="font-medium">{(v as number).toLocaleString("en-IN")}</span> },
  { key: "dueDays", label: "Due Days", render: (v: unknown) => <span className={`font-medium ${(v as number) > 30 ? "text-rose-600" : "text-amber-600"}`}>{v as number}d</span> },
  { key: "risk", label: "Risk", render: (v: unknown) => {
    const s = v as string;
    const colors: Record<string, string> = { Low: "bg-emerald-100 text-emerald-700", Medium: "bg-amber-100 text-amber-700", High: "bg-rose-100 text-rose-700", Critical: "bg-purple-100 text-purple-700" };
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>{s}</span>;
  }},
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    const colors: Record<string, string> = { Overdue: "bg-rose-100 text-rose-700", "Notice Sent": "bg-amber-100 text-amber-700", "Reminder Sent": "bg-blue-100 text-blue-700" };
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>{s}</span>;
  }},
];

export default function DefaulterAnalyticsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => DEFAULTER_DATA, []);
  const risks = useMemo(() => RISK_LEVELS, []);
  const records = useMemo(() => DEFAULTERS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatCurrency(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Defaulter Analytics" description="AI-powered defaulter prediction, risk analysis, and recovery tracking." exportData={records} filename="defaulter-analytics" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Current Defaulters" value={formatNumber(8)} trend="down" trendValue="-25%" subtitle="this month" icon={<AlertTriangle size={18} />} color="#E11D48" bgColor="#FEF2F2" />
        <StatsCard label="Total Outstanding" value={formatCurrency(89000)} trend="down" trendValue="-15.2%" subtitle="this month" icon={<AlertTriangle size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Recovery Rate" value="82%" trend="up" trendValue="+5.3%" subtitle="this period" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="High Risk" value={formatNumber(2)} trend="down" trendValue="-1" subtitle="this month" icon={<Users size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Defaulter Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="defaulters" fill="#E11D48" radius={[4, 4, 0, 0]} />
                <Bar dataKey="recovered" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Risk Distribution</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={risks} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {risks.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Defaulter List" columns={COLUMNS} data={records} filename="defaulter-list" searchPlaceholder="Search by name or room..." />
    </div>
  );
}
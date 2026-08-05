"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { Wallet, TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency } from "@/lib/utils/report-utils";

const BUDGET_DATA = [
  { month: "Feb", budget: 500000, actual: 410000, variance: 90000 },
  { month: "Mar", budget: 500000, actual: 430000, variance: 70000 },
  { month: "Apr", budget: 500000, actual: 445000, variance: 55000 },
  { month: "May", budget: 550000, actual: 460000, variance: 90000 },
  { month: "Jun", budget: 550000, actual: 480000, variance: 70000 },
  { month: "Jul", budget: 550000, actual: 495000, variance: 55000 },
];

const BUDGET_CATEGORIES = [
  { name: "Salary", budget: 200000, actual: 198000, color: "#4338CA" },
  { name: "Supplies", budget: 100000, actual: 78000, color: "#059669" },
  { name: "Utilities", budget: 80000, actual: 43000, color: "#7C3AED" },
  { name: "Maintenance", budget: 90000, actual: 48000, color: "#F59E0B" },
  { name: "Other", budget: 80000, actual: 32000, color: "#E11D48" },
];

const BUDGET_RECORDS = [
  { category: "Salary", budget: 200000, actual: 198000, variance: 2000, utilization: "99%" },
  { category: "Supplies", budget: 100000, actual: 78000, variance: 22000, utilization: "78%" },
  { category: "Utilities", budget: 80000, actual: 43000, variance: 37000, utilization: "54%" },
  { category: "Maintenance", budget: 90000, actual: 48000, variance: 42000, utilization: "53%" },
  { category: "Other", budget: 80000, actual: 32000, variance: 48000, utilization: "40%" },
  { category: "Total", budget: 550000, actual: 399000, variance: 151000, utilization: "73%" },
];

const COLUMNS = [
  { key: "category", label: "Category" },
  { key: "budget", label: "Budget", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "actual", label: "Actual", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "variance", label: "Variance", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "utilization", label: "Utilization" },
];

export default function BudgetReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => BUDGET_DATA, []);
  const categories = useMemo(() => BUDGET_CATEGORIES, []);
  const records = useMemo(() => BUDGET_RECORDS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatCurrency(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Budget Reports" description="Compare budget vs actual spending across all departments." exportData={records} filename="budget-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Budget" value={formatCurrency(550000)} trend="up" trendValue="0%" subtitle="this month" icon={<Wallet size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Actual Spend" value={formatCurrency(399000)} trend="up" trendValue="+6.1%" subtitle="this month" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Variance" value={formatCurrency(151000)} trend="down" trendValue="-12.5%" subtitle="under budget" icon={<TrendingDown size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Utilization" value="73%" trend="up" trendValue="+3.2%" subtitle="this month" icon={<Wallet size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Budget vs Actual</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="budget" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Category Budget vs Actual</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categories} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="budget" fill="#4338CA" radius={[0, 4, 4, 0]} />
                <Bar dataKey="actual" fill="#059669" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Budget vs Actual Summary" columns={COLUMNS} data={records} filename="budget-summary" searchPlaceholder="Search by category..." />
    </div>
  );
}
"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts";
import { TrendingUp, DollarSign, BarChart3, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency } from "@/lib/utils/report-utils";

const FORECAST_DATA = [
  { month: "Feb", actual: 620000, predicted: 610000 },
  { month: "Mar", actual: 655000, predicted: 640000 },
  { month: "Apr", actual: 640000, predicted: 660000 },
  { month: "May", actual: 700000, predicted: 690000 },
  { month: "Jun", actual: 735000, predicted: 720000 },
  { month: "Jul", actual: 760000, predicted: 750000 },
  { month: "Aug", actual: null, predicted: 780000 },
  { month: "Sep", actual: null, predicted: 795000 },
];

const REVENUE_METRICS = [
  { metric: "Avg Revenue/Month", value: formatCurrency(685000), change: "+8.2%" },
  { metric: "Projected Revenue", value: formatCurrency(1575000), change: "Next 2 months" },
  { metric: "Growth Rate", value: "8.2%", change: "+2.4%" },
  { metric: "Revenue/Student", value: formatCurrency(1850), change: "+5.1%" },
];

const FORECAST_RECORDS = [
  { month: "Feb", actual: 620000, predicted: 610000, variance: "1.6%", accuracy: "98.4%" },
  { month: "Mar", actual: 655000, predicted: 640000, variance: "2.3%", accuracy: "97.7%" },
  { month: "Apr", actual: 640000, predicted: 660000, variance: "3.1%", accuracy: "96.9%" },
  { month: "May", actual: 700000, predicted: 690000, variance: "1.4%", accuracy: "98.6%" },
  { month: "Jun", actual: 735000, predicted: 720000, variance: "2.0%", accuracy: "98.0%" },
  { month: "Jul", actual: 760000, predicted: 750000, variance: "1.3%", accuracy: "98.7%" },
  { month: "Aug", actual: "-", predicted: 780000, variance: "-", accuracy: "Forecast" },
  { month: "Sep", actual: "-", predicted: 795000, variance: "-", accuracy: "Forecast" },
];

const COLUMNS = [
  { key: "month", label: "Month", width: "80px" },
  { key: "actual", label: "Actual", render: (v: unknown) => typeof v === "number" ? formatCurrency(v) : String(v) },
  { key: "predicted", label: "Predicted", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "variance", label: "Variance" },
  { key: "accuracy", label: "Accuracy" },
];

export default function RevenueAnalyticsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => FORECAST_DATA, []);
  const records = useMemo(() => FORECAST_RECORDS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatCurrency(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Revenue Analytics" description="AI-powered revenue forecasting, trend analysis, and predictive insights." exportData={records} filename="revenue-analytics" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Avg Monthly Revenue" value={formatCurrency(685000)} trend="up" trendValue="+8.2%" subtitle="vs last period" icon={<DollarSign size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Projected (2mo)" value={formatCurrency(1575000)} trend="up" trendValue="+5.3%" subtitle="forecast" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Growth Rate" value="8.2%" trend="up" trendValue="+2.4%" subtitle="period growth" icon={<BarChart3 size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Forecast Accuracy" value="98.1%" trend="up" trendValue="+0.5%" subtitle="avg accuracy" icon={<TrendingUp size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="card p-4 mb-6">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Revenue Forecast (Actual vs Predicted)</h3>
        <div style={{ height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4338CA" stopOpacity={0.3} /><stop offset="95%" stopColor="#4338CA" stopOpacity={0} /></linearGradient>
                <linearGradient id="predFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#059669" stopOpacity={0.2} /><stop offset="95%" stopColor="#059669" stopOpacity={0} /></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              <Area type="monotone" dataKey="actual" stroke="#4338CA" strokeWidth={2} fill="url(#actualFill)" connectNulls={false} name="Actual" />
              <Area type="monotone" dataKey="predicted" stroke="#059669" strokeWidth={2} strokeDasharray="5 5" fill="url(#predFill)" name="Predicted" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <DataTable title="Forecast vs Actual" columns={COLUMNS} data={records} filename="revenue-forecast" searchPlaceholder="Search by month..." />
    </div>
  );
}
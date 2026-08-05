"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from "recharts";
import { TrendingUp, Activity, Brain, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency, formatNumber } from "@/lib/utils/report-utils";

const PREDICTIONS = [
  { month: "Aug", occupancy: 91, revenue: 780000, complaints: 18 },
  { month: "Sep", occupancy: 90, revenue: 795000, complaints: 16 },
  { month: "Oct", occupancy: 88, revenue: 770000, complaints: 20 },
  { month: "Nov", occupancy: 86, revenue: 750000, complaints: 22 },
];

const INSIGHTS = [
  { metric: "Occupancy Forecast", value: "88%", change: "+2.1%", detail: "Next quarter average" },
  { metric: "Revenue Projection", value: formatCurrency(3095000), change: "+5.3%", detail: "Next 4 months" },
  { metric: "Complaint Trend", value: "19", change: "-8.5%", detail: "Expected monthly avg" },
  { metric: "AI Confidence", value: "94.2%", change: "+1.5%", detail: "Prediction accuracy" },
];

const PREDICTION_RECORDS = [
  { month: "Aug", occupancy: "91%", revenue: formatCurrency(780000), complaints: "18", confidence: "95%" },
  { month: "Sep", occupancy: "90%", revenue: formatCurrency(795000), complaints: "16", confidence: "94%" },
  { month: "Oct", occupancy: "88%", revenue: formatCurrency(770000), complaints: "20", confidence: "93%" },
  { month: "Nov", occupancy: "86%", revenue: formatCurrency(750000), complaints: "22", confidence: "92%" },
];

const COLUMNS = [
  { key: "month", label: "Month", width: "80px" },
  { key: "occupancy", label: "Occupancy" },
  { key: "revenue", label: "Revenue" },
  { key: "complaints", label: "Complaints" },
  { key: "confidence", label: "AI Confidence" },
];

export default function PredictiveInsightsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => PREDICTIONS, []);
  const records = useMemo(() => PREDICTION_RECORDS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [`${Number(v) || 0}`, ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Predictive Insights" description="AI-powered predictions for occupancy, revenue, and operational trends." exportData={records} filename="predictive-insights" onImport={handleImport} actions={[{ label: "Generate Predictions", icon: <Brain size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Occupancy Forecast" value="88%" trend="up" trendValue="+2.1%" subtitle="next quarter avg" icon={<Activity size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Revenue Projection" value={formatCurrency(3095000)} trend="up" trendValue="+5.3%" subtitle="next 4 months" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Complaint Forecast" value="19" trend="down" trendValue="-8.5%" subtitle="expected monthly avg" icon={<Activity size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="AI Confidence" value="94.2%" trend="up" trendValue="+1.5%" subtitle="prediction accuracy" icon={<Brain size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">AI Predicted Occupancy</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <defs><linearGradient id="predOccFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4338CA" stopOpacity={0.3} /><stop offset="95%" stopColor="#4338CA" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} domain={[80, 100]} tickFormatter={(v: number) => `${v}%`} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Area type="monotone" dataKey="occupancy" stroke="#4338CA" strokeWidth={2} fill="url(#predOccFill)" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Revenue Prediction</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: unknown) => [formatCurrency(Number(v) || 0), ""]} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="revenue" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="AI Predictions" columns={COLUMNS} data={records} filename="predictions" searchPlaceholder="Search by month..." />
    </div>
  );
}
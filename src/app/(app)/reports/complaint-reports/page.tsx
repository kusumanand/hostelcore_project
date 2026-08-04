"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { ClipboardList, TrendingUp, Clock, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber } from "@/lib/utils/report-utils";

const MONTHLY_COMPLAINTS = [
  { month: "Feb", resolved: 28, pending: 6, new: 34 },
  { month: "Mar", resolved: 32, pending: 5, new: 31 },
  { month: "Apr", resolved: 30, pending: 7, new: 35 },
  { month: "May", resolved: 35, pending: 4, new: 28 },
  { month: "Jun", resolved: 38, pending: 3, new: 32 },
  { month: "Jul", resolved: 40, pending: 2, new: 29 },
];

const COMPLAINT_TYPES = [
  { name: "Maintenance", value: 85, color: "#4338CA" },
  { name: "Cleanliness", value: 45, color: "#059669" },
  { name: "Noise", value: 30, color: "#7C3AED" },
  { name: "Mess", value: 25, color: "#F59E0B" },
  { name: "Other", value: 15, color: "#E11D48" },
];

const COMPLAINTS = [
  { id: "CMP001", resident: "Rahul Sharma", type: "Maintenance", description: "AC not working", status: "Resolved", date: "01 Jul", priority: "High" },
  { id: "CMP002", resident: "Priya Patel", type: "Cleanliness", description: "Bathroom cleaning needed", status: "Resolved", date: "01 Jul", priority: "Medium" },
  { id: "CMP003", resident: "Amit Singh", type: "Noise", description: "Loud music from next room", status: "Pending", date: "02 Jul", priority: "Low" },
  { id: "CMP004", resident: "Sneha Reddy", type: "Mess", description: "Food quality issue", status: "Resolved", date: "02 Jul", priority: "High" },
  { id: "CMP005", resident: "Vikram Joshi", type: "Maintenance", description: "Fan not working", status: "Pending", date: "03 Jul", priority: "Medium" },
  { id: "CMP006", resident: "Ananya Gupta", type: "Other", description: "Lost key", status: "Resolved", date: "03 Jul", priority: "High" },
  { id: "CMP007", resident: "Arjun Kumar", type: "Maintenance", description: "Water leakage", status: "Resolved", date: "04 Jul", priority: "High" },
  { id: "CMP008", resident: "Divya Nair", type: "Cleanliness", description: "Common area cleaning", status: "Pending", date: "04 Jul", priority: "Low" },
  { id: "CMP009", resident: "Karan Mehta", type: "Noise", description: "Late night disturbance", status: "Resolved", date: "05 Jul", priority: "Medium" },
  { id: "CMP010", resident: "Neha Verma", type: "Maintenance", description: "Light bulb replacement", status: "Resolved", date: "05 Jul", priority: "Low" },
  { id: "CMP011", resident: "Rohit Desai", type: "Mess", description: "Vegetarian meal options", status: "Pending", date: "06 Jul", priority: "Medium" },
  { id: "CMP012", resident: "Pooja Iyer", type: "Other", description: "WiFi connectivity issue", status: "Resolved", date: "06 Jul", priority: "Medium" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "resident", label: "Resident" },
  { key: "type", label: "Type" },
  { key: "description", label: "Description" },
  { key: "date", label: "Date", width: "70px" },
  { key: "priority", label: "Priority", render: (v: unknown) => {
    const s = v as string;
    const colors: Record<string, string> = { High: "bg-rose-100 text-rose-700", Medium: "bg-amber-100 text-amber-700", Low: "bg-slate-100 text-slate-600" };
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>{s}</span>;
  }},
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "Resolved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{s}</span>;
  }},
];

export default function ComplaintReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => MONTHLY_COMPLAINTS, []);
  const types = useMemo(() => COMPLAINT_TYPES, []);
  const records = useMemo(() => COMPLAINTS, []);
  const total = data.reduce((s, m) => s + m.new, 0);
  const resolved = data.reduce((s, m) => s + m.resolved, 0);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Complaint Reports" description="Track complaint resolution, trends, and service quality metrics." exportData={records} filename="complaint-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Complaints" value={formatNumber(total)} trend="up" trendValue="+5.2%" subtitle="this period" icon={<ClipboardList size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Resolved" value={formatNumber(resolved)} trend="up" trendValue="+12.8%" subtitle="this period" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Resolution Rate" value="92%" trend="up" trendValue="+3.5%" subtitle="this period" icon={<Clock size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Avg Resolution" value="2.5 hrs" trend="down" trendValue="-0.5 hrs" subtitle="faster" icon={<Clock size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Monthly Complaints</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="resolved" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Complaint Categories</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={types} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {types.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Complaint Records" columns={COLUMNS} data={records} filename="complaint-records" searchPlaceholder="Search by resident, type, or description..." />
    </div>
  );
}
"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Calendar, TrendingUp, Clock, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber } from "@/lib/utils/report-utils";

const LEAVE_DATA = [
  { month: "Feb", total: 28, approved: 24, rejected: 4 },
  { month: "Mar", total: 32, approved: 28, rejected: 4 },
  { month: "Apr", total: 25, approved: 22, rejected: 3 },
  { month: "May", total: 35, approved: 30, rejected: 5 },
  { month: "Jun", total: 30, approved: 27, rejected: 3 },
  { month: "Jul", total: 22, approved: 20, rejected: 2 },
];

const LEAVE_TYPES = [
  { name: "Sick Leave", value: 45, color: "#4338CA" },
  { name: "Casual Leave", value: 35, color: "#059669" },
  { name: "Annual Leave", value: 25, color: "#7C3AED" },
  { name: "Other", value: 15, color: "#F59E0B" },
];

const LEAVE_RECORDS = [
  { id: "LEV001", name: "Rajesh Kumar", type: "Sick Leave", from: "01 Jul", to: "02 Jul", days: 2, status: "Approved" },
  { id: "LEV002", name: "Suresh Singh", type: "Casual Leave", from: "03 Jul", to: "03 Jul", days: 1, status: "Approved" },
  { id: "LEV003", name: "Meena Devi", type: "Annual Leave", from: "05 Jul", to: "07 Jul", days: 3, status: "Pending" },
  { id: "LEV004", name: "Ravi Sharma", type: "Sick Leave", from: "08 Jul", to: "08 Jul", days: 1, status: "Approved" },
  { id: "LEV005", name: "Anil Verma", type: "Casual Leave", from: "10 Jul", to: "10 Jul", days: 1, status: "Approved" },
  { id: "LEV006", name: "Priya Singh", type: "Annual Leave", from: "12 Jul", to: "15 Jul", days: 4, status: "Approved" },
  { id: "LEV007", name: "Vijay Patel", type: "Sick Leave", from: "14 Jul", to: "14 Jul", days: 1, status: "Pending" },
  { id: "LEV008", name: "Sunita Devi", type: "Other", from: "18 Jul", to: "18 Jul", days: 1, status: "Approved" },
  { id: "LEV009", name: "Amit Kumar", type: "Casual Leave", from: "20 Jul", to: "21 Jul", days: 2, status: "Approved" },
  { id: "LEV010", name: "Deepak Joshi", type: "Sick Leave", from: "22 Jul", to: "23 Jul", days: 2, status: "Approved" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "name", label: "Employee" },
  { key: "type", label: "Leave Type" },
  { key: "from", label: "From", width: "80px" },
  { key: "to", label: "To", width: "80px" },
  { key: "days", label: "Days", width: "50px" },
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "Approved" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{s}</span>;
  }},
];

export default function LeaveReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => LEAVE_DATA, []);
  const types = useMemo(() => LEAVE_TYPES, []);
  const records = useMemo(() => LEAVE_RECORDS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Leave Reports" description="Track leave applications, approvals, and employee absence patterns." exportData={records} filename="leave-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Leaves" value={formatNumber(data.reduce((s, m) => s + m.total, 0))} trend="up" trendValue="+8.2%" subtitle="this period" icon={<Calendar size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Approved" value={formatNumber(data.reduce((s, m) => s + m.approved, 0))} trend="up" trendValue="+10.5%" subtitle="this period" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Rejected" value={formatNumber(data.reduce((s, m) => s + m.rejected, 0))} trend="down" trendValue="-15.2%" subtitle="this period" icon={<Clock size={18} />} color="#E11D48" bgColor="#FEF2F2" />
        <StatsCard label="Avg Days" value="2.1" trend="up" trendValue="+0.3" subtitle="per leave" icon={<Calendar size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Monthly Leave Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="approved" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="rejected" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Leave Type Distribution</h3>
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
      <DataTable title="Leave Records" columns={COLUMNS} data={records} filename="leave-records" searchPlaceholder="Search by employee or leave type..." />
    </div>
  );
}
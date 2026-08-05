"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Users, TrendingUp, Clock, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber } from "@/lib/utils/report-utils";

const MONTHLY_VISITORS = [
  { month: "Feb", total: 210, approved: 195, rejected: 15 },
  { month: "Mar", total: 240, approved: 222, rejected: 18 },
  { month: "Apr", total: 225, approved: 210, rejected: 15 },
  { month: "May", total: 260, approved: 245, rejected: 15 },
  { month: "Jun", total: 280, approved: 262, rejected: 18 },
  { month: "Jul", total: 265, approved: 250, rejected: 15 },
];

const VISITOR_PURPOSE = [
  { name: "Family Visit", value: 120, color: "#4338CA" },
  { name: "Friends", value: 85, color: "#059669" },
  { name: "Delivery", value: 45, color: "#7C3AED" },
  { name: "Official", value: 30, color: "#F59E0B" },
  { name: "Other", value: 20, color: "#E11D48" },
];

const VISITORS = [
  { id: "VIS001", name: "Mr. Sharma", resident: "Rahul Sharma", purpose: "Family Visit", inTime: "10:00 AM", outTime: "04:00 PM", status: "Completed" },
  { id: "VIS002", name: "Mrs. Patel", resident: "Priya Patel", purpose: "Family Visit", inTime: "11:30 AM", outTime: "05:30 PM", status: "Completed" },
  { id: "VIS003", name: "Amit (Friend)", resident: "Amit Singh", purpose: "Friends", inTime: "02:00 PM", outTime: "06:00 PM", status: "Completed" },
  { id: "VIS004", name: "Delivery Agent", resident: "Sneha Reddy", purpose: "Delivery", inTime: "03:15 PM", outTime: "03:30 PM", status: "Completed" },
  { id: "VIS005", name: "College Official", resident: "Vikram Joshi", purpose: "Official", inTime: "09:00 AM", outTime: "11:00 AM", status: "Completed" },
  { id: "VIS006", name: "Mrs. Gupta", resident: "Ananya Gupta", purpose: "Family Visit", inTime: "12:00 PM", outTime: "-", status: "Active" },
  { id: "VIS007", name: "Rahul (Friend)", resident: "Arjun Kumar", purpose: "Friends", inTime: "04:00 PM", outTime: "-", status: "Active" },
  { id: "VIS008", name: "Food Delivery", resident: "Divya Nair", purpose: "Delivery", inTime: "07:30 PM", outTime: "07:45 PM", status: "Completed" },
  { id: "VIS009", name: "Mr. Mehta", resident: "Karan Mehta", purpose: "Family Visit", inTime: "10:30 AM", outTime: "03:00 PM", status: "Completed" },
  { id: "VIS010", name: "Vendor", resident: "Neha Verma", purpose: "Delivery", inTime: "02:00 PM", outTime: "02:20 PM", status: "Completed" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "name", label: "Visitor" },
  { key: "resident", label: "Resident" },
  { key: "purpose", label: "Purpose" },
  { key: "inTime", label: "In Time", width: "80px" },
  { key: "outTime", label: "Out Time", width: "80px" },
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "Completed" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"}`}>{s}</span>;
  }},
];

export default function VisitorReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => MONTHLY_VISITORS, []);
  const purposes = useMemo(() => VISITOR_PURPOSE, []);
  const records = useMemo(() => VISITORS, []);
  const total = data.reduce((s, m) => s + m.total, 0);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Visitor Reports" description="Track visitor entries, purpose analysis, and security compliance." exportData={records} filename="visitor-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Visitors" value={formatNumber(total)} trend="up" trendValue="+8.2%" subtitle="this period" icon={<Users size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Approved" value={formatNumber(data.reduce((s, m) => s + m.approved, 0))} trend="up" trendValue="+7.5%" subtitle="this period" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Rejected" value={formatNumber(data.reduce((s, m) => s + m.rejected, 0))} trend="down" trendValue="-5.2%" subtitle="this period" icon={<Users size={18} />} color="#E11D48" bgColor="#FEF2F2" />
        <StatsCard label="Active Now" value="2" trend="up" trendValue="0" subtitle="currently inside" icon={<Clock size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Monthly Visitor Trend</h3>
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
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Visit Purpose</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={purposes} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {purposes.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Visitor Log" columns={COLUMNS} data={records} filename="visitor-log" searchPlaceholder="Search by visitor name or resident..." />
    </div>
  );
}
"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Wallet, TrendingUp, Users, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency } from "@/lib/utils/report-utils";

const PAYROLL_DATA = [
  { month: "Feb", salary: 180000, bonuses: 12000, deductions: 8000, net: 184000 },
  { month: "Mar", salary: 185000, bonuses: 10000, deductions: 8500, net: 186500 },
  { month: "Apr", salary: 182000, bonuses: 15000, deductions: 7800, net: 189200 },
  { month: "May", salary: 190000, bonuses: 11000, deductions: 9200, net: 191800 },
  { month: "Jun", salary: 195000, bonuses: 13000, deductions: 8800, net: 199200 },
  { month: "Jul", salary: 198000, bonuses: 14000, deductions: 9500, net: 202500 },
];

const DEPT_WISE = [
  { name: "Admin", value: 85000, color: "#4338CA" },
  { name: "Security", value: 42000, color: "#059669" },
  { name: "Housekeeping", value: 38000, color: "#7C3AED" },
  { name: "Mess", value: 45000, color: "#F59E0B" },
  { name: "Maintenance", value: 35000, color: "#E11D48" },
];

const PAYROLL_RECORDS = [
  { emp: "EMP001", name: "Rajesh Kumar", dept: "Admin", salary: 45000, allowances: 5000, deductions: 2000, net: 48000 },
  { emp: "EMP002", name: "Suresh Singh", dept: "Security", salary: 25000, allowances: 3000, deductions: 1500, net: 26500 },
  { emp: "EMP003", name: "Meena Devi", dept: "Housekeeping", salary: 18000, allowances: 2000, deductions: 1000, net: 19000 },
  { emp: "EMP004", name: "Ravi Sharma", dept: "Mess", salary: 22000, allowances: 2500, deductions: 1200, net: 23300 },
  { emp: "EMP005", name: "Anil Verma", dept: "Maintenance", salary: 20000, allowances: 2000, deductions: 1000, net: 21000 },
  { emp: "EMP006", name: "Priya Singh", dept: "Admin", salary: 35000, allowances: 4000, deductions: 1800, net: 37200 },
  { emp: "EMP007", name: "Vijay Patel", dept: "Security", salary: 22000, allowances: 2500, deductions: 1200, net: 23300 },
  { emp: "EMP008", name: "Sunita Devi", dept: "Housekeeping", salary: 16000, allowances: 1500, deductions: 800, net: 16700 },
];

const COLUMNS = [
  { key: "emp", label: "Emp ID", width: "70px" },
  { key: "name", label: "Name" },
  { key: "dept", label: "Department" },
  { key: "salary", label: "Salary", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "allowances", label: "Allowances", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "deductions", label: "Deductions", render: (v: unknown) => formatCurrency(Number(v) || 0) },
  { key: "net", label: "Net Pay", render: (v: unknown) => <span className="font-medium">{formatCurrency(Number(v) || 0)}</span> },
];

export default function PayrollReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => PAYROLL_DATA, []);
  const depts = useMemo(() => DEPT_WISE, []);
  const records = useMemo(() => PAYROLL_RECORDS, []);
  const totalPayroll = data[data.length - 1]?.net ?? 0;
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatCurrency(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Payroll Reports" description="Track salary disbursements, department-wise payroll, and employee compensation." exportData={records} filename="payroll-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Monthly Payroll" value={formatCurrency(totalPayroll)} trend="up" trendValue="+3.5%" subtitle="this month" icon={<Wallet size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Total Employees" value="8" trend="up" trendValue="0" subtitle="full time" icon={<Users size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Avg Salary" value={formatCurrency(Math.round(totalPayroll / 8))} trend="up" trendValue="+2.1%" subtitle="per employee" icon={<TrendingUp size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Total Deductions" value={formatCurrency(9500)} trend="up" trendValue="+8.5%" subtitle="this month" icon={<Wallet size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Payroll Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="net" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="deductions" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Department-wise Payroll</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={depts} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {depts.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Employee Payroll Details" columns={COLUMNS} data={records} filename="payroll-details" searchPlaceholder="Search by name or department..." />
    </div>
  );
}
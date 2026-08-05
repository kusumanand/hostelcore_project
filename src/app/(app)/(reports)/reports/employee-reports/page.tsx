"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Users, TrendingUp, UserCheck, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber } from "@/lib/utils/report-utils";

const EMPLOYEE_DATA = [
  { month: "Feb", total: 42, active: 40, new: 2 },
  { month: "Mar", total: 44, active: 42, new: 2 },
  { month: "Apr", total: 43, active: 41, new: 1 },
  { month: "May", total: 45, active: 43, new: 2 },
  { month: "Jun", total: 46, active: 44, new: 1 },
  { month: "Jul", total: 48, active: 46, new: 2 },
];

const DEPT_WISE = [
  { name: "Admin", value: 8, color: "#4338CA" },
  { name: "Security", value: 12, color: "#059669" },
  { name: "Housekeeping", value: 10, color: "#7C3AED" },
  { name: "Mess", value: 10, color: "#F59E0B" },
  { name: "Maintenance", value: 8, color: "#E11D48" },
];

const EMPLOYEES = [
  { id: "EMP001", name: "Rajesh Kumar", dept: "Admin", role: "Manager", joined: "Jan 2024", status: "Active" },
  { id: "EMP002", name: "Suresh Singh", dept: "Security", role: "Security Guard", joined: "Mar 2023", status: "Active" },
  { id: "EMP003", name: "Meena Devi", dept: "Housekeeping", role: "Supervisor", joined: "Jun 2023", status: "Active" },
  { id: "EMP004", name: "Ravi Sharma", dept: "Mess", role: "Chef", joined: "Feb 2024", status: "Active" },
  { id: "EMP005", name: "Anil Verma", dept: "Maintenance", role: "Technician", joined: "Apr 2023", status: "Active" },
  { id: "EMP006", name: "Priya Singh", dept: "Admin", role: "Accountant", joined: "Jan 2024", status: "Active" },
  { id: "EMP007", name: "Vijay Patel", dept: "Security", role: "Head Security", joined: "Mar 2022", status: "Active" },
  { id: "EMP008", name: "Sunita Devi", dept: "Housekeeping", role: "Staff", joined: "Aug 2023", status: "Inactive" },
  { id: "EMP009", name: "Amit Kumar", dept: "Mess", role: "Cook", joined: "May 2024", status: "Active" },
  { id: "EMP010", name: "Deepak Joshi", dept: "Maintenance", role: "Electrician", joined: "Jul 2023", status: "Active" },
  { id: "EMP011", name: "Kavita Sharma", dept: "Admin", role: "Receptionist", joined: "Sep 2024", status: "Active" },
  { id: "EMP012", name: "Mohan Das", dept: "Security", role: "Security Guard", joined: "Nov 2023", status: "Active" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "name", label: "Name" },
  { key: "dept", label: "Department" },
  { key: "role", label: "Role" },
  { key: "joined", label: "Joined", width: "90px" },
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{s}</span>;
  }},
];

export default function EmployeeReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => EMPLOYEE_DATA, []);
  const depts = useMemo(() => DEPT_WISE, []);
  const records = useMemo(() => EMPLOYEES, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Employee Reports" description="Track staff strength, department distribution, and employee status." exportData={records} filename="employee-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Staff" value="48" trend="up" trendValue="+4.3%" subtitle="this period" icon={<Users size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Active" value="46" trend="up" trendValue="+2" subtitle="this month" icon={<UserCheck size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Departments" value="5" trend="up" trendValue="0" subtitle="unchanged" icon={<Users size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="New Hires" value="10" trend="up" trendValue="+3" subtitle="this year" icon={<TrendingUp size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Staff Strength Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="total" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="active" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Department Distribution</h3>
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
      <DataTable title="Employee Directory" columns={COLUMNS} data={records} filename="employee-directory" searchPlaceholder="Search by name, department, or role..." />
    </div>
  );
}
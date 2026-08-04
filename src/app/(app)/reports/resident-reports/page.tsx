"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Users, TrendingUp, UserPlus, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber } from "@/lib/utils/report-utils";

const RESIDENT_DATA = [
  { month: "Feb", total: 320, male: 180, female: 140 },
  { month: "Mar", total: 340, male: 192, female: 148 },
  { month: "Apr", total: 356, male: 200, female: 156 },
  { month: "May", total: 382, male: 215, female: 167 },
  { month: "Jun", total: 409, male: 230, female: 179 },
  { month: "Jul", total: 431, male: 242, female: 189 },
];

const RESIDENTS = [
  { id: "RES001", name: "Rahul Sharma", room: "A-101", course: "B.Tech CSE", year: "2nd", gender: "Male", status: "Active" },
  { id: "RES002", name: "Priya Patel", room: "B-203", course: "BBA", year: "1st", gender: "Female", status: "Active" },
  { id: "RES003", name: "Amit Singh", room: "A-105", course: "B.Tech ME", year: "3rd", gender: "Male", status: "Active" },
  { id: "RES004", name: "Sneha Reddy", room: "C-302", course: "B.Com", year: "2nd", gender: "Female", status: "Active" },
  { id: "RES005", name: "Vikram Joshi", room: "B-101", course: "B.Tech CSE", year: "1st", gender: "Male", status: "Active" },
  { id: "RES006", name: "Ananya Gupta", room: "A-201", course: "BCA", year: "3rd", gender: "Female", status: "Inactive" },
  { id: "RES007", name: "Arjun Kumar", room: "C-101", course: "B.Tech EE", year: "2nd", gender: "Male", status: "Active" },
  { id: "RES008", name: "Divya Nair", room: "B-205", course: "BBA", year: "1st", gender: "Female", status: "Active" },
  { id: "RES009", name: "Karan Mehta", room: "A-301", course: "B.Tech CSE", year: "4th", gender: "Male", status: "Active" },
  { id: "RES010", name: "Neha Verma", room: "C-201", course: "B.Com", year: "2nd", gender: "Female", status: "Active" },
  { id: "RES011", name: "Rohit Desai", room: "A-102", course: "B.Tech ME", year: "3rd", gender: "Male", status: "Active" },
  { id: "RES012", name: "Pooja Iyer", room: "B-301", course: "BCA", year: "1st", gender: "Female", status: "Inactive" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "name", label: "Name" },
  { key: "room", label: "Room", width: "70px" },
  { key: "course", label: "Course" },
  { key: "year", label: "Year", width: "60px" },
  { key: "gender", label: "Gender", width: "70px" },
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{s}</span>;
  }},
];

export default function ResidentReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => RESIDENT_DATA, []);
  const records = useMemo(() => RESIDENTS, []);
  const current = data[data.length - 1];
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Resident Reports" description="View resident demographics, distribution, and population trends." exportData={records} filename="resident-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Residents" value={formatNumber(current?.total ?? 0)} trend="up" trendValue="+5.4%" subtitle="this period" icon={<Users size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Male" value={formatNumber(current?.male ?? 0)} trend="up" trendValue="+5.2%" subtitle="this period" icon={<Users size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Female" value={formatNumber(current?.female ?? 0)} trend="up" trendValue="+5.6%" subtitle="this period" icon={<Users size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Active" value="10" trend="up" trendValue="+2" subtitle="this month" icon={<UserPlus size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Resident Population Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="male" stackId="a" fill="#4338CA" radius={[0, 0, 0, 0]} />
                <Bar dataKey="female" stackId="a" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Gender Distribution</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[{ name: "Male", value: 56, color: "#4338CA" }, { name: "Female", value: 44, color: "#059669" }]} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {[{ name: "Male", value: 56, color: "#4338CA" }, { name: "Female", value: 44, color: "#059669" }].map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Resident Directory" columns={COLUMNS} data={records} filename="resident-directory" searchPlaceholder="Search by name, room, or course..." />
    </div>
  );
}
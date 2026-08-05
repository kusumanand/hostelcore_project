"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Wallet, TrendingUp, TrendingDown, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency } from "@/lib/utils/report-utils";

const MONTHLY_EXPENSES = [
  { month: "Feb", salary: 180000, supplies: 65000, utilities: 45000, maintenance: 35000, other: 25000 },
  { month: "Mar", salary: 185000, supplies: 70000, utilities: 42000, maintenance: 38000, other: 28000 },
  { month: "Apr", salary: 182000, supplies: 68000, utilities: 48000, maintenance: 40000, other: 22000 },
  { month: "May", salary: 190000, supplies: 72000, utilities: 44000, maintenance: 42000, other: 30000 },
  { month: "Jun", salary: 195000, supplies: 75000, utilities: 46000, maintenance: 45000, other: 27000 },
  { month: "Jul", salary: 198000, supplies: 78000, utilities: 43000, maintenance: 48000, other: 32000 },
];

const EXPENSE_CATEGORIES = [
  { name: "Salary", value: 1130000, color: "#4338CA" },
  { name: "Supplies", value: 428000, color: "#059669" },
  { name: "Utilities", value: 268000, color: "#7C3AED" },
  { name: "Maintenance", value: 248000, color: "#F59E0B" },
  { name: "Other", value: 164000, color: "#E11D48" },
];

const EXPENSE_RECORDS = [
  { id: "EXP001", category: "Salary", description: "Staff salaries - July", amount: 198000, date: "01 Jul 2026", vendor: "Payroll", status: "Processed" },
  { id: "EXP002", category: "Supplies", description: "Cleaning supplies", amount: 28000, date: "03 Jul 2026", vendor: "CleanMart", status: "Paid" },
  { id: "EXP003", category: "Utilities", description: "Electricity bill", amount: 22000, date: "05 Jul 2026", vendor: "Power Corp", status: "Paid" },
  { id: "EXP004", category: "Maintenance", description: "AC repair - Block A", amount: 15000, date: "06 Jul 2026", vendor: "CoolFix", status: "Pending" },
  { id: "EXP005", category: "Supplies", description: "Kitchen supplies", amount: 35000, date: "08 Jul 2026", vendor: "FoodMart", status: "Paid" },
  { id: "EXP006", category: "Other", description: "Miscellaneous", amount: 12000, date: "10 Jul 2026", vendor: "Various", status: "Paid" },
  { id: "EXP007", category: "Utilities", description: "Water bill", amount: 8500, date: "12 Jul 2026", vendor: "WaterWorks", status: "Paid" },
  { id: "EXP008", category: "Maintenance", description: "Plumbing repair", amount: 18000, date: "15 Jul 2026", vendor: "PipePro", status: "Pending" },
  { id: "EXP009", category: "Supplies", description: "Office supplies", amount: 15000, date: "18 Jul 2026", vendor: "OfficeWorld", status: "Paid" },
  { id: "EXP010", category: "Other", description: "Staff training", amount: 20000, date: "20 Jul 2026", vendor: "Training Hub", status: "Pending" },
  { id: "EXP011", category: "Utilities", description: "Internet bill", amount: 12500, date: "22 Jul 2026", vendor: "NetConnect", status: "Paid" },
  { id: "EXP012", category: "Maintenance", description: "Elevator maintenance", amount: 15000, date: "25 Jul 2026", vendor: "Elevate", status: "Paid" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "category", label: "Category" },
  { key: "description", label: "Description" },
  { key: "amount", label: "Amount", render: (v: unknown) => <span className="font-medium">₹{(v as number).toLocaleString("en-IN")}</span> },
  { key: "date", label: "Date", width: "100px" },
  { key: "vendor", label: "Vendor" },
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "Paid" || s === "Processed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{s}</span>;
  }},
];

export default function ExpenseReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => MONTHLY_EXPENSES, []);
  const categories = useMemo(() => EXPENSE_CATEGORIES, []);
  const records = useMemo(() => EXPENSE_RECORDS, []);
  const total = data.reduce((s, m) => s + m.salary + m.supplies + m.utilities + m.maintenance + m.other, 0);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatCurrency(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Expense Reports" description="Monitor expenses, track spending patterns, and manage budgets across categories." exportData={records} filename="expense-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Expenses" value={formatCurrency(total)} trend="up" trendValue="+6.1%" subtitle="this period" icon={<Wallet size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Avg Monthly" value={formatCurrency(Math.round(total / data.length))} trend="up" trendValue="+3.5%" subtitle="vs last period" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Highest Category" value="Salary" trend="up" trendValue="58%" subtitle="of total" icon={<Wallet size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Pending Bills" value="3" trend="down" trendValue="-1" subtitle="this month" icon={<TrendingDown size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Monthly Expenses</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={2} margin={{ top: 4, right: 4, left: -18, bottom: 0 }} stackOffset="sign">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="salary" stackId="a" fill="#4338CA" radius={[0, 0, 0, 0]} />
                <Bar dataKey="supplies" stackId="a" fill="#059669" />
                <Bar dataKey="utilities" stackId="a" fill="#7C3AED" />
                <Bar dataKey="maintenance" stackId="a" fill="#F59E0B" />
                <Bar dataKey="other" stackId="a" fill="#E11D48" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Expense Distribution</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categories} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {categories.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Expense Records" columns={COLUMNS} data={records} filename="expense-records" searchPlaceholder="Search by category, vendor, or description..." />
    </div>
  );
}
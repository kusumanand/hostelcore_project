"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Wallet, TrendingUp, AlertTriangle, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency } from "@/lib/utils/report-utils";

// ─── Sample Data ────────────────────────────────────────────────────────

const MONTHLY_COLLECTION = [
  { month: "Feb", collected: 580000, pending: 120000, target: 650000 },
  { month: "Mar", collected: 610000, pending: 105000, target: 650000 },
  { month: "Apr", collected: 595000, pending: 130000, target: 650000 },
  { month: "May", collected: 650000, pending: 95000, target: 700000 },
  { month: "Jun", collected: 680000, pending: 85000, target: 700000 },
  { month: "Jul", collected: 710000, pending: 78000, target: 700000 },
];

const FEE_CATEGORIES = [
  { name: "Tuition Fee", value: 380000, color: "#4338CA" },
  { name: "Mess Fee", value: 185000, color: "#059669" },
  { name: "Hostel Rent", value: 120000, color: "#7C3AED" },
  { name: "Library Fee", value: 35000, color: "#F59E0B" },
  { name: "Other", value: 25000, color: "#E11D48" },
];

const FEE_RECORDS = [
  { id: "FEE001", resident: "Rahul Sharma", room: "A-101", dueDate: "05 Jul 2026", amount: 15000, paid: 15000, status: "Paid" },
  { id: "FEE002", resident: "Priya Patel", room: "B-203", dueDate: "05 Jul 2026", amount: 18000, paid: 18000, status: "Paid" },
  { id: "FEE003", resident: "Amit Singh", room: "A-105", dueDate: "05 Jul 2026", amount: 15000, paid: 10000, status: "Partial" },
  { id: "FEE004", resident: "Sneha Reddy", room: "C-302", dueDate: "05 Jul 2026", amount: 20000, paid: 0, status: "Pending" },
  { id: "FEE005", resident: "Vikram Joshi", room: "B-101", dueDate: "05 Jul 2026", amount: 15000, paid: 15000, status: "Paid" },
  { id: "FEE006", resident: "Ananya Gupta", room: "A-201", dueDate: "05 Jul 2026", amount: 18000, paid: 5000, status: "Partial" },
  { id: "FEE007", resident: "Arjun Kumar", room: "C-101", dueDate: "05 Jul 2026", amount: 15000, paid: 0, status: "Pending" },
  { id: "FEE008", resident: "Divya Nair", room: "B-205", dueDate: "05 Jul 2026", amount: 20000, paid: 20000, status: "Paid" },
  { id: "FEE009", resident: "Karan Mehta", room: "A-301", dueDate: "05 Jul 2026", amount: 15000, paid: 15000, status: "Paid" },
  { id: "FEE010", resident: "Neha Verma", room: "C-201", dueDate: "05 Jul 2026", amount: 18000, paid: 0, status: "Pending" },
  { id: "FEE011", resident: "Rohit Desai", room: "A-102", dueDate: "05 Jul 2026", amount: 15000, paid: 15000, status: "Paid" },
  { id: "FEE012", resident: "Pooja Iyer", room: "B-301", dueDate: "05 Jul 2026", amount: 18000, paid: 18000, status: "Paid" },
];

const COLUMNS = [
  { key: "id", label: "Fee ID", width: "80px" },
  { key: "resident", label: "Resident" },
  { key: "room", label: "Room", width: "80px" },
  { key: "dueDate", label: "Due Date", width: "100px" },
  {
    key: "amount",
    label: "Amount",
    render: (value: unknown) => (
      <span className="font-medium">₹{(value as number).toLocaleString("en-IN")}</span>
    ),
  },
  {
    key: "paid",
    label: "Paid",
    render: (value: unknown) => (
      <span className="font-medium">₹{(value as number).toLocaleString("en-IN")}</span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (value: unknown) => {
      const s = value as string;
      const colors: Record<string, string> = {
        Paid: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
        Partial: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
        Pending: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400",
      };
      return (
        <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${colors[s] ?? ""}`}>
          {s}
        </span>
      );
    },
  },
];

export default function FeeReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const monthlyData = useMemo(() => MONTHLY_COLLECTION, []);
  const categories = useMemo(() => FEE_CATEGORIES, []);
  const records = useMemo(() => FEE_RECORDS, []);

  const totalCollected = monthlyData.reduce((s, m) => s + m.collected, 0);
  const totalPending = monthlyData.reduce((s, m) => s + m.pending, 0);
  const totalTarget = monthlyData.reduce((s, m) => s + m.target, 0);
  const collectionRate = ((totalCollected / totalTarget) * 100).toFixed(1);

  const handleImport = (data: Record<string, unknown>[]) => {
    console.log("Imported fee data:", data);
    setRefreshKey((k) => k + 1);
  };

  const valueFormatter = (value: unknown) => [formatCurrency(Number(value) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader
        title="Fee Reports"
        description="Track fee collection, pending dues, and payment trends across all categories."
        exportData={records}
        filename="fee-report"
        onImport={handleImport}
        actions={[
          {
            label: "Refresh Data",
            icon: <RefreshCw size={14} />,
            onClick: () => setRefreshKey((k) => k + 1),
          },
        ]}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          label="Total Collected"
          value={formatCurrency(totalCollected)}
          trend="up"
          trendValue="+9.2%"
          subtitle="vs last period"
          icon={<Wallet size={18} />}
          color="#4338CA"
          bgColor="#EEF0FD"
        />
        <StatsCard
          label="Total Pending"
          value={formatCurrency(totalPending)}
          trend="down"
          trendValue="-12.5%"
          subtitle="vs last period"
          icon={<AlertTriangle size={18} />}
          color="#E11D48"
          bgColor="#FEF2F2"
        />
        <StatsCard
          label="Collection Rate"
          value={`${collectionRate}%`}
          trend="up"
          trendValue="+3.2%"
          subtitle="this month"
          icon={<TrendingUp size={18} />}
          color="#059669"
          bgColor="#ECFDF5"
        />
        <StatsCard
          label="Defaulters"
          value="8"
          trend="up"
          trendValue="+2"
          subtitle="this month"
          icon={<AlertTriangle size={18} />}
          color="#7C3AED"
          bgColor="#F5F3FF"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Collection Bar Chart */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
              Monthly Fee Collection
            </h3>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" /> Collected
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" /> Pending
              </span>
            </div>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip formatter={valueFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="collected" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fee Categories Pie Chart */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
              Fee Category Breakdown
            </h3>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categories}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {categories.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={valueFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {categories.map((cat) => (
              <span key={cat.name} className="flex items-center gap-1 text-[11px] text-slate-500">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: cat.color }} />
                {cat.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Fee Records Table */}
      <DataTable
        title="Fee Collection Records"
        columns={COLUMNS}
        data={records}
        filename="fee-records"
        searchPlaceholder="Search by name, room, or ID..."
      />
    </div>
  );
}
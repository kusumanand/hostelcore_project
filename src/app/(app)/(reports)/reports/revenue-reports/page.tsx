"use client";

import { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { DollarSign, TrendingUp, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatCurrency } from "@/lib/utils/report-utils";

// ─── Sample Data ────────────────────────────────────────────────────────

const MONTHLY_REVENUE = [
  { month: "Feb", revenue: 620000, expenses: 410000, profit: 210000 },
  { month: "Mar", revenue: 655000, expenses: 430000, profit: 225000 },
  { month: "Apr", revenue: 640000, expenses: 445000, profit: 195000 },
  { month: "May", revenue: 700000, expenses: 460000, profit: 240000 },
  { month: "Jun", revenue: 735000, expenses: 480000, profit: 255000 },
  { month: "Jul", revenue: 760000, expenses: 495000, profit: 265000 },
];

const REVENUE_STREAMS = [
  { name: "Room Rent", value: 420000, color: "#4338CA" },
  { name: "Mess Fees", value: 185000, color: "#059669" },
  { name: "Misc Fees", value: 95000, color: "#7C3AED" },
  { name: "Library", value: 35000, color: "#F59E0B" },
  { name: "Other", value: 25000, color: "#E11D48" },
];

const GROWTH_DATA = [
  { month: "Feb", growth: 3.2 },
  { month: "Mar", growth: 5.6 },
  { month: "Apr", growth: -2.3 },
  { month: "May", growth: 9.4 },
  { month: "Jun", growth: 5.0 },
  { month: "Jul", growth: 3.4 },
];

const TRANSACTIONS = [
  { id: "TXN001", date: "01 Jul 2026", resident: "Rahul Sharma", type: "Room Rent", amount: 15000, status: "Paid" },
  { id: "TXN002", date: "01 Jul 2026", resident: "Priya Patel", type: "Mess Fees", amount: 4500, status: "Paid" },
  { id: "TXN003", date: "02 Jul 2026", resident: "Amit Singh", type: "Room Rent", amount: 15000, status: "Paid" },
  { id: "TXN004", date: "02 Jul 2026", resident: "Sneha Reddy", type: "Library", amount: 500, status: "Paid" },
  { id: "TXN005", date: "03 Jul 2026", resident: "Vikram Joshi", type: "Misc Fees", amount: 2000, status: "Pending" },
  { id: "TXN006", date: "03 Jul 2026", resident: "Ananya Gupta", type: "Room Rent", amount: 15000, status: "Paid" },
  { id: "TXN007", date: "04 Jul 2026", resident: "Arjun Kumar", type: "Mess Fees", amount: 4500, status: "Paid" },
  { id: "TXN008", date: "04 Jul 2026", resident: "Divya Nair", type: "Other", amount: 1000, status: "Pending" },
  { id: "TXN009", date: "05 Jul 2026", resident: "Karan Mehta", type: "Room Rent", amount: 15000, status: "Paid" },
  { id: "TXN010", date: "05 Jul 2026", resident: "Neha Verma", type: "Misc Fees", amount: 2500, status: "Paid" },
  { id: "TXN011", date: "06 Jul 2026", resident: "Rohit Desai", type: "Room Rent", amount: 15000, status: "Pending" },
  { id: "TXN012", date: "06 Jul 2026", resident: "Pooja Iyer", type: "Mess Fees", amount: 4500, status: "Paid" },
];

const COLUMNS = [
  { key: "id", label: "Txn ID", width: "80px" },
  { key: "date", label: "Date", width: "100px" },
  { key: "resident", label: "Resident" },
  { key: "type", label: "Type" },
  {
    key: "amount",
    label: "Amount",
    render: (value: unknown) => (
      <span className="font-medium">{(value as number).toLocaleString("en-IN")}</span>
    ),
  },
  {
    key: "status",
    label: "Status",
    render: (value: unknown) => (
      <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
        value === "Paid" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
      }`}>
        {value as string}
      </span>
    ),
  },
];

export default function RevenueReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const monthlyData = useMemo(() => MONTHLY_REVENUE, []);
  const streamsData = useMemo(() => REVENUE_STREAMS, []);
  const growthData = useMemo(() => GROWTH_DATA, []);
  const transactions = useMemo(() => TRANSACTIONS, []);

  const totalRevenue = monthlyData.reduce((sum, m) => sum + m.revenue, 0);
  const totalExpenses = monthlyData.reduce((sum, m) => sum + m.expenses, 0);
  const totalProfit = monthlyData.reduce((sum, m) => sum + m.profit, 0);
  const avgGrowth = growthData.reduce((sum, m) => sum + m.growth, 0) / growthData.length;

  const handleImport = (data: Record<string, unknown>[]) => {
    console.log("Imported data:", data);
    setRefreshKey((k) => k + 1);
  };

  const currencyFormatter = (value: unknown) => [formatCurrency(Number(value) || 0), ""];
  const growthFormatter = (value: unknown) => [`${(Number(value) || 0).toFixed(1)}%`, "Growth"];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader
        title="Revenue Reports"
        description="Track revenue streams, expenses, and profitability across all hostel operations."
        exportData={transactions}
        filename="revenue-report"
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
          label="Total Revenue"
          value={formatCurrency(totalRevenue)}
          trend="up"
          trendValue="+8.2%"
          subtitle="this period"
          icon={<DollarSign size={18} />}
          color="#4338CA"
          bgColor="#EEF0FD"
        />
        <StatsCard
          label="Total Expenses"
          value={formatCurrency(totalExpenses)}
          trend="up"
          trendValue="+6.1%"
          subtitle="this period"
          icon={<DollarSign size={18} />}
          color="#E11D48"
          bgColor="#FEF2F2"
        />
        <StatsCard
          label="Net Profit"
          value={formatCurrency(totalProfit)}
          trend="up"
          trendValue="+11.3%"
          subtitle="this period"
          icon={<TrendingUp size={18} />}
          color="#059669"
          bgColor="#ECFDF5"
        />
        <StatsCard
          label="Avg Growth Rate"
          value={`${avgGrowth.toFixed(1)}%`}
          trend="up"
          trendValue="+2.4%"
          subtitle="vs last quarter"
          icon={<TrendingUp size={18} />}
          color="#7C3AED"
          bgColor="#F5F3FF"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue vs Expenses Bar Chart */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
              Revenue vs Expenses (Monthly)
            </h3>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block" /> Revenue
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" /> Expenses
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
                <Tooltip formatter={currencyFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="revenue" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#E11D48" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Streams Pie Chart */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
              Revenue Streams Breakdown
            </h3>
          </div>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={streamsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {streamsData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={currencyFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {streamsData.map((stream) => (
              <span key={stream.name} className="flex items-center gap-1 text-[11px] text-slate-500">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: stream.color }} />
                {stream.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Growth Rate Line Chart */}
      <div className="card p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">
            Revenue Growth Rate
          </h3>
          <span className="text-[11px] text-slate-400">Monthly growth %</span>
        </div>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growthData} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `${v}%`}
              />
              <Tooltip formatter={growthFormatter} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              <Line
                type="monotone"
                dataKey="growth"
                stroke="#4338CA"
                strokeWidth={2}
                dot={{ fill: "#4338CA", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions Table */}
      <DataTable
        title="Recent Transactions"
        columns={COLUMNS}
        data={transactions}
        filename="revenue-transactions"
        searchPlaceholder="Search transactions..."
      />
    </div>
  );
}
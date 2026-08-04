"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Utensils, TrendingUp, Users, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber, formatCurrency } from "@/lib/utils/report-utils";

const MESS_DATA = [
  { month: "Feb", meals: 8800, cost: 352000, rating: 4.2 },
  { month: "Mar", meals: 9050, cost: 362000, rating: 4.1 },
  { month: "Apr", meals: 8900, cost: 356000, rating: 4.3 },
  { month: "May", meals: 9150, cost: 366000, rating: 4.4 },
  { month: "Jun", meals: 9320, cost: 372800, rating: 4.5 },
  { month: "Jul", meals: 9200, cost: 368000, rating: 4.3 },
];

const MEAL_TYPES = [
  { name: "Breakfast", value: 3100, color: "#4338CA" },
  { name: "Lunch", value: 4200, color: "#059669" },
  { name: "Snacks", value: 2800, color: "#7C3AED" },
  { name: "Dinner", value: 3900, color: "#F59E0B" },
];

const MESS_RECORDS = [
  { date: "01 Jul", breakfast: 520, lunch: 680, snacks: 450, dinner: 640, total: 2290, cost: 91600 },
  { date: "02 Jul", breakfast: 510, lunch: 690, snacks: 440, dinner: 650, total: 2290, cost: 91600 },
  { date: "03 Jul", breakfast: 530, lunch: 670, snacks: 460, dinner: 630, total: 2290, cost: 91600 },
  { date: "04 Jul", breakfast: 500, lunch: 700, snacks: 430, dinner: 660, total: 2290, cost: 91600 },
  { date: "05 Jul", breakfast: 540, lunch: 660, snacks: 470, dinner: 620, total: 2290, cost: 91600 },
  { date: "06 Jul", breakfast: 490, lunch: 710, snacks: 420, dinner: 670, total: 2290, cost: 91600 },
  { date: "07 Jul", breakfast: 550, lunch: 650, snacks: 480, dinner: 610, total: 2290, cost: 91600 },
];

const COLUMNS = [
  { key: "date", label: "Date", width: "80px" },
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch", label: "Lunch" },
  { key: "snacks", label: "Snacks" },
  { key: "dinner", label: "Dinner" },
  { key: "total", label: "Total" },
  { key: "cost", label: "Cost", render: (v: unknown) => formatCurrency(Number(v) || 0) },
];

export default function MessReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => MESS_DATA, []);
  const meals = useMemo(() => MEAL_TYPES, []);
  const records = useMemo(() => MESS_RECORDS, []);
  const totalMeals = data.reduce((s, m) => s + m.meals, 0);
  const avgRating = data.reduce((s, m) => s + m.rating, 0) / data.length;
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Mess Reports" description="Track meal consumption, costs, and food service analytics." exportData={records} filename="mess-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Meals" value={formatNumber(totalMeals)} trend="up" trendValue="+4.5%" subtitle="this period" icon={<Utensils size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Avg Daily" value={formatNumber(Math.round(totalMeals / 180))} trend="up" trendValue="+2.1%" subtitle="meals/day" icon={<Users size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Avg Rating" value={avgRating.toFixed(1)} trend="up" trendValue="+0.2" subtitle="out of 5" icon={<TrendingUp size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
        <StatsCard label="Total Cost" value={formatCurrency(data.reduce((s, m) => s + m.cost, 0))} trend="up" trendValue="+4.5%" subtitle="this period" icon={<Utensils size={18} />} color="#E11D48" bgColor="#FEF2F2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Monthly Meal Count</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="meals" fill="#4338CA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Meal Distribution</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={meals} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {meals.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <DataTable title="Daily Meal Log" columns={COLUMNS} data={records} filename="mess-meal-log" searchPlaceholder="Search by date..." />
    </div>
  );
}
"use client";

import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { Package, TrendingUp, AlertTriangle, RefreshCw } from "lucide-react";
import ReportHeader from "@/components/ui/ReportHeader";
import StatsCard from "@/components/reports/StatsCard";
import DataTable from "@/components/reports/DataTable";
import { formatNumber, formatCurrency } from "@/lib/utils/report-utils";

const INVENTORY_DATA = [
  { month: "Feb", items: 1250, used: 420, ordered: 380 },
  { month: "Mar", items: 1210, used: 445, ordered: 400 },
  { month: "Apr", items: 1165, used: 430, ordered: 390 },
  { month: "May", items: 1125, used: 460, ordered: 420 },
  { month: "Jun", items: 1085, used: 475, ordered: 410 },
  { month: "Jul", items: 1020, used: 490, ordered: 430 },
];

const CATEGORIES = [
  { name: "Food Items", value: 45, color: "#4338CA" },
  { name: "Cleaning", value: 20, color: "#059669" },
  { name: "Stationery", value: 15, color: "#7C3AED" },
  { name: "Furniture", value: 12, color: "#F59E0B" },
  { name: "Other", value: 8, color: "#E11D48" },
];

const ITEMS = [
  { id: "INV001", name: "Rice (50kg)", category: "Food Items", stock: 120, unit: "kg", minStock: 50, status: "In Stock" },
  { id: "INV002", name: "Cleaning Detergent", category: "Cleaning", stock: 45, unit: "liters", minStock: 20, status: "In Stock" },
  { id: "INV003", name: "Notebooks", category: "Stationery", stock: 200, unit: "pcs", minStock: 50, status: "In Stock" },
  { id: "INV004", name: "Vegetable Oil", category: "Food Items", stock: 30, unit: "liters", minStock: 25, status: "Low Stock" },
  { id: "INV005", name: "Brooms", category: "Cleaning", stock: 15, unit: "pcs", minStock: 10, status: "In Stock" },
  { id: "INV006", name: "Light Bulbs", category: "Other", stock: 8, unit: "pcs", minStock: 15, status: "Low Stock" },
  { id: "INV007", name: "Desk Chairs", category: "Furniture", stock: 25, unit: "pcs", minStock: 5, status: "In Stock" },
  { id: "INV008", name: "Wheat Flour", category: "Food Items", stock: 80, unit: "kg", minStock: 40, status: "In Stock" },
  { id: "INV009", name: "Toilet Cleaner", category: "Cleaning", stock: 22, unit: "liters", minStock: 15, status: "In Stock" },
  { id: "INV010", name: "Pens (Box)", category: "Stationery", stock: 35, unit: "boxes", minStock: 10, status: "In Stock" },
  { id: "INV011", name: "Bed Sheets", category: "Furniture", stock: 12, unit: "pcs", minStock: 20, status: "Low Stock" },
  { id: "INV012", name: "Spices", category: "Food Items", stock: 18, unit: "kg", minStock: 10, status: "In Stock" },
];

const COLUMNS = [
  { key: "id", label: "ID", width: "70px" },
  { key: "name", label: "Item" },
  { key: "category", label: "Category" },
  { key: "stock", label: "Stock" },
  { key: "unit", label: "Unit", width: "60px" },
  { key: "minStock", label: "Min Stock", width: "70px" },
  { key: "status", label: "Status", render: (v: unknown) => {
    const s = v as string;
    return <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium ${s === "In Stock" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{s}</span>;
  }},
];

export default function InventoryReportsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const data = useMemo(() => INVENTORY_DATA, []);
  const categories = useMemo(() => CATEGORIES, []);
  const records = useMemo(() => ITEMS, []);
  const handleImport = (d: Record<string, unknown>[]) => { console.log("Imported:", d); setRefreshKey((k) => k + 1); };
  const fmt = (v: unknown) => [formatNumber(Number(v) || 0), ""];

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <ReportHeader title="Inventory Reports" description="Track stock levels, usage patterns, and procurement needs." exportData={records} filename="inventory-report" onImport={handleImport} actions={[{ label: "Refresh Data", icon: <RefreshCw size={14} />, onClick: () => setRefreshKey((k) => k + 1) }]} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard label="Total Items" value="2,450" trend="down" trendValue="-5.2%" subtitle="this period" icon={<Package size={18} />} color="#4338CA" bgColor="#EEF0FD" />
        <StatsCard label="Monthly Usage" value={formatNumber(data.reduce((s, m) => s + m.used, 0))} trend="up" trendValue="+8.5%" subtitle="this period" icon={<TrendingUp size={18} />} color="#059669" bgColor="#ECFDF5" />
        <StatsCard label="Low Stock" value="3" trend="up" trendValue="+1" subtitle="items need reorder" icon={<AlertTriangle size={18} />} color="#E11D48" bgColor="#FEF2F2" />
        <StatsCard label="Categories" value="5" trend="up" trendValue="0" subtitle="active categories" icon={<Package size={18} />} color="#7C3AED" bgColor="#F5F3FF" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Inventory Trend</h3>
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={4} margin={{ top: 4, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                <Tooltip formatter={fmt as any} contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.12)" }} />
                <Bar dataKey="items" fill="#4338CA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="used" fill="#FB7185" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-3">Category Distribution</h3>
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
      <DataTable title="Inventory Items" columns={COLUMNS} data={records} filename="inventory-items" searchPlaceholder="Search by item name or category..." />
    </div>
  );
}
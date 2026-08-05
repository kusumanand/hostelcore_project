"use client";

import { useState, useMemo } from "react";
import {
  AlertTriangle,
  Search,
  RefreshCw,
  Package,
  Clock,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface StockAlert {
  id: string;
  item: string;
  category: string;
  currentStock: number;
  minThreshold: number;
  maxThreshold: number;
  unit: string;
  status: "critical" | "low" | "overstocked" | "normal";
  lastRestocked: string;
  location: string;
}

const ALERTS: StockAlert[] = [
  { id: "STK-001", item: "LED Bulbs (9W)", category: "Electrical", currentStock: 5, minThreshold: 20, maxThreshold: 100, unit: "pcs", status: "critical", lastRestocked: "2026-03-01", location: "Store Room A" },
  { id: "STK-002", item: "Ceiling Fan Capacitors", category: "Electrical", currentStock: 8, minThreshold: 15, maxThreshold: 50, unit: "pcs", status: "low", lastRestocked: "2026-02-15", location: "Store Room A" },
  { id: "STK-003", item: "Bathroom Soap (Liquid)", category: "Consumables", currentStock: 12, minThreshold: 30, maxThreshold: 120, unit: "liters", status: "critical", lastRestocked: "2026-03-10", location: "Store Room B" },
  { id: "STK-004", item: "Toilet Paper Rolls", category: "Consumables", currentStock: 45, minThreshold: 50, maxThreshold: 200, unit: "rolls", status: "low", lastRestocked: "2026-03-20", location: "Store Room B" },
  { id: "STK-005", item: "LED Tube Lights", category: "Electrical", currentStock: 25, minThreshold: 10, maxThreshold: 60, unit: "pcs", status: "normal", lastRestocked: "2026-03-25", location: "Store Room A" },
  { id: "STK-006", item: "Cleaning Detergent", category: "Consumables", currentStock: 150, minThreshold: 20, maxThreshold: 80, unit: "kg", status: "overstocked", lastRestocked: "2026-04-01", location: "Store Room B" },
  { id: "STK-007", item: "Fire Extinguisher Powder", category: "Safety", currentStock: 3, minThreshold: 5, maxThreshold: 20, unit: "kg", status: "critical", lastRestocked: "2025-12-15", location: "Store Room A" },
  { id: "STK-008", item: "First Aid Kits", category: "Medical", currentStock: 4, minThreshold: 10, maxThreshold: 30, unit: "kits", status: "low", lastRestocked: "2026-02-28", location: "Store Room B" },
  { id: "STK-009", item: "Plastic Chairs", category: "Furniture", currentStock: 60, minThreshold: 20, maxThreshold: 50, unit: "pcs", status: "overstocked", lastRestocked: "2026-03-15", location: "Store Room C" },
  { id: "STK-010", item: "Water Purifier Filters", category: "Appliances", currentStock: 2, minThreshold: 8, maxThreshold: 25, unit: "pcs", status: "critical", lastRestocked: "2026-01-20", location: "Store Room A" },
];

export default function StockAlertsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return ALERTS.filter((a) => {
      const matchesSearch = a.item.toLowerCase().includes(searchQuery.toLowerCase()) || a.id.toLowerCase().includes(searchQuery.toLowerCase()) || a.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const criticalCount = ALERTS.filter((a) => a.status === "critical").length;
  const lowCount = ALERTS.filter((a) => a.status === "low").length;
  const overstockedCount = ALERTS.filter((a) => a.status === "overstocked").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      critical: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      low: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      overstocked: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
      normal: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
    };
    return styles[status] || styles.normal;
  };

  const statusIcon = (status: string) => {
    switch (status) {
      case "critical": return <AlertTriangle size={14} className="text-red-500" />;
      case "low": return <ArrowDown size={14} className="text-amber-500" />;
      case "overstocked": return <ArrowUp size={14} className="text-blue-500" />;
      default: return <CheckCircle2 size={14} className="text-emerald-500" />;
    }
  };

  const getStockPercentage = (current: number, min: number, max: number) => {
    if (current < min) return (current / min) * 50;
    if (current > max) return 50 + Math.min(((current - max) / max) * 50, 50);
    return 50 + ((current - min) / (max - min)) * 50;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory · Stock Alerts" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Package size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Items" value={String(ALERTS.length)} delta="Tracked stock" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#E11D48" iconBg="#FDE9ED" label="Critical" value={String(criticalCount)} delta="Immediate action needed" deltaTone="neutral" />
        <StatCard icon={<ArrowDown size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Low Stock" value={String(lowCount)} delta="Restock soon" deltaTone="neutral" />
        <StatCard icon={<ArrowUp size={18} />} iconColor="#2563EB" iconBg="#E3F2FB" label="Overstocked" value={String(overstockedCount)} delta="Excess inventory" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search stock items..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="critical">Critical</option>
            <option value="low">Low Stock</option>
            <option value="normal">Normal</option>
            <option value="overstocked">Overstocked</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/inventory" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Back to Inventory
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((alert) => (
          <div key={alert.id} className={`card p-4 border-l-4 ${alert.status === "critical" ? "border-l-red-500" : alert.status === "low" ? "border-l-amber-500" : alert.status === "overstocked" ? "border-l-blue-500" : "border-l-emerald-500"}`}>
            <div className="flex items-start justify-between flex-wrap gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-slate-100 dark:bg-navy-800">
                  {statusIcon(alert.status)}
                </div>
                <div>
                  <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{alert.item}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">{alert.id} · {alert.category} · {alert.location}</p>
                </div>
              </div>
              <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium ${statusBadge(alert.status)}`}>
                {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                  <span>Stock Level</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{alert.currentStock} / {alert.maxThreshold} {alert.unit}</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-navy-800">
                  <div
                    className={`h-full rounded-full transition-all ${alert.status === "critical" ? "bg-red-500" : alert.status === "low" ? "bg-amber-500" : alert.status === "overstocked" ? "bg-blue-500" : "bg-emerald-500"}`}
                    style={{ width: `${Math.min((alert.currentStock / alert.maxThreshold) * 100, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                  <span>Min: {alert.minThreshold}</span>
                  <span>Max: {alert.maxThreshold}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[10px] text-slate-400">Last Restocked</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300">{alert.lastRestocked}</p>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-8 text-center text-[13px] text-slate-400">No stock alerts found.</div>
        )}
      </div>
    </main>
  );
}
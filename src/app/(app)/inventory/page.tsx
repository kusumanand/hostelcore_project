"use client";

import { useState, useMemo } from "react";
import {
  Boxes,
  Sofa,
  ShoppingCart,
  Building2,
  AlertTriangle,
  QrCode,
  Wrench,
  Search,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface AssetItem {
  id: string;
  name: string;
  category: string;
  location: string;
  status: "operational" | "maintenance" | "retired" | "damaged";
  assignedTo: string;
  purchaseDate: string;
  value: number;
  lastService: string;
}

const ASSETS: AssetItem[] = [
  { id: "AST-001", name: "Wooden Bed Frame", category: "Furniture", location: "Block A - Room 101", status: "operational", assignedTo: "Rahul Sharma", purchaseDate: "2024-01-15", value: 8500, lastService: "2026-03-10" },
  { id: "AST-002", name: "Study Table", category: "Furniture", location: "Block B - Room 205", status: "operational", assignedTo: "Priya Singh", purchaseDate: "2024-02-20", value: 4200, lastService: "2026-02-28" },
  { id: "AST-003", name: "Ceiling Fan", category: "Electrical", location: "Block C - Room 310", status: "maintenance", assignedTo: "Amit Kumar", purchaseDate: "2023-11-10", value: 1800, lastService: "2026-01-15" },
  { id: "AST-004", name: "Water Cooler", category: "Appliances", location: "Block A - Ground Floor", status: "operational", assignedTo: "Common Area", purchaseDate: "2023-06-01", value: 15000, lastService: "2026-04-05" },
  { id: "AST-005", name: "Almirah", category: "Furniture", location: "Block B - Room 108", status: "damaged", assignedTo: "Sneha Patel", purchaseDate: "2024-03-10", value: 6200, lastService: "2025-12-20" },
  { id: "AST-006", name: "LED TV", category: "Electronics", location: "Common Room - Block A", status: "operational", assignedTo: "Common Area", purchaseDate: "2024-05-15", value: 28000, lastService: "2026-03-25" },
  { id: "AST-007", name: "Air Conditioner", category: "Appliances", location: "Block C - Room 201", status: "operational", assignedTo: "Vikram Joshi", purchaseDate: "2024-04-01", value: 35000, lastService: "2026-02-10" },
  { id: "AST-008", name: "Washing Machine", category: "Appliances", location: "Laundry Room - Block B", status: "maintenance", assignedTo: "Common Area", purchaseDate: "2023-08-20", value: 12000, lastService: "2026-01-30" },
  { id: "AST-009", name: "Mattress", category: "Furniture", location: "Block A - Room 102", status: "retired", assignedTo: "—", purchaseDate: "2022-12-01", value: 3000, lastService: "2025-06-15" },
  { id: "AST-010", name: "Fire Extinguisher", category: "Safety", location: "Block A - Corridor", status: "operational", assignedTo: "Common Area", purchaseDate: "2024-01-10", value: 2500, lastService: "2026-04-01" },
];

const categories = ["All", "Furniture", "Electrical", "Appliances", "Electronics", "Safety"];
const statuses = ["All", "operational", "maintenance", "damaged", "retired"];

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredAssets = useMemo(() => {
    return ASSETS.filter((asset) => {
      const matchesSearch =
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "All" || asset.category === categoryFilter;
      const matchesStatus = statusFilter === "All" || asset.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchQuery, categoryFilter, statusFilter]);

  const totalValue = ASSETS.reduce((sum, a) => sum + a.value, 0);
  const operationalCount = ASSETS.filter((a) => a.status === "operational").length;
  const maintenanceCount = ASSETS.filter((a) => a.status === "maintenance").length;
  const damagedCount = ASSETS.filter((a) => a.status === "damaged").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      operational: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      maintenance: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      damaged: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
      retired: "bg-slate-50 text-slate-500 border-slate-200 dark:bg-navy-700 dark:text-slate-400",
    };
    return styles[status] || styles.operational;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory & Assets" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Package size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Assets" value={String(ASSETS.length)} delta="All categories" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Operational" value={String(operationalCount)} delta={`${Math.round((operationalCount / ASSETS.length) * 100)}% of total`} deltaTone="up" />
        <StatCard icon={<Wrench size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Under Maintenance" value={String(maintenanceCount)} delta="Needs attention" deltaTone="neutral" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Value" value={`₹${(totalValue / 1000).toFixed(1)}K`} delta="Asset valuation" deltaTone="neutral" />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Link href="/inventory/furniture" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Sofa size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Furniture</span>
        </Link>
        <Link href="/inventory/purchase-orders" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><ShoppingCart size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Purchase Orders</span>
        </Link>
        <Link href="/inventory/vendor-management" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Building2 size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Vendors</span>
        </Link>
        <Link href="/inventory/stock-alerts" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><AlertTriangle size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Stock Alerts</span>
        </Link>
        <Link href="/inventory/qr-asset-tracking" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><QrCode size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">QR Tracking</span>
        </Link>
        <Link href="/inventory/maintenance-scheduling" className="card p-3 flex flex-col items-center gap-2 hover:border-gold/50 transition-all group">
          <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center"><Wrench size={18} className="text-navy-950 dark:text-white" /></div>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300 group-hover:text-gold transition-colors">Maintenance</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search assets..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            {statuses.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
          <button onClick={() => { setSearchQuery(""); setCategoryFilter("All"); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Assets Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Asset ID</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Assigned To</th>
                <th className="px-4 py-3 font-semibold">Value</th>
                <th className="px-4 py-3 font-semibold">Last Service</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredAssets.map((asset) => (
                <tr key={asset.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{asset.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{asset.name}</td>
                  <td className="px-4 py-3">{asset.category}</td>
                  <td className="px-4 py-3 text-slate-500">{asset.location}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(asset.status)}`}>
                      {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">{asset.assignedTo}</td>
                  <td className="px-4 py-3 font-medium">₹{asset.value.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-500">{asset.lastService}</td>
                </tr>
              ))}
              {filteredAssets.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-[13px] text-slate-400">No assets found matching your filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Summary */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Category Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {categories.filter((c) => c !== "All").map((cat) => {
            const items = ASSETS.filter((a) => a.category === cat);
            const catValue = items.reduce((s, a) => s + a.value, 0);
            return (
              <div key={cat} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{cat}</p>
                <p className="text-[18px] font-bold text-slate-800 dark:text-white mt-1">{items.length}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">₹{(catValue / 1000).toFixed(1)}K value</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function IndianRupee({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="6" y1="3" x2="18" y2="3" />
      <path d="M6 3a6 6 0 0 0 0 12h2" />
      <path d="M10 15L6 21" />
      <path d="M18 3a6 6 0 0 1 0 12h-2" />
    </svg>
  );
}
"use client";

import { useState, useMemo } from "react";
import {
  Sofa,
  Search,
  RefreshCw,
  CheckCircle2,
  Wrench,
  AlertTriangle,
  Package,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import Link from "next/link";

interface FurnitureItem {
  id: string;
  name: string;
  material: string;
  location: string;
  status: "good" | "needs-repair" | "damaged";
  assignedTo: string;
  purchaseDate: string;
  value: number;
  lastInspection: string;
}

const FURNITURE: FurnitureItem[] = [
  { id: "FRN-001", name: "Wooden Bed Frame", material: "Sheesham Wood", location: "Block A - Room 101", status: "good", assignedTo: "Rahul Sharma", purchaseDate: "2024-01-15", value: 8500, lastInspection: "2026-04-01" },
  { id: "FRN-002", name: "Study Table", material: "Engineered Wood", location: "Block B - Room 205", status: "good", assignedTo: "Priya Singh", purchaseDate: "2024-02-20", value: 4200, lastInspection: "2026-03-28" },
  { id: "FRN-003", name: "Almirah", material: "Steel", location: "Block A - Room 102", status: "needs-repair", assignedTo: "Amit Kumar", purchaseDate: "2023-11-10", value: 6200, lastInspection: "2026-02-15" },
  { id: "FRN-004", name: "Chair", material: "Plastic Molded", location: "Block C - Room 310", status: "damaged", assignedTo: "Sneha Patel", purchaseDate: "2024-03-05", value: 1200, lastInspection: "2025-12-20" },
  { id: "FRN-005", name: "Bookshelf", material: "Engineered Wood", location: "Block B - Common Room", status: "good", assignedTo: "Common Area", purchaseDate: "2024-04-10", value: 5500, lastInspection: "2026-03-15" },
  { id: "FRN-006", name: "Mattress", material: "Memory Foam", location: "Block A - Room 103", status: "good", assignedTo: "Vikram Joshi", purchaseDate: "2024-01-20", value: 3000, lastInspection: "2026-04-02" },
  { id: "FRN-007", name: "Wooden Desk", material: "Sheesham Wood", location: "Block C - Room 201", status: "needs-repair", assignedTo: "Priya Mehta", purchaseDate: "2023-09-15", value: 4800, lastInspection: "2026-01-10" },
  { id: "FRN-008", name: "Cot Frame", material: "Iron", location: "Block B - Room 106", status: "good", assignedTo: "Rohit Singh", purchaseDate: "2024-02-28", value: 7200, lastInspection: "2026-03-20" },
];

export default function FurniturePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return FURNITURE.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase()) || item.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const totalValue = FURNITURE.reduce((s, f) => s + f.value, 0);
  const goodCount = FURNITURE.filter((f) => f.status === "good").length;
  const repairCount = FURNITURE.filter((f) => f.status === "needs-repair").length;

  const statusBadge = (status: string) => {
    const styles: Record<string, string> = {
      good: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
      "needs-repair": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
      damaged: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
    };
    return styles[status] || styles.good;
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Inventory · Furniture Tracking" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Sofa size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Furniture" value={String(FURNITURE.length)} delta="All items" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Good Condition" value={String(goodCount)} delta={`${Math.round((goodCount / FURNITURE.length) * 100)}%`} deltaTone="up" />
        <StatCard icon={<Wrench size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Needs Repair" value={String(repairCount)} delta="Requires attention" deltaTone="neutral" />
        <StatCard icon={<Package size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Value" value={`₹${(totalValue / 1000).toFixed(1)}K`} delta="Asset value" deltaTone="neutral" />
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search furniture..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="good">Good</option>
            <option value="needs-repair">Needs Repair</option>
            <option value="damaged">Damaged</option>
          </select>
          <button onClick={() => { setSearchQuery(""); setStatusFilter("All"); }} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[12px] text-slate-600 hover:bg-slate-100 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-700 transition-colors">
            <RefreshCw size={14} /> Reset
          </button>
          <Link href="/inventory" className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors ml-auto">
            ← Back to Inventory
          </Link>
        </div>
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Material</th>
                <th className="px-4 py-3 font-semibold">Location</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Assigned To</th>
                <th className="px-4 py-3 font-semibold">Value</th>
                <th className="px-4 py-3 font-semibold">Last Inspection</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((item) => (
                <tr key={item.id} className="text-[12px] text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{item.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{item.name}</td>
                  <td className="px-4 py-3">{item.material}</td>
                  <td className="px-4 py-3 text-slate-500">{item.location}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(item.status)}`}>
                      {item.status === "needs-repair" ? "Needs Repair" : item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">{item.assignedTo}</td>
                  <td className="px-4 py-3 font-medium">₹{item.value.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-500">{item.lastInspection}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-[13px] text-slate-400">No furniture items found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Material Summary */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Material Composition</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {["Sheesham Wood", "Engineered Wood", "Steel", "Iron", "Plastic Molded", "Memory Foam"].map((mat) => {
            const count = FURNITURE.filter((f) => f.material === mat).length;
            if (count === 0) return null;
            return (
              <div key={mat} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{mat}</p>
                <p className="text-[18px] font-bold text-slate-800 dark:text-white mt-1">{count}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
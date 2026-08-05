"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  Truck, FileText, CheckCircle2, Building2, ClipboardList, Receipt,
  CalendarDays, Search, Printer, Download, RefreshCw,
  Users, AlertTriangle, Clock, PlusCircle, Wrench,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface WorkOrder {
  id: string;
  vendor: string;
  category: string;
  building: string;
  description: string;
  assignedDate: string;
  deadline: string;
  amount: number;
  status: "in-progress" | "completed" | "pending" | "overdue";
}

const CATEGORIES = ["All Categories", "Plumbing", "Electrical", "Carpentry", "Cleaning", "Security", "IT / Networking"];
const BUILDINGS = ["All Buildings", "Block A", "Block B", "Block C", "Mess Hall", "Admin Block"];

function generateWorkOrders(): WorkOrder[] {
  const vendors = ["Sharma Electricals", "Goyal Plumbing", "Urban Cleaners", "SecureTech Security", "NetPro Solutions", "Royal Carpentry", "GreenScape Services"];
  const categories = ["Plumbing", "Electrical", "Carpentry", "Cleaning", "Security", "IT / Networking"];
  const buildings = ["Block A", "Block B", "Block C", "Mess Hall", "Admin Block"];
  const descriptions = [
    "Repair leaking pipes in washrooms", "Replace faulty ceiling fans", "Fix broken cupboard locks",
    "Deep cleaning of common areas", "Install new CCTV cameras", "Configure network switches",
    "Repaint corridor walls", "Replace water pump motor", "Repair dining hall chairs",
    "Upgrade access control system", "Fix AC units in study room", "Repair roof water leakage",
  ];
  return vendors.map((vendor, idx) => {
    const category = categories[idx % categories.length];
    const building = buildings[idx % buildings.length];
    const statusArr: WorkOrder["status"][] = ["in-progress", "completed", "pending", "overdue"];
    return {
      id: "WO-" + String(1001 + idx),
      vendor,
      category,
      building,
      description: descriptions[idx % descriptions.length],
      assignedDate: "01 Apr 2026",
      deadline: "1" + (idx % 5) + " Apr 2026",
      amount: 5000 + Math.floor(Math.random() * 45000),
      status: statusArr[idx % statusArr.length],
    };
  });
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");

function statusBadge(status: WorkOrder["status"]) {
  const map: Record<WorkOrder["status"], { label: string; cls: string }> = {
    "in-progress": { label: "In Progress", cls: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
    completed: { label: "Completed", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    pending: { label: "Pending", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
    overdue: { label: "Overdue", cls: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300" },
  };
  return map[status];
}

export default function VendorAssignmentPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All Categories");
  const [building, setBuilding] = useState("All Buildings");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = useMemo(() => generateWorkOrders(), []);
  const activeVendors = data.length;
  const pendingOrders = data.filter(d => d.status === "pending" || d.status === "overdue").length;
  const completedTasks = data.filter(d => d.status === "completed").length;
  const totalAmount = data.reduce((s, d) => s + d.amount, 0);
  const inProgress = data.filter(d => d.status === "in-progress").length;
  const overdue = data.filter(d => d.status === "overdue").length;

  const filtered = data.filter(d => {
    const matchCat = category === "All Categories" || d.category === category;
    const matchBldg = building === "All Buildings" || d.building === building;
    const matchSearch = !searchQuery ||
      d.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchBldg && matchSearch;
  });

  const handlePrint = useCallback(() => window.print(), []);
  const handleExport = useCallback(() => alert("Export functionality will be available in the next update."), []);
  const handleRefresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  }, []);

  if (loading) {
    return (
      <main className="flex-1 overflow-y-auto p-5 space-y-5">
        <div className="animate-pulse space-y-5">
          <div className="h-24 rounded-2xl bg-slate-200 dark:bg-navy-700/60" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-24 rounded-2xl bg-slate-200 dark:bg-navy-700/60" />)}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 print:p-0">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Vendor Assignment" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <Wrench size={15} className="text-slate-400" />
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <Building2 size={15} className="text-slate-400" />
          <select
            value={building}
            onChange={e => setBuilding(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {BUILDINGS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search vendors / jobs..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="text-[13px] text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none w-full placeholder:text-slate-400"
          />
        </div>
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Print"><Printer size={15} /><span className="hidden sm:inline">Print</span></button>
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Export"><Download size={15} /><span className="hidden sm:inline">Export</span></button>
        <button onClick={handleRefresh} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Refresh"><RefreshCw size={15} /><span className="hidden sm:inline">Refresh</span></button>
      </div>

      {/* ─── KPI Cards ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 print:grid-cols-4">
        <StatCard icon={<Truck size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active Vendors" value={String(activeVendors)} delta="Registered" deltaTone="neutral" />
        <StatCard icon={<FileText size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Orders" value={String(pendingOrders)} delta="Needs follow-up" deltaTone="warning" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Completed Tasks" value={String(completedTasks)} delta="This week" deltaTone="up" />
        <StatCard icon={<Receipt size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Total Value" value={fmt(totalAmount)} delta="Open orders" deltaTone="neutral" />
        <StatCard icon={<ClipboardList size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="In Progress" value={String(inProgress)} delta="Active" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Overdue" value={String(overdue)} delta="Needs attention" deltaTone="down" />
        <StatCard icon={<Users size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Categories" value={String(CATEGORIES.length - 1)} delta="Services" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Avg Turnaround" value="3.2 days" delta="Last 30 days" deltaTone="neutral" />
      </div>

      {/* ─── Vendor Pool Card ─────────────────────────────────────────── */}
      <div className="card p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">
              <Truck size={24} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Vendor Pool & Work Order Tracking</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Centralize vendor contacts, assign work orders, and monitor job status from request to completion.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl gold-gradient text-navy-950 text-[13px] font-semibold hover:brightness-105 transition shrink-0">
            <PlusCircle size={15} /> Create Vendor Request
          </button>
        </div>
      </div>

      {/* ─── Work Orders Table ────────────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Open Work Orders</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Vendor assignments and maintenance jobs across buildings</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Work Order</th>
                <th className="px-4 py-3 font-semibold">Vendor</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Building</th>
                <th className="px-4 py-3 font-semibold">Description</th>
                <th className="px-4 py-3 font-semibold">Deadline</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(wo => {
                const badge = statusBadge(wo.status);
                return (
                  <tr key={wo.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{wo.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{wo.vendor}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{wo.category}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{wo.building}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400 max-w-[220px] truncate">{wo.description}</td>
                    <td className="px-4 py-3">{wo.deadline}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{fmt(wo.amount)}</td>
                    <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>{badge.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Work Orders:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Vendors:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{new Set(filtered.map(f => f.vendor)).size}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Total Value:</span><span className="ml-2 font-bold text-blue-600 dark:text-blue-400">{fmt(filtered.reduce((s, f) => s + f.amount, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Completed:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{filtered.filter(f => f.status === "completed").length}</span></div>
          </div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Vendor Assignment | Part of HostelCore Hostel Management Module · Updated {now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
      </div>
    </main>
  );
}

"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  PieChart, FileText, ArrowRight, BarChart3, Briefcase,
  CalendarDays, Search, Printer, Download, RefreshCw,
  TrendingUp, TrendingDown, CheckCircle2, AlertTriangle,
  ChevronDown, ChevronRight, Building2, Wallet, Target,
  Plus, XCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface BudgetItem {
  id: string;
  category: string;
  allocated: number;
  spent: number;
  committed: number;
  remaining: number;
  status: "on-track" | "warning" | "over" | "not-started";
  department: string;
}

const DEPARTMENTS = ["All Departments", "Housekeeping", "Maintenance", "Food & Mess", "Security", "Admin & HR"];

function generateBudgetData(): BudgetItem[] {
  const base = [
    { category: "Electricity & Utilities", allocated: 480000, spent: 218000, committed: 42000, department: "Maintenance" },
    { category: "Food & Supplies", allocated: 1260000, spent: 612000, committed: 88000, department: "Food & Mess" },
    { category: "Salaries & Wages", allocated: 2400000, spent: 1180000, committed: 0, department: "Admin & HR" },
    { category: "Housekeeping", allocated: 360000, spent: 198000, committed: 15000, department: "Housekeeping" },
    { category: "Security Services", allocated: 420000, spent: 105000, committed: 0, department: "Security" },
    { category: "Repairs & Maintenance", allocated: 280000, spent: 194000, committed: 45000, department: "Maintenance" },
    { category: "Laundry Services", allocated: 190000, spent: 86000, committed: 12000, department: "Housekeeping" },
    { category: "Stationery & Office", allocated: 120000, spent: 64000, committed: 8000, department: "Admin & HR" },
    { category: "Internet & Telecom", allocated: 96000, spent: 41000, committed: 0, department: "Admin & HR" },
    { category: "Medical & First-Aid", allocated: 150000, spent: 22000, committed: 6000, department: "Admin & HR" },
    { category: "Contingency Fund", allocated: 200000, spent: 45000, committed: 20000, department: "Maintenance" },
    { category: "Miscellaneous", allocated: 120000, spent: 78000, committed: 9000, department: "Admin & HR" },
  ];
  return base.map((b, idx) => {
    const remaining = b.allocated - b.spent - b.committed;
    const usedPct = b.allocated > 0 ? (b.spent / b.allocated) * 100 : 0;
    const status: BudgetItem["status"] =
      usedPct > 90 ? "over" : usedPct > 75 ? "warning" : usedPct > 0 ? "on-track" : "not-started";
    return { id: "BUD-" + String(idx + 1).padStart(2, "0"), ...b, remaining, status };
  });
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");
const pct = (v: number) => v.toLocaleString("en-IN", { maximumFractionDigits: 0 }) + "%";

function statusBadge(status: BudgetItem["status"]) {
  const map: Record<BudgetItem["status"], { label: string; cls: string }> = {
    "on-track": { label: "On Track", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    warning: { label: "Warning", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
    over: { label: "Over Budget", cls: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300" },
    "not-started": { label: "Not Started", cls: "bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-300" },
  };
  return map[status];
}

export default function BudgetPlanningPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState("All Departments");
  const [searchQuery, setSearchQuery] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(() => generateBudgetData());
  const [newBudget, setNewBudget] = useState({ category: "", department: "Housekeeping", allocated: "" });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = budgetItems;
  const annualBudget = 6240000;
  const totalSpent = data.reduce((s, d) => s + d.spent, 0);
  const totalCommitted = data.reduce((s, d) => s + d.committed, 0);
  const totalRemaining = data.reduce((s, d) => s + d.remaining, 0);
  const usagePct = (totalSpent / annualBudget) * 100;
  const overBudget = data.filter(d => d.status === "over").length;
  const warningCount = data.filter(d => d.status === "warning").length;

  const filtered = data.filter(d => {
    const matchDept = department === "All Departments" || d.department === department;
    const matchSearch = !searchQuery || d.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDept && matchSearch;
  });

  const handlePrint = useCallback(() => window.print(), []);
  const handleExport = useCallback(() => alert("Export functionality will be available in the next update."), []);
  const handleRefresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  }, []);

  const handleCreateBudget = () => {
    if (!newBudget.category || !newBudget.allocated) return;
    const allocated = Number(newBudget.allocated);
    const newId = "BUD-" + String(budgetItems.length + 1).padStart(2, "0");
    setBudgetItems(prev => [...prev, {
      id: newId,
      category: newBudget.category,
      allocated,
      spent: 0,
      committed: 0,
      remaining: allocated,
      status: "not-started",
      department: newBudget.department,
    }]);
    setShowCreateModal(false);
    setNewBudget({ category: "", department: "Housekeeping", allocated: "" });
  };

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
      <WelcomeHeader subtitle="HostelCore · Finance · Budget Planning" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">FY {now.getFullYear()}-{now.getFullYear() + 1}</span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <Building2 size={15} className="text-slate-400" />
          <select
            value={department}
            onChange={e => setDepartment(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="text-[13px] text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none w-full placeholder:text-slate-400"
          />
        </div>
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Print"><Printer size={15} /><span className="hidden sm:inline">Print</span></button>
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Export"><Download size={15} /><span className="hidden sm:inline">Export</span></button>
        <button onClick={handleRefresh} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Refresh"><RefreshCw size={15} /><span className="hidden sm:inline">Refresh</span></button>
        <button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl gold-gradient text-navy-950 text-[13px] font-semibold shadow-sm hover:brightness-105 transition-all" title="Create Budget">
          <Plus size={15} /><span className="hidden sm:inline">Create Budget</span>
        </button>
      </div>

      {/* ─── KPI Cards ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 print:grid-cols-4">
        <StatCard icon={<PieChart size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Annual Budget" value={fmt(annualBudget)} delta="Planned" deltaTone="neutral" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Spent" value={fmt(totalSpent)} delta={pct(usagePct) + " used"} deltaTone="up" />
        <StatCard icon={<Briefcase size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Committed" value={fmt(totalCommitted)} delta="In pipeline" deltaTone="neutral" />
        <StatCard icon={<Wallet size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Remaining" value={fmt(totalRemaining)} delta={pct(100 - usagePct) + " available"} deltaTone="neutral" />
        <StatCard icon={<Target size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Utilisation" value={pct(usagePct)} delta={usagePct >= 75 ? "High" : "Healthy"} deltaTone={usagePct >= 75 ? "down" : "up"} />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Warning Lines" value={String(warningCount)} delta="Need review" deltaTone="warning" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Over Budget" value={String(overBudget)} delta="Exceeded" deltaTone="down" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Monthly Avg Spent" value={fmt(Math.round(totalSpent / 11))} delta={`Since Apr ${now.getFullYear() - 1}`} deltaTone="neutral" />
      </div>

      {/* ─── Budget Allocation Card ───────────────────────────────────── */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <PieChart size={18} className="text-gold-dark dark:text-gold" /> Budget Allocation by Department
          </h2>
          <button onClick={() => setShowReport(!showReport)} className="flex items-center gap-1.5 text-[12px] font-medium text-gold-dark dark:text-gold hover:underline">
            {showReport ? <ChevronDown size={14} /> : <ChevronRight size={14} />} {showReport ? "Hide" : "View"} Report
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-3">
            {DEPARTMENTS.filter(d => d !== "All Departments").map(dept => {
              const items = data.filter(i => i.department === dept);
              const allocated = items.reduce((s, i) => s + i.allocated, 0);
              const spent = items.reduce((s, i) => s + i.spent, 0);
              const p = allocated > 0 ? (spent / allocated) * 100 : 0;
              return (
                <div key={dept}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-medium text-slate-700 dark:text-slate-200">{dept}</span>
                    <span className="text-slate-500 dark:text-slate-400">{fmt(spent)} / {fmt(allocated)}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${p > 90 ? "bg-rose-500" : p > 75 ? "bg-amber-500" : "bg-emerald-500"}`}
                      style={{ width: Math.min(p, 100) + "%" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rounded-xl border border-slate-100 dark:border-navy-700/60 p-4 space-y-3">
            <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Budget Summary</h3>
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between"><span className="text-slate-500">Allocated</span><span className="font-semibold text-slate-800 dark:text-white">{fmt(annualBudget)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Spent</span><span className="font-semibold text-emerald-600">{fmt(totalSpent)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Committed</span><span className="font-semibold text-amber-600">{fmt(totalCommitted)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Remaining</span><span className="font-semibold text-blue-600">{fmt(totalRemaining)}</span></div>
              <div className="border-t border-slate-200 dark:border-navy-700/60 pt-2 flex justify-between"><span className="text-slate-500">Utilisation</span><span className="font-bold text-slate-800 dark:text-white">{pct(usagePct)}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Budget Line Items Table ──────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Budget Line Items</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Allocated vs spent across cost centres for FY {now.getFullYear()}-{now.getFullYear() + 1}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Allocated</th>
                <th className="px-4 py-3 font-semibold">Spent</th>
                <th className="px-4 py-3 font-semibold">Committed</th>
                <th className="px-4 py-3 font-semibold">Remaining</th>
                <th className="px-4 py-3 font-semibold">Usage</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(item => {
                const usage = item.allocated > 0 ? (item.spent / item.allocated) * 100 : 0;
                const badge = statusBadge(item.status);
                return (
                  <tr key={item.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{item.category}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{item.department}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{fmt(item.allocated)}</td>
                    <td className="px-4 py-3 font-medium text-emerald-600 dark:text-emerald-400">{fmt(item.spent)}</td>
                    <td className="px-4 py-3 text-amber-600 dark:text-amber-400">{fmt(item.committed)}</td>
                    <td className="px-4 py-3 font-medium text-blue-600 dark:text-blue-400">{fmt(item.remaining)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden">
                          <div className={`h-full rounded-full ${usage > 90 ? "bg-rose-500" : usage > 75 ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: Math.min(usage, 100) + "%" }} />
                        </div>
                        <span className="text-[11px] text-slate-500">{pct(usage)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>{badge.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Total Allocated:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(filtered.reduce((s, f) => s + f.allocated, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Total Spent:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(filtered.reduce((s, f) => s + f.spent, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Remaining:</span><span className="ml-2 font-bold text-blue-600 dark:text-blue-400">{fmt(filtered.reduce((s, f) => s + f.remaining, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Categories:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
          </div>
        </div>
      </section>

      {/* ─── Create Budget Modal ──────────────────────────────────────── */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Budget Line Item</h3>
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-blue-50/50 dark:bg-blue-900/10 rounded-xl p-4 border border-blue-100 dark:border-blue-800/30 flex items-start gap-3">
                <Target size={16} className="text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 dark:text-slate-300">Add a new budget line item for the current financial year.</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Category Name</label>
                <input value={newBudget.category} onChange={e => setNewBudget({ ...newBudget, category: e.target.value })} placeholder="e.g. Water Supply" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Department</label>
                <select value={newBudget.department} onChange={e => setNewBudget({ ...newBudget, department: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  {DEPARTMENTS.filter(d => d !== "All Departments").map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Allocated Amount (Rs)</label>
                <input type="number" value={newBudget.allocated} onChange={e => setNewBudget({ ...newBudget, allocated: e.target.value })} placeholder="e.g. 500000" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreateBudget} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Create Budget
                </button>
                <button onClick={() => setShowCreateModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Budget Planning | Part of HostelCore Finance Module · Generated for FY {now.getFullYear()}-{now.getFullYear() + 1}
      </div>
    </main>
  );
}

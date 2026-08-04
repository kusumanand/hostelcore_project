"use client";

import { useMemo, useState } from "react";
import {
  IndianRupee, TrendingUp, TrendingDown, Receipt, Search, Calendar,
  Plus, Eye, XCircle, Filter, Download, MoreHorizontal, Edit2,
  Trash2, Building2, Zap, Utensils, Users, Wrench, Shield,
  ShoppingCart, FileText, type LucideIcon,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

// ── Types ───────────────────────────────────────────────────────────────────
type ExpenseStatus = "Approved" | "Pending" | "Rejected";

interface ExpenseEntry {
  id: string;
  date: string;
  category: string;
  description: string;
  vendor: string;
  amount: number;
  billNo: string;
  paidBy: string;
  paymentMode: "Cash" | "UPI" | "Bank Transfer" | "Cheque" | "Card";
  status: ExpenseStatus;
  approvedBy?: string;
  remarks?: string;
}

interface ExpenseCategory {
  id: string;
  name: string;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  budget: number;
}

// ── Data ────────────────────────────────────────────────────────────────────
const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  { id: "EC-01", name: "Electricity", icon: Zap, iconColor: "#D97706", iconBg: "#FEF3C7", budget: 450000 },
  { id: "EC-02", name: "Water Supply", icon: Building2, iconColor: "#2563EB", iconBg: "#DBEAFE", budget: 120000 },
  { id: "EC-03", name: "Food & Supplies", icon: Utensils, iconColor: "#059669", iconBg: "#D1FAE5", budget: 960000 },
  { id: "EC-04", name: "Maintenance", icon: Wrench, iconColor: "#DC2626", iconBg: "#FEE2E2", budget: 360000 },
  { id: "EC-05", name: "Security", icon: Shield, iconColor: "#1E40AF", iconBg: "#DBEAFE", budget: 240000 },
  { id: "EC-06", name: "Stationery & Office", icon: ShoppingCart, iconColor: "#B45309", iconBg: "#FEF3C7", budget: 60000 },
  { id: "EC-07", name: "Miscellaneous", icon: FileText, iconColor: "#6B7280", iconBg: "#F3F4F6", budget: 120000 },
];

const VENDORS = [
  "BSES Electricity", "DJB Water", "Fresh Foods Pvt Ltd", "Safal Store",
  "Kumar Maintenance Services", "SecureGuard Agency", "Office Depot",
  "Amazon Business", "Local Vendor",
];

const STAFF = [
  "Ravi Kumar", "Sunita Sharma", "Amit Singh", "Priya Gupta",
  "Vijay Malhotra", "Anita Desai", "Rajesh Patel", "Neha Jain",
];

function generateExpenses(): ExpenseEntry[] {
  const entries: ExpenseEntry[] = [];
  const categories = EXPENSE_CATEGORIES.map(c => c.name);
  const statuses: ExpenseStatus[] = ["Approved", "Approved", "Approved", "Pending", "Approved", "Approved", "Rejected", "Pending", "Approved"];

  for (let i = 0; i < 24; i++) {
    const cat = categories[i % categories.length];
    const amounts: Record<string, number> = {
      "Electricity": 32000 + Math.round(Math.random() * 15000),
      "Water Supply": 8000 + Math.round(Math.random() * 5000),
      "Food & Supplies": 65000 + Math.round(Math.random() * 30000),
      "Maintenance": 15000 + Math.round(Math.random() * 25000),
      "Security": 18000 + Math.round(Math.random() * 8000),
      "Stationery & Office": 3000 + Math.round(Math.random() * 4000),
      "Miscellaneous": 5000 + Math.round(Math.random() * 8000),
    };
    const desc: Record<string, string[]> = {
      "Electricity": ["Monthly electricity bill", "Common area power supply", "Emergency backup diesel", "AC power consumption"],
      "Water Supply": ["Monthly water bill", "Water tanker supply", "RO maintenance", "Plumbing repairs"],
      "Food & Supplies": ["Weekly grocery purchase", "Vegetables & fruits supply", "Dairy products", "Cooking oil & spices"],
      "Maintenance": ["Room repair work", "Paint & whitewash", "Plumbing work", "Furniture repair"],
      "Security": ["Security guard monthly fee", "CCTV maintenance", "New camera installation", "Security equipment"],
      "Stationery & Office": ["Printer toner refill", "Office stationery", "Printing & binding", "Office supplies"],
      "Miscellaneous": ["Festival celebration", "Guest hospitality", "Transportation", "Other expenses"],
    };

    const day = 1 + Math.floor(Math.random() * 28);
    const month = 3 + Math.floor(i / 5);
    const monthStr = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1];
    const year = 2026;

    const stat = statuses[i % statuses.length];
    entries.push({
      id: "EXP-" + String(i + 1).padStart(3, "0"),
      date: `${day} ${monthStr} ${year}`,
      category: cat,
      description: desc[cat][i % desc[cat].length],
      vendor: VENDORS[i % VENDORS.length],
      amount: amounts[cat],
      billNo: "BILL-" + String(2000 + i),
      paidBy: STAFF[i % STAFF.length],
      paymentMode: (["Cash", "UPI", "Bank Transfer", "Cheque", "Card"] as const)[i % 5],
      status: stat,
      approvedBy: stat === "Approved" || stat === "Rejected" ? (["Ravi Kumar", "Sunita Sharma", "Amit Singh"][i % 3]) : undefined,
      remarks: stat === "Rejected" ? "Insufficient documentation" : stat === "Pending" ? "Awaiting approval" : undefined,
    });
  }
  return entries;
}

function fmt(v: number): string { return "\u20B9" + v.toLocaleString("en-IN"); }

const statusStyle: Record<ExpenseStatus, string> = {
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const statusIcon: Record<ExpenseStatus, React.ReactNode> = {
  Approved: <TrendingUp size={14} />,
  Pending: <MoreHorizontal size={14} />,
  Rejected: <XCircle size={14} />,
};

const paymentModeColors: Record<string, string> = {
  Cash: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300",
  UPI: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Bank Transfer": "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  Cheque: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Card: "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
};

// ── Page Component ──────────────────────────────────────────────────────────
export default function ExpensesPage() {
  const [q, setQ] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<ExpenseStatus | "All">("All");
  const [selectedExpense, setSelectedExpense] = useState<ExpenseEntry | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "category">("list");

  const expenses = useMemo(() => generateExpenses(), []);

  // Stats
  const stats = useMemo(() => {
    const total = expenses.reduce((s, e) => s + e.amount, 0);
    const approved = expenses.filter(e => e.status === "Approved").reduce((s, e) => s + e.amount, 0);
    const pending = expenses.filter(e => e.status === "Pending").reduce((s, e) => s + e.amount, 0);
    const pendingCount = expenses.filter(e => e.status === "Pending").length;
    const rejectedCount = expenses.filter(e => e.status === "Rejected").length;
    const monthlyAvg = Math.round(total / 6); // 6 months of data
    const totalBudget = EXPENSE_CATEGORIES.reduce((s, c) => s + c.budget, 0);
    const utilization = Math.round((total / totalBudget) * 100);
    return { total, approved, pending, pendingCount, rejectedCount, monthlyAvg, totalBudget, utilization };
  }, [expenses]);

  // Filtered expenses
  const filtered = useMemo(() => {
    return expenses.filter(e => {
      const matchSearch = (e.description + " " + e.category + " " + e.vendor + " " + e.billNo + " " + e.id).toLowerCase().includes(q.toLowerCase());
      const matchCat = catFilter === "All" || e.category === catFilter;
      const matchStatus = statusFilter === "All" || e.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });
  }, [expenses, q, catFilter, statusFilter]);

  // Category-wise totals
  const categoryTotals = useMemo(() => {
    return EXPENSE_CATEGORIES.map(cat => {
      const catExpenses = expenses.filter(e => e.category === cat.name);
      const total = catExpenses.reduce((s, e) => s + e.amount, 0);
      const count = catExpenses.length;
      return { ...cat, total, count, utilization: Math.round((total / cat.budget) * 100) };
    });
  }, [expenses]);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore - Finance - Expense Management" />

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Expenses" value={fmt(stats.total)} delta="FY 2025-26" deltaTone="up" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Approved" value={fmt(stats.approved)} delta={stats.approved > 0 ? `${Math.round((stats.approved / stats.total) * 100)}% of total` : "No data"} deltaTone="up" />
        <StatCard icon={<MoreHorizontal size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending Approval" value={fmt(stats.pending)} delta={`${stats.pendingCount} pending entries`} deltaTone="neutral" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Budget Utilization" value={stats.utilization + "%"} delta={`Budget: ${fmt(stats.totalBudget)}`} deltaTone={stats.utilization > 80 ? "down" : "neutral"} />
      </div>

      {/* Tabs / View Mode */}
      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button
            onClick={() => setViewMode("list")}
            className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (viewMode === "list" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}
          >
            <Receipt size={16} /> Expense List
          </button>
          <button
            onClick={() => setViewMode("category")}
            className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (viewMode === "category" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}
          >
            <Building2 size={16} /> Category Breakdown
          </button>
        </div>
      </div>

      {/* ── Expense List View ── */}
      {viewMode === "list" && (
        <>
          {/* Action Bar */}
          <section className="card p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gold" />
                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Period: Jan - Jun 2026</span>
              </div>
              <button
                onClick={() => setShowAdd(true)}
                className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
              >
                <Plus size={16} /> Add Expense
              </button>
              <button className="flex items-center gap-2 border border-slate-200 dark:border-navy-600 text-slate-700 dark:text-slate-200 text-[12px] font-semibold px-4 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-800 transition">
                <Download size={16} /> Export
              </button>
            </div>
          </section>

          {/* Filters & Table */}
          <section className="card overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Expense Records</h2>
                <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filtered.length} of {expenses.length} entries</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <label className="relative">
                  <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search expenses..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </label>
                <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="All">All Categories</option>
                  {EXPENSE_CATEGORIES.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as ExpenseStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="All">All Status</option>
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1200px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Description</th>
                    <th className="px-4 py-3 font-semibold">Vendor</th>
                    <th className="px-4 py-3 font-semibold">Amount</th>
                    <th className="px-4 py-3 font-semibold">Payment</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {filtered.map(e => (
                    <tr key={e.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3 whitespace-nowrap">{e.date}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-gold/10 text-gold-dark dark:bg-gold/5 dark:text-gold">
                          {e.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 max-w-[200px] truncate" title={e.description}>
                        <span className="font-medium text-slate-700 dark:text-slate-100">{e.description}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{e.vendor}</td>
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(e.amount)}</td>
                      <td className="px-4 py-3">
                        <span className={"rounded-full px-2.5 py-1 text-[11px] font-semibold " + (paymentModeColors[e.paymentMode] || "")}>
                          {e.paymentMode}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[e.status]}>
                          {statusIcon[e.status]}{e.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button onClick={() => { setSelectedExpense(e); setShowDetail(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View">
                            <Eye size={14} className="text-slate-500" />
                          </button>
                          {e.status === "Pending" && (
                            <button onClick={() => { setSelectedExpense(e); setShowAdd(true); }} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/30 transition" title="Edit">
                              <Edit2 size={14} className="text-blue-600" />
                            </button>
                          )}
                          {e.status === "Pending" && (
                            <button onClick={() => { if (confirm("Are you sure you want to delete this expense?")) { /* delete logic */ } }} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/30 transition" title="Delete">
                              <Trash2 size={14} className="text-rose-600" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!filtered.length && (
                    <tr>
                      <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No expense records match the selected filters.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* ── Category Breakdown View ── */}
      {viewMode === "category" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Category-wise Expense Breakdown</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Budget vs Actuals for FY 2025-26</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Budget</th>
                  <th className="px-4 py-3 font-semibold">Spent</th>
                  <th className="px-4 py-3 font-semibold">Remaining</th>
                  <th className="px-4 py-3 font-semibold">Utilization</th>
                  <th className="px-4 py-3 font-semibold">Entries</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {categoryTotals.map(cat => {
                  const remaining = cat.budget - cat.total;
                  const isOver = remaining < 0;
                  const utilColor = cat.utilization > 90 ? "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300" :
                                    cat.utilization > 70 ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" :
                                    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300";
                  const CatIcon = cat.icon;
                  return (
                    <tr key={cat.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: cat.iconBg, color: cat.iconColor }}>
                            <CatIcon size={14} />
                          </span>
                          <span className="font-semibold text-slate-700 dark:text-slate-100">{cat.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{fmt(cat.budget)}</td>
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(cat.total)}</td>
                      <td className="px-4 py-3">
                        <span className={"font-semibold " + (isOver ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400")}>
                          {isOver ? "Over by " + fmt(Math.abs(remaining)) : fmt(remaining)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden">
                            <div className={"h-full rounded-full transition-all " + (cat.utilization > 90 ? "bg-rose-500" : cat.utilization > 70 ? "bg-amber-500" : "bg-emerald-500")}
                              style={{ width: Math.min(cat.utilization, 100) + "%" }}
                            />
                          </div>
                          <span className={"rounded-full px-2 py-0.5 text-[10px] font-semibold " + utilColor}>
                            {cat.utilization}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{cat.count} entries</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Summary footer */}
          <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
              <div>
                <span className="text-slate-500 dark:text-slate-400">Total Budget:</span>
                <span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(stats.totalBudget)}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Total Spent:</span>
                <span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(stats.total)}</span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Remaining:</span>
                <span className={"ml-2 font-bold " + (stats.totalBudget - stats.total > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
                  {fmt(stats.totalBudget - stats.total)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Utilization:</span>
                <span className="ml-2 font-bold text-slate-800 dark:text-white">{stats.utilization}%</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Expense Detail Modal ── */}
      {showDetail && selectedExpense && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Expense Details</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient text-sm font-bold text-navy-950">
                  <Receipt size={18} />
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedExpense.description}</h4>
                  <p className="text-[12px] text-slate-500">{selectedExpense.id} - {selectedExpense.category}</p>
                </div>
                <span className={"ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[selectedExpense.status]}>
                  {statusIcon[selectedExpense.status]}{selectedExpense.status}
                </span>
              </div>
              <div className="bg-gold/5 dark:bg-gold/5 rounded-xl p-4 border border-gold/10 text-center">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide">Amount</p>
                <p className="text-2xl font-bold text-gold-dark dark:text-gold mt-1">{fmt(selectedExpense.amount)}</p>
                <p className="text-[12px] text-slate-500 mt-1">{selectedExpense.date} - {selectedExpense.paymentMode}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Expense ID" value={selectedExpense.id} />
                <ProfileField label="Category" value={selectedExpense.category} />
                <ProfileField label="Description" value={selectedExpense.description} />
                <ProfileField label="Vendor" value={selectedExpense.vendor} />
                <ProfileField label="Bill No." value={selectedExpense.billNo} />
                <ProfileField label="Amount" value={fmt(selectedExpense.amount)} />
                <ProfileField label="Payment Mode" value={selectedExpense.paymentMode} />
                <ProfileField label="Paid By" value={selectedExpense.paidBy} />
                <ProfileField label="Date" value={selectedExpense.date} />
                <ProfileField label="Status" value={selectedExpense.status} />
                {selectedExpense.approvedBy && <ProfileField label="Approved By" value={selectedExpense.approvedBy} />}
                {selectedExpense.remarks && <ProfileField label="Remarks" value={selectedExpense.remarks} />}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Expense Modal ── */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Record New Expense</h3>
              <button onClick={() => setShowAdd(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Category</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  {EXPENSE_CATEGORIES.map(c => (
                    <option key={c.id} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Description</label>
                <input type="text" placeholder="Enter expense description..." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Vendor</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  {VENDORS.map(v => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Amount (Rs)</label>
                <input type="number" placeholder="Enter amount..." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Bill No.</label>
                <input type="text" placeholder="Enter bill number..." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Payment Mode</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option>Cash</option>
                  <option>UPI</option>
                  <option>Bank Transfer</option>
                  <option>Cheque</option>
                  <option>Card</option>
                </select>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Date</label>
                <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowAdd(false)} className="flex-1 rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
                <button onClick={() => setShowAdd(false)} className="flex-1 rounded-lg gold-gradient py-2 text-[12px] font-semibold text-navy-950 hover:brightness-105 transition">Save Expense</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  IndianRupee, TrendingUp, TrendingDown, BarChart3,
  CalendarDays, Search, Printer, Download, RefreshCw,
  Building2, CheckCircle2, AlertTriangle, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface MonthlyPL {
  month: string;
  monthShort: string;
  income: number;
  expenses: number;
  profit: number;
  margin: number;
}

const MONTHS_SHORT = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
const DEPARTMENTS = ["All Branches", "Main Campus", "East Wing", "West Wing", "South Annex"];

function generateMonthlyPL(): MonthlyPL[] {
  const baseIncomes = [520000, 535000, 548000, 560000, 572000, 585000, 598000, 610000, 625000, 618000, 605000, 590000];
  const baseExpenses = [410000, 398000, 385000, 372000, 365000, 358000, 352000, 348000, 356000, 370000, 388000, 402000];
  return MONTHS_SHORT.map((m, idx) => {
    const income = Math.round(baseIncomes[idx] * (1 + (Math.random() - 0.5) * 0.06));
    const expenses = Math.round(baseExpenses[idx] * (1 + (Math.random() - 0.5) * 0.06));
    const profit = income - expenses;
    const margin = income > 0 ? Math.round((profit / income) * 100) : 0;
    return { month: m, monthShort: m, income, expenses, profit, margin };
  });
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");

export default function ProfitLossPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [branch, setBranch] = useState("All Branches");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = useMemo(() => generateMonthlyPL(), []);
  const totalIncome = data.reduce((s, d) => s + d.income, 0);
  const totalExpenses = data.reduce((s, d) => s + d.expenses, 0);
  const netProfit = totalIncome - totalExpenses;
  const profitMargin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;
  const avgMonthlyIncome = Math.round(totalIncome / 12);
  const avgMonthlyExpense = Math.round(totalExpenses / 12);
  const avgMonthlyProfit = Math.round(netProfit / 12);
  const bestMonth = [...data].sort((a, b) => b.profit - a.profit)[0];
  const worstMonth = [...data].sort((a, b) => a.profit - b.profit)[0];

  const filtered = data.filter(d => {
    const matchSearch = !searchQuery || d.month.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSearch;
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
      <WelcomeHeader subtitle="HostelCore · Finance · Profit & Loss" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">FY {now.getFullYear()}-{now.getFullYear() + 1}</span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <Building2 size={15} className="text-slate-400" />
          <select
            value={branch}
            onChange={e => setBranch(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {DEPARTMENTS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search months..."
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
<StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Total Income" value={fmt(totalIncome)} delta={"FY " + now.getFullYear() + "-" + (now.getFullYear() + 1)} deltaTone="up" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Expenses" value={fmt(totalExpenses)} delta={((totalExpenses / totalIncome) * 100).toFixed(1) + "% of income"} deltaTone="down" />
        <StatCard icon={<IndianRupee size={18} />} iconColor={netProfit >= 0 ? "#059669" : "#DC2626"} iconBg={netProfit >= 0 ? "#D1FAE5" : "#FEE2E2"} label="Net Profit / Loss" value={fmt(Math.abs(netProfit))} delta={netProfit >= 0 ? "Profit" : "Loss"} deltaTone={netProfit >= 0 ? "up" : "down"} />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Profit Margin" value={profitMargin + "%"} delta={profitMargin >= 20 ? "Healthy" : profitMargin >= 10 ? "Moderate" : "Low"} deltaTone={profitMargin >= 15 ? "up" : profitMargin >= 5 ? "neutral" : "down"} />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Avg Monthly Income" value={fmt(avgMonthlyIncome)} delta="Per month" deltaTone="neutral" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Avg Monthly Expense" value={fmt(avgMonthlyExpense)} delta="Per month" deltaTone="neutral" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Avg Monthly Profit" value={fmt(avgMonthlyProfit)} delta="Per month" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Months Profitable" value="12 / 12" delta="FY to date" deltaTone="up" />
      </div>

      {/* ─── Best / Worst Month ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center"><ArrowUpRight size={24} className="text-emerald-600 dark:text-emerald-400" /></div>
          <div><p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Best Month</p><p className="text-[15px] font-bold text-slate-800 dark:text-white">{bestMonth?.month}</p><p className="text-[12px] text-emerald-600 dark:text-emerald-400">Profit: {fmt(bestMonth?.profit || 0)} · Margin: {bestMonth?.margin}%</p></div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center"><ArrowDownRight size={24} className="text-rose-600 dark:text-rose-400" /></div>
          <div><p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Most Challenging</p><p className="text-[15px] font-bold text-slate-800 dark:text-white">{worstMonth?.month}</p><p className="text-[12px] text-rose-600 dark:text-rose-400">Profit: {fmt(worstMonth?.profit || 0)} · Margin: {worstMonth?.margin}%</p></div>
        </div>
      </div>

      {/* ─── Monthly P&L Table ────────────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Monthly Profit & Loss Statement</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Income vs Expenses for FY {now.getFullYear()}-{now.getFullYear() + 1}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Month</th>
                <th className="px-4 py-3 font-semibold">Income</th>
                <th className="px-4 py-3 font-semibold">Expenses</th>
                <th className="px-4 py-3 font-semibold">Profit / Loss</th>
                <th className="px-4 py-3 font-semibold">Margin</th>
                <th className="px-4 py-3 font-semibold">Visual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((m, idx) => {
                const maxVal = Math.max(m.income, m.expenses, 1);
                const isProfit = m.profit >= 0;
                return (
                  <tr key={idx} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{m.monthShort}</td>
                    <td className="px-4 py-3 font-medium text-emerald-600 dark:text-emerald-400">{fmt(m.income)}</td>
                    <td className="px-4 py-3 font-medium text-rose-600 dark:text-rose-400">{fmt(m.expenses)}</td>
                    <td className="px-4 py-3"><span className={"inline-flex items-center gap-1 font-bold " + (isProfit ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{isProfit ? "+" : "-"}{fmt(Math.abs(m.profit))}</span></td>
                    <td className="px-4 py-3">{m.margin}%</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <div className="w-24 h-2.5 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden flex">
                          <div className="h-full rounded-l-full bg-emerald-500" style={{ width: Math.min((m.income / maxVal) * 100, 100) + "%" }} />
                          <div className="h-full rounded-r-full bg-rose-400" style={{ width: Math.min((m.expenses / maxVal) * 100, 100) + "%" }} />
                        </div>
                        <span className="text-[10px] text-slate-400 ml-1">{isProfit ? "+" : ""}{m.margin}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Total Income:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(totalIncome)}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Total Expenses:</span><span className="ml-2 font-bold text-rose-600 dark:text-rose-400">{fmt(totalExpenses)}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Net:</span><span className={"ml-2 font-bold " + (netProfit >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{netProfit >= 0 ? "+" : "-"}{fmt(Math.abs(netProfit))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Margin:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{profitMargin}%</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Expense Ratio:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{((totalExpenses / totalIncome) * 100).toFixed(1)}%</span></div>
          </div>
        </div>
      </section>

      {/* ─── Last Month Insight ───────────────────────────────────────── */}
      <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border ${netProfit >= 0 ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20" : "bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20"}`}>
        {netProfit >= 0 ? <CheckCircle2 size={20} className="text-emerald-500 shrink-0" /> : <AlertTriangle size={20} className="text-rose-500 shrink-0" />}
        <div className="min-w-0 flex-1">
          <p className={"text-[14px] font-semibold " + (netProfit >= 0 ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300")}>
            {netProfit >= 0 ? "Hostel is operating profitably for the financial year." : "Hostel is operating at a loss for the financial year."}
          </p>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">Net profit of {fmt(netProfit)} with a {profitMargin}% margin across all branches.</p>
        </div>
      </div>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Profit & Loss | Part of HostelCore Finance Module · Generated for FY {now.getFullYear()}-{now.getFullYear() + 1}
      </div>
    </main>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  IndianRupee, TrendingUp, TrendingDown, BarChart3,
  XCircle, Eye, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface IncomeEntry { id: string; month: string; monthShort: string; category: string; amount: number; count: number; }
interface ExpenseEntry { id: string; month: string; monthShort: string; category: string; amount: number; count: number; }
interface MonthlyPL { month: string; monthShort: string; income: number; expenses: number; profit: number; margin: number; }

const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const INCOME_CATEGORIES = ["Room Rent","Mess Fees","Laundry Fees","Late Fine","Security Deposit","Parking Fees","Guest Room","Other Income"];
const EXPENSE_CATEGORIES = ["Electricity","Water Supply","Food & Supplies","Maintenance","Security","Stationery & Office","Salary","Miscellaneous"];

function generateIncomeData(): IncomeEntry[] {
  const entries: IncomeEntry[] = [];
  const baseAmounts: Record<string, number> = { "Room Rent": 420000, "Mess Fees": 240000, "Laundry Fees": 48000, "Late Fine": 15000, "Security Deposit": 60000, "Parking Fees": 24000, "Guest Room": 35000, "Other Income": 20000 };
  MONTHS_SHORT.forEach((month, idx) => {
    INCOME_CATEGORIES.forEach((cat, catIdx) => {
      const amount = Math.round(baseAmounts[cat] * (1 + (Math.random() - 0.5) * 0.2));
      entries.push({ id: "INC-" + (idx + 1) + "-" + String(catIdx + 1).padStart(2, "0"), month: MONTHS[idx], monthShort: month, category: cat, amount, count: cat === "Room Rent" ? 80 + Math.floor(Math.random() * 20) : 10 + Math.floor(Math.random() * 40) });
    });
  });
  return entries;
}
function generateExpenseData(): ExpenseEntry[] {
  const entries: ExpenseEntry[] = [];
  const baseAmounts: Record<string, number> = { "Electricity": 38000, "Water Supply": 10000, "Food & Supplies": 72000, "Maintenance": 22000, "Security": 20000, "Stationery & Office": 5000, "Salary": 180000, "Miscellaneous": 8000 };
  MONTHS_SHORT.forEach((month, idx) => {
    EXPENSE_CATEGORIES.forEach((cat, catIdx) => {
      const amount = Math.round(baseAmounts[cat] * (1 + (Math.random() - 0.5) * 0.15));
      entries.push({ id: "EXP-" + (idx + 1) + "-" + String(catIdx + 1).padStart(2, "0"), month: MONTHS[idx], monthShort: month, category: cat, amount, count: cat === "Salary" ? 6 : 1 + Math.floor(Math.random() * 5) });
    });
  });
  return entries;
}
function generateMonthlyPL(income: IncomeEntry[], expenses: ExpenseEntry[]): MonthlyPL[] {
  return MONTHS_SHORT.map((month, idx) => {
    const monthIncome = income.filter(i => i.monthShort === month).reduce((s, i) => s + i.amount, 0);
    const monthExpenses = expenses.filter(e => e.monthShort === month).reduce((s, e) => s + e.amount, 0);
    const profit = monthIncome - monthExpenses;
    const margin = monthIncome > 0 ? Math.round((profit / monthIncome) * 100) : 0;
    return { month: MONTHS[idx], monthShort: month, income: monthIncome, expenses: monthExpenses, profit, margin };
  });
}
function fmt(v: number): string { return "\u20B9" + v.toLocaleString("en-IN"); }

export default function ProfitLossPage() {
  const now = new Date();
  const [selectedYear] = useState(now.getFullYear());
  const [viewMode, setViewMode] = useState<"overview" | "income" | "expenses">("overview");
  const [detailType, setDetailType] = useState<"income" | "expense" | null>(null);
  const [detailData, setDetailData] = useState<(IncomeEntry | ExpenseEntry)[] | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const incomeData = useMemo(() => generateIncomeData(), []);
  const expenseData = useMemo(() => generateExpenseData(), []);
  const monthlyPL = useMemo(() => generateMonthlyPL(incomeData, expenseData), [incomeData, expenseData]);

  const totalIncome = incomeData.reduce((s, i) => s + i.amount, 0);
  const totalExpenses = expenseData.reduce((s, e) => s + e.amount, 0);
  const netProfit = totalIncome - totalExpenses;
  const profitMargin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;
  const monthlyAvgIncome = Math.round(totalIncome / 12);
  const monthlyAvgExpense = Math.round(totalExpenses / 12);
  const monthlyAvgProfit = Math.round(netProfit / 12);
  const bestMonth = [...monthlyPL].sort((a, b) => b.profit - a.profit)[0];
  const worstMonth = [...monthlyPL].sort((a, b) => a.profit - b.profit)[0];

  const incomeCategories = INCOME_CATEGORIES.map(name => {
    const items = incomeData.filter(i => i.category === name);
    return { name, total: items.reduce((s, i) => s + i.amount, 0), count: items.reduce((s, i) => s + i.count, 0) };
  });
  const expenseCategories = EXPENSE_CATEGORIES.map(name => {
    const items = expenseData.filter(e => e.category === name);
    return { name, total: items.reduce((s, e) => s + e.amount, 0), count: items.reduce((s, e) => s + e.count, 0) };
  });

  const openDetail = (type: "income" | "expense", category: string) => {
    setDetailType(type);
    setDetailData(type === "income" ? incomeData.filter(i => category === "All" || i.category === category) : expenseData.filter(e => category === "All" || e.category === category));
    setShowDetail(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore - Finance - Profit & Loss" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Total Income" value={fmt(totalIncome)} delta={"FY " + selectedYear + "-" + (selectedYear + 1)} deltaTone="up" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Expenses" value={fmt(totalExpenses)} delta={((totalExpenses / totalIncome) * 100).toFixed(1) + "% of income"} deltaTone="down" />
        <StatCard icon={<IndianRupee size={18} />} iconColor={netProfit >= 0 ? "#059669" : "#DC2626"} iconBg={netProfit >= 0 ? "#D1FAE5" : "#FEE2E2"} label="Net Profit / Loss" value={fmt(Math.abs(netProfit))} delta={netProfit >= 0 ? "Profit" : "Loss"} deltaTone={netProfit >= 0 ? "up" : "down"} />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Profit Margin" value={profitMargin + "%"} delta={profitMargin >= 20 ? "Healthy" : profitMargin >= 10 ? "Moderate" : "Low"} deltaTone={profitMargin >= 15 ? "up" : profitMargin >= 5 ? "neutral" : "down"} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="card p-4 text-center"><p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{fmt(monthlyAvgIncome)}</p><p className="text-[12px] text-slate-500 mt-1">Avg Monthly Income</p></div>
        <div className="card p-4 text-center"><p className="text-2xl font-bold text-rose-600 dark:text-rose-400">{fmt(monthlyAvgExpense)}</p><p className="text-[12px] text-slate-500 mt-1">Avg Monthly Expense</p></div>
        <div className="card p-4 text-center"><p className="text-2xl font-bold text-gold-dark dark:text-gold">{fmt(monthlyAvgProfit)}</p><p className="text-[12px] text-slate-500 mt-1">Avg Monthly Profit</p></div>
        <div className="card p-4 text-center"><p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{INCOME_CATEGORIES.length + EXPENSE_CATEGORIES.length}</p><p className="text-[12px] text-slate-500 mt-1">Total Categories</p></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center"><ArrowUpRight size={24} className="text-emerald-600 dark:text-emerald-400" /></div>
          <div><p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Best Month</p><p className="text-[15px] font-bold text-slate-800 dark:text-white">{bestMonth?.month} ({bestMonth?.monthShort})</p><p className="text-[12px] text-emerald-600 dark:text-emerald-400">Profit: {fmt(bestMonth?.profit || 0)} - Margin: {bestMonth?.margin}%</p></div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-500/10 flex items-center justify-center"><ArrowDownRight size={24} className="text-rose-600 dark:text-rose-400" /></div>
          <div><p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Worst Month</p><p className="text-[15px] font-bold text-slate-800 dark:text-white">{worstMonth?.month} ({worstMonth?.monthShort})</p><p className="text-[12px] text-rose-600 dark:text-rose-400">Profit: {fmt(worstMonth?.profit || 0)} - Margin: {worstMonth?.margin}%</p></div>
        </div>
      </div>
      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1">
          {(["overview", "income", "expenses"] as const).map(mode => (
            <button key={mode} onClick={() => setViewMode(mode)} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (viewMode === mode ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
              {mode === "overview" ? <BarChart3 size={16} /> : mode === "income" ? <TrendingUp size={16} /> : <TrendingDown size={16} />}{mode === "overview" ? "P&L Overview" : mode === "income" ? "Income Breakdown" : "Expense Breakdown"}
            </button>
          ))}
        </div>
      </div>

      {viewMode === "overview" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Monthly Profit & Loss Statement</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Income vs Expenses for FY {selectedYear}-{selectedYear + 1}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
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
                {monthlyPL.map((m, idx) => {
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
              <div><span className="text-slate-500 dark:text-slate-400">Net Profit:</span><span className={"ml-2 font-bold " + (netProfit >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{netProfit >= 0 ? "+" : "-"}{fmt(Math.abs(netProfit))}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Margin:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{profitMargin}%</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Expense Ratio:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{((totalExpenses / totalIncome) * 100).toFixed(1)}%</span></div>
            </div>
          </div>
        </section>
      )}

      {viewMode === "income" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Income Category Breakdown</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Revenue sources for FY {selectedYear}-{selectedYear + 1}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Total Revenue</th>
                  <th className="px-4 py-3 font-semibold">% of Income</th>
                  <th className="px-4 py-3 font-semibold">Transactions</th>
                  <th className="px-4 py-3 font-semibold">Monthly Avg</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {incomeCategories.map((cat, idx) => {
                  const pct = (cat.total / totalIncome) * 100;
                  return (
                    <tr key={idx} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3"><span className="font-semibold text-slate-700 dark:text-slate-100">{cat.name}</span></td>
                      <td className="px-4 py-3 font-semibold text-emerald-600 dark:text-emerald-400">{fmt(cat.total)}</td>
                      <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-20 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden"><div className="h-full rounded-full bg-emerald-500" style={{ width: Math.min(pct, 100) + "%" }} /></div><span className="text-[11px] text-slate-500">{pct.toFixed(1)}%</span></div></td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{cat.count}</td>
                      <td className="px-4 py-3">{fmt(Math.round(cat.total / 12))}</td>
                      <td className="px-4 py-3"><button onClick={() => openDetail("income", cat.name)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
            <div className="grid grid-cols-3 gap-4 text-[13px]">
              <div><span className="text-slate-500 dark:text-slate-400">Total Income:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(totalIncome)}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Categories:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{INCOME_CATEGORIES.length}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Avg Monthly:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(monthlyAvgIncome)}</span></div>
            </div>
          </div>
        </section>
      )}

      {viewMode === "expenses" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Expense Category Breakdown</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Cost centers for FY {selectedYear}-{selectedYear + 1}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Total Spent</th>
                  <th className="px-4 py-3 font-semibold">% of Expenses</th>
                  <th className="px-4 py-3 font-semibold">Entries</th>
                  <th className="px-4 py-3 font-semibold">Monthly Avg</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {expenseCategories.map((cat, idx) => {
                  const pct = (cat.total / totalExpenses) * 100;
                  return (
                    <tr key={idx} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3"><span className="font-semibold text-slate-700 dark:text-slate-100">{cat.name}</span></td>
                      <td className="px-4 py-3 font-semibold text-rose-600 dark:text-rose-400">{fmt(cat.total)}</td>
                      <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-20 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden"><div className="h-full rounded-full bg-rose-500" style={{ width: Math.min(pct, 100) + "%" }} /></div><span className="text-[11px] text-slate-500">{pct.toFixed(1)}%</span></div></td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{cat.count} entries</td>
                      <td className="px-4 py-3">{fmt(Math.round(cat.total / 12))}</td>
                      <td className="px-4 py-3"><button onClick={() => openDetail("expense", cat.name)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
            <div className="grid grid-cols-3 gap-4 text-[13px]">
              <div><span className="text-slate-500 dark:text-slate-400">Total Expenses:</span><span className="ml-2 font-bold text-rose-600 dark:text-rose-400">{fmt(totalExpenses)}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Categories:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{EXPENSE_CATEGORIES.length}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Avg Monthly:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(monthlyAvgExpense)}</span></div>
            </div>
          </div>
        </section>
      )}

      {showDetail && detailData && detailData.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{detailType === "income" ? "Income" : "Expense"} Details<span className="ml-2 text-[12px] font-normal text-slate-500">{detailData[0].category}</span></h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-4 py-3 font-semibold">Month</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Amount</th>
                    <th className="px-4 py-3 font-semibold">Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {detailData.map((item, idx) => (
                    <tr key={idx} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{item.monthShort}</td>
                      <td className="px-4 py-3">{item.category}</td>
                      <td className={"px-4 py-3 font-semibold " + (detailType === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{fmt(item.amount)}</td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{item.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-slate-500 dark:text-slate-400">Total:</span>
                <span className={"font-bold " + (detailType === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{fmt(detailData.reduce((s, d) => s + d.amount, 0))}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">Profit & Loss | Part of HostelCore Finance Module</div>
    </main>
  );
}
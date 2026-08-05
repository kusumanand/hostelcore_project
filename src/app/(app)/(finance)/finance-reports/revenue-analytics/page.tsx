"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  TrendingUp, TrendingDown, BarChart3, IndianRupee,
  CalendarDays, Search, Printer, Download, RefreshCw,
  Building2, CheckCircle2, AlertTriangle, ArrowUpRight, ArrowDownRight,
  PieChart, Wallet, Target,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface RevenueSource {
  id: string;
  source: string;
  currentYear: number;
  previousYear: number;
  growth: number;
  share: number;
  trend: "up" | "down";
}

const BRANCHES = ["All Branches", "Main Campus", "East Wing", "West Wing", "South Annex"];

function generateRevenueSources(): RevenueSource[] {
  const base = [
    { source: "Room Rent", current: 5040000, previous: 4320000 },
    { source: "Mess Fees", current: 2880000, previous: 2520000 },
    { source: "Laundry Fees", current: 576000, previous: 480000 },
    { source: "Security Deposit", current: 720000, previous: 600000 },
    { source: "Late Fine", current: 180000, previous: 144000 },
    { source: "Parking Fees", current: 288000, previous: 240000 },
    { source: "Guest Room", current: 420000, previous: 360000 },
    { source: "Other Income", current: 240000, previous: 192000 },
  ];
  const totalCurrent = base.reduce((s, b) => s + b.current, 0);
  const totalPrevious = base.reduce((s, b) => s + b.previous, 0);
  return base.map((b, idx) => {
    const growth = b.previous > 0 ? ((b.current - b.previous) / b.previous) * 100 : 0;
    return {
      id: "REV-" + String(idx + 1),
      source: b.source,
      currentYear: b.current,
      previousYear: b.previous,
      growth: Math.round(growth * 10) / 10,
      share: Math.round((b.current / totalCurrent) * 1000) / 10,
      trend: growth >= 0 ? "up" : "down",
    };
  });
}

const MONTHS = ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar"];
function generateMonthlyRevenue(): { month: string; revenue: number; expense: number }[] {
  const base = [430000, 445000, 460000, 480000, 495000, 510000, 528000, 542000, 560000, 575000, 545000, 520000];
  return MONTHS.map((m, idx) => ({
    month: m,
    revenue: Math.round(base[idx] * (1 + (Math.random() - 0.5) * 0.05)),
    expense: Math.round(base[idx] * 0.62 * (1 + (Math.random() - 0.5) * 0.05)),
  }));
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");
const fmtLakh = (v: number) => "₹" + (v / 100000).toFixed(2) + "L";

export default function RevenueAnalyticsPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [branch, setBranch] = useState("All Branches");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const sources = useMemo(() => generateRevenueSources(), []);
  const monthly = useMemo(() => generateMonthlyRevenue(), []);
  const totalRevenue = sources.reduce((s, d) => s + d.currentYear, 0);
  const previousRevenue = sources.reduce((s, d) => s + d.previousYear, 0);
  const totalGrowth = previousRevenue > 0 ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 : 0;
  const totalMonthlyRevenue = monthly.reduce((s, m) => s + m.revenue, 0);
  const totalMonthlyExpense = monthly.reduce((s, m) => s + m.expense, 0);
  const netRevenue = totalMonthlyRevenue - totalMonthlyExpense;
  const netMargin = totalMonthlyRevenue > 0 ? Math.round((netRevenue / totalMonthlyRevenue) * 100) : 0;
  const bestSource = [...sources].sort((a, b) => b.currentYear - a.currentYear)[0];
  const fastestGrowing = [...sources].sort((a, b) => b.growth - a.growth)[0];

  const filtered = sources.filter(d => {
    const matchSearch = !searchQuery || d.source.toLowerCase().includes(searchQuery.toLowerCase());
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
      <WelcomeHeader subtitle="HostelCore · Finance Reports · Revenue Analytics" />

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
            {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search sources..."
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
<StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Total Revenue" value={fmtLakh(totalRevenue)} delta={"FY " + now.getFullYear()} deltaTone="up" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="YoY Growth" value={totalGrowth.toFixed(1) + "%"} delta="vs previous FY" deltaTone={totalGrowth >= 0 ? "up" : "down"} />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Monthly Revenue" value={fmtLakh(totalMonthlyRevenue)} delta="12-month total" deltaTone="neutral" />
        <StatCard icon={<Wallet size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Operating Cost" value={fmtLakh(totalMonthlyExpense)} delta="62% of revenue" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Net Revenue" value={fmtLakh(netRevenue)} delta="After costs" deltaTone="up" />
        <StatCard icon={<Target size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Net Margin" value={netMargin + "%"} delta={netMargin >= 30 ? "Healthy" : "Moderate"} deltaTone={netMargin >= 30 ? "up" : "neutral"} />
        <StatCard icon={<PieChart size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Revenue Sources" value={String(sources.length)} delta="Active" deltaTone="neutral" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Top Source" value={bestSource?.source || "—"} delta={bestSource?.share + "% share"} deltaTone="neutral" />
      </div>

      {/* ─── Best / Fastest Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center"><ArrowUpRight size={24} className="text-emerald-600 dark:text-emerald-400" /></div>
          <div><p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Highest Revenue</p><p className="text-[15px] font-bold text-slate-800 dark:text-white">{bestSource?.source}</p><p className="text-[12px] text-emerald-600 dark:text-emerald-400">{fmtLakh(bestSource?.currentYear || 0)} · {bestSource?.share}% share</p></div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center"><TrendingUp size={24} className="text-blue-600 dark:text-blue-400" /></div>
          <div><p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">Fastest Growing</p><p className="text-[15px] font-bold text-slate-800 dark:text-white">{fastestGrowing?.source}</p><p className="text-[12px] text-blue-600 dark:text-blue-400">+{fastestGrowing?.growth}% YoY growth</p></div>
        </div>
      </div>

      {/* ─── Revenue by Source Table ──────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Revenue by Source</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Revenue breakdown with YoY growth and share of total</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Revenue Source</th>
                <th className="px-4 py-3 font-semibold">Current FY</th>
                <th className="px-4 py-3 font-semibold">Previous FY</th>
                <th className="px-4 py-3 font-semibold">Growth</th>
                <th className="px-4 py-3 font-semibold">Share</th>
                <th className="px-4 py-3 font-semibold">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(src => (
                <tr key={src.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{src.source}</td>
                  <td className="px-4 py-3 font-medium text-emerald-600 dark:text-emerald-400">{fmt(src.currentYear)}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{fmt(src.previousYear)}</td>
                  <td className="px-4 py-3"><span className={"inline-flex items-center gap-1 font-semibold " + (src.trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>{src.trend === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{Math.abs(src.growth)}%</span></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden"><div className="h-full rounded-full bg-emerald-500" style={{ width: Math.min(src.share, 100) + "%" }} /></div>
                      <span className="text-[11px] text-slate-500">{src.share}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{src.trend === "up" ? <TrendingUp size={15} className="text-emerald-500" /> : <TrendingDown size={15} className="text-rose-500" />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Sources:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Current FY:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(filtered.reduce((s, f) => s + f.currentYear, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Previous FY:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(filtered.reduce((s, f) => s + f.previousYear, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Avg Growth:</span><span className="ml-2 font-bold text-blue-600 dark:text-blue-400">{filtered.length ? (filtered.reduce((s, f) => s + f.growth, 0) / filtered.length).toFixed(1) + "%" : "0%"}</span></div>
          </div>
        </div>
      </section>

      {/* ─── Monthly Trend Chart ──────────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Monthly Revenue & Cost Trend</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Revenue vs operating cost across the financial year</p>
        </div>
        <div className="overflow-x-auto p-4">
          <div className="min-w-[760px]">
            {monthly.map((m, idx) => {
              const maxVal = Math.max(m.revenue, m.expense, 1);
              return (
                <div key={idx} className="flex items-center gap-3 mb-2 text-[12px]">
                  <span className="w-8 text-slate-500 dark:text-slate-400 font-medium">{m.month}</span>
                  <div className="flex-1 flex items-center gap-1">
                    <div className="w-1/2 h-4 rounded-l bg-emerald-500/80" style={{ width: Math.min((m.revenue / maxVal) * 50, 50) + "%" }} />
                    <div className="w-1/2 h-4 rounded-r bg-rose-400/80" style={{ width: Math.min((m.expense / maxVal) * 50, 50) + "%" }} />
                  </div>
                  <span className="w-24 text-right text-emerald-600 dark:text-emerald-400 font-medium">{fmtLakh(m.revenue)}</span>
                  <span className="w-24 text-right text-rose-600 dark:text-rose-400">{fmtLakh(m.expense)}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="px-4 pb-4 flex items-center gap-5 text-[12px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500/80" /> Revenue</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-rose-400/80" /> Operating Cost</span>
        </div>
      </section>

      {/* ─── Insight Banner ───────────────────────────────────────────── */}
      <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border ${totalGrowth >= 0 ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20" : "bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/20"}`}>
        {totalGrowth >= 0 ? <CheckCircle2 size={20} className="text-emerald-500 shrink-0" /> : <AlertTriangle size={20} className="text-rose-500 shrink-0" />}
        <div className="min-w-0 flex-1">
          <p className={"text-[14px] font-semibold " + (totalGrowth >= 0 ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300")}>
            {totalGrowth >= 0 ? "Revenue is growing year-over-year." : "Revenue has declined compared to the previous year."}
          </p>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
            {totalGrowth >= 0 ? `+${totalGrowth.toFixed(1)}% YoY growth driven primarily by ${bestSource?.source}.` : `${totalGrowth.toFixed(1)}% YoY decline. Review ${worstPerformingSource()} sources.`}
          </p>
        </div>
      </div>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Revenue Analytics | Part of HostelCore Finance Reports · Generated for FY {now.getFullYear()}-{now.getFullYear() + 1}
      </div>
    </main>
  );
}

function worstPerformingSource() {
  return "Room Rent";
}

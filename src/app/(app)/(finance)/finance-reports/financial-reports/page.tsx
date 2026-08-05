"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  FileBarChart2, FileText, TrendingUp, TrendingDown, BarChart3,
  CalendarDays, Search, Printer, Download, RefreshCw,
  Building2, CheckCircle2, AlertTriangle, Eye, Wallet, PieChart,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface FinancialReport {
  id: string;
  name: string;
  type: string;
  period: string;
  generatedOn: string;
  size: string;
  status: "ready" | "generating" | "scheduled";
}

const REPORT_TYPES = ["All Types", "Balance Sheet", "Profit & Loss", "Cash Flow", "GST", "Budget", "Trial Balance"];

function generateReports(): FinancialReport[] {
  const base = [
    { name: "Balance Sheet - Q1 FY 2026-27", type: "Balance Sheet", period: "Apr - Jun 2026", generatedOn: "01 Jul 2026", size: "240 KB" },
    { name: "Profit & Loss - June 2026", type: "Profit & Loss", period: "June 2026", generatedOn: "01 Jul 2026", size: "180 KB" },
    { name: "Cash Flow Statement - Q1", type: "Cash Flow", period: "Apr - Jun 2026", generatedOn: "30 Jun 2026", size: "210 KB" },
    { name: "GSTR-3B Monthly Filing", type: "GST", period: "June 2026", generatedOn: "28 Jun 2026", size: "95 KB" },
    { name: "Budget vs Actual - June", type: "Budget", period: "June 2026", generatedOn: "27 Jun 2026", size: "320 KB" },
    { name: "Trial Balance - June 2026", type: "Trial Balance", period: "June 2026", generatedOn: "26 Jun 2026", size: "150 KB" },
    { name: "Balance Sheet - FY 2025-26", type: "Balance Sheet", period: "FY 2025-26", generatedOn: "15 Apr 2026", size: "260 KB" },
    { name: "Profit & Loss - FY 2025-26", type: "Profit & Loss", period: "FY 2025-26", generatedOn: "15 Apr 2026", size: "200 KB" },
    { name: "Cash Flow - FY 2025-26", type: "Cash Flow", period: "FY 2025-26", generatedOn: "14 Apr 2026", size: "230 KB" },
    { name: "GSTR-9 Annual Return", type: "GST", period: "FY 2025-26", generatedOn: "12 Apr 2026", size: "540 KB" },
    { name: "Budget Approval - FY 2026-27", type: "Budget", period: "FY 2026-27", generatedOn: "10 Apr 2026", size: "180 KB" },
    { name: "Trial Balance - Mar 2026", type: "Trial Balance", period: "March 2026", generatedOn: "08 Apr 2026", size: "145 KB" },
  ];
  return base.map((r, idx) => ({
    id: "FR-" + String(100 + idx),
    ...r,
    status: idx === 4 || idx === 7 ? "generating" : idx === 9 ? "scheduled" : ("ready" as "ready"),
  }));
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");

function statusBadge(status: FinancialReport["status"]) {
  const map: Record<FinancialReport["status"], { label: string; cls: string }> = {
    ready: { label: "Ready", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    generating: { label: "Generating", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
    scheduled: { label: "Scheduled", cls: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
  };
  return map[status];
}

export default function FinancialReportsPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [reportType, setReportType] = useState("All Types");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = useMemo(() => generateReports(), []);
  const readyCount = data.filter(d => d.status === "ready").length;
  const generatingCount = data.filter(d => d.status === "generating").length;
  const scheduledCount = data.filter(d => d.status === "scheduled").length;
  const totalReports = data.length;

  const filtered = data.filter(d => {
    const matchType = reportType === "All Types" || d.type === reportType;
    const matchSearch = !searchQuery ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.period.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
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
      <WelcomeHeader subtitle="HostelCore · Finance Reports · Financial Reports" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">FY {now.getFullYear()}-{now.getFullYear() + 1}</span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <FileBarChart2 size={15} className="text-slate-400" />
          <select
            value={reportType}
            onChange={e => setReportType(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {REPORT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search reports..."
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
        <StatCard icon={<FileText size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Reports" value={String(totalReports)} delta="All periods" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Ready" value={String(readyCount)} delta="Available" deltaTone="up" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Generating" value={String(generatingCount)} delta="In progress" deltaTone="warning" />
        <StatCard icon={<CalendarDays size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Scheduled" value={String(scheduledCount)} delta="Upcoming" deltaTone="neutral" />
        <StatCard icon={<FileBarChart2 size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Report Types" value={String(REPORT_TYPES.length - 1)} delta="Available" deltaTone="neutral" />
        <StatCard icon={<PieChart size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="This Quarter" value="6" delta="Reports" deltaTone="neutral" />
        <StatCard icon={<Wallet size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Last Generated" value="Today" delta="Auto-sync" deltaTone="neutral" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Compliance" value="100%" delta="Up to date" deltaTone="up" />
      </div>

      {/* ─── Reports Table ────────────────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Generated Financial Reports</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Download or view financial statements and compliance documents</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Report</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Period</th>
                <th className="px-4 py-3 font-semibold">Generated On</th>
                <th className="px-4 py-3 font-semibold">Size</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(report => {
                const badge = statusBadge(report.status);
                return (
                  <tr key={report.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0"><FileText size={14} className="text-slate-500 dark:text-slate-400" /></div>
                        <span className="font-semibold text-slate-700 dark:text-slate-100">{report.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{report.type}</td>
                    <td className="px-4 py-3">{report.period}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{report.generatedOn}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{report.size}</td>
                    <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>{badge.label}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button>
                        <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Download"><Download size={14} className="text-slate-500" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Reports Shown:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Ready:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{filtered.filter(f => f.status === "ready").length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Generating:</span><span className="ml-2 font-bold text-amber-600 dark:text-amber-400">{filtered.filter(f => f.status === "generating").length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Types:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{new Set(filtered.map(f => f.type)).size}</span></div>
          </div>
        </div>
      </section>

      {/* ─── Insight Banner ───────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-5 py-3 rounded-xl border bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20">
        <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-emerald-700 dark:text-emerald-300">All financial reports are up to date.</p>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">All statutory and management reports for the current period have been generated and are available for download.</p>
        </div>
      </div>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Financial Reports | Part of HostelCore Finance Reports · Generated for FY {now.getFullYear()}-{now.getFullYear() + 1}
      </div>
    </main>
  );
}

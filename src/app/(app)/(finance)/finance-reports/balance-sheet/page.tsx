"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  Scale,
  Printer,
  Download,
  RefreshCw,
  Search,
  Building2,
  CalendarDays,
  Eye,
  BarChart3,
  TrendingUp,
  ChevronDown,
  ChevronRight,
  DollarSign,
  Landmark,
  PiggyBank,
  Building,
  Briefcase,
  Wallet,
  Banknote,
  Receipt,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface BalanceItem {
  id: string;
  label: string;
  currentYear: number;
  previousYear: number;
  icon?: React.ReactNode;
}

interface BalanceCategory {
  id: string;
  label: string;
  items: BalanceItem[];
  total: number;
  previousTotal: number;
}

interface BalanceSheetData {
  assets: {
    current: BalanceCategory;
    fixed: BalanceCategory;
    totalCurrent: number;
    totalFixed: number;
    totalAssets: number;
    previousTotalCurrent: number;
    previousTotalFixed: number;
    previousTotalAssets: number;
  };
  liabilities: {
    current: BalanceCategory;
    longTerm: BalanceCategory;
    equity: BalanceCategory;
    totalCurrent: number;
    totalLongTerm: number;
    totalEquity: number;
    totalLiabilities: number;
    previousTotalCurrent: number;
    previousTotalLongTerm: number;
    previousTotalEquity: number;
    previousTotalLiabilities: number;
  };
}

interface AuditNote {
  id: string;
  type: "verified" | "warning" | "error" | "info";
  message: string;
  timestamp: string;
}

interface Branch {
  id: string;
  name: string;
}

// ─── Data Generators ─────────────────────────────────────────────────────────
const BRANCHES: Branch[] = [
  { id: "main", name: "Main Campus" },
  { id: "east", name: "East Wing Hostel" },
  { id: "west", name: "West Wing Hostel" },
  { id: "south", name: "South Campus Annex" },
];

function generateBalanceSheetData(): BalanceSheetData {
  // Current Assets
  const cashItems: BalanceItem[] = [
    { id: "cash-hand", label: "Cash in Hand", currentYear: 285000, previousYear: 210000 },
    { id: "bank-sbi", label: "Bank - SBI Current", currentYear: 1845000, previousYear: 1420000 },
    { id: "bank-hdfc", label: "Bank - HDFC Savings", currentYear: 4200000, previousYear: 3850000 },
    { id: "bank-icici", label: "Bank - ICICI FD", currentYear: 2500000, previousYear: 2000000 },
    { id: "fee-recv", label: "Fee Receivables", currentYear: 890000, previousYear: 765000 },
    { id: "security-dep", label: "Security Deposits (Refundable)", currentYear: 320000, previousYear: 280000 },
    { id: "inventory", label: "Inventory (Food & Supplies)", currentYear: 180000, previousYear: 155000 },
    { id: "gst-input", label: "GST Input Credit", currentYear: 125000, previousYear: 95000 },
    { id: "advances", label: "Advances (Vendors/Employees)", currentYear: 95000, previousYear: 82000 },
  ];

  // Fixed Assets
  const fixedItems: BalanceItem[] = [
    { id: "buildings", label: "Buildings", currentYear: 12500000, previousYear: 12500000 },
    { id: "furniture", label: "Furniture & Fixtures", currentYear: 1850000, previousYear: 1650000 },
    { id: "beds", label: "Beds & Mattresses", currentYear: 980000, previousYear: 850000 },
    { id: "computers", label: "Computers & IT Equipment", currentYear: 750000, previousYear: 620000 },
    { id: "cctv", label: "CCTV & Security Systems", currentYear: 320000, previousYear: 280000 },
    { id: "kitchen", label: "Kitchen Equipment", currentYear: 560000, previousYear: 480000 },
    { id: "laundry", label: "Laundry Equipment", currentYear: 185000, previousYear: 165000 },
    { id: "medical", label: "Medical Equipment", currentYear: 225000, previousYear: 200000 },
    { id: "vehicles", label: "Vehicles", currentYear: 450000, previousYear: 450000 },
    { id: "other-assets", label: "Other Assets", currentYear: 150000, previousYear: 120000 },
  ];

  // Current Liabilities
  const currentLiabItems: BalanceItem[] = [
    { id: "vendor-pay", label: "Vendor Payables", currentYear: 345000, previousYear: 290000 },
    { id: "salary-pay", label: "Salary Payable", currentYear: 180000, previousYear: 160000 },
    { id: "gst-pay", label: "GST Payable", currentYear: 125000, previousYear: 98000 },
    { id: "utility-bills", label: "Utility Bills Payable", currentYear: 85000, previousYear: 72000 },
    { id: "student-dep", label: "Student Deposits", currentYear: 450000, previousYear: 380000 },
  ];

  // Long-Term Liabilities
  const longTermItems: BalanceItem[] = [
    { id: "bank-loan", label: "Bank Loan (HDFC)", currentYear: 2500000, previousYear: 3000000 },
    { id: "equipment-loan", label: "Equipment Loan", currentYear: 500000, previousYear: 750000 },
    { id: "other-loan", label: "Other Long-Term Borrowings", currentYear: 300000, previousYear: 350000 },
  ];

  // Equity
  const equityItems: BalanceItem[] = [
    { id: "owner-cap", label: "Owner's Capital", currentYear: 5000000, previousYear: 5000000 },
    { id: "retained-earn", label: "Retained Earnings", currentYear: 1850000, previousYear: 1450000 },
    { id: "current-profit", label: "Current Year Profit/Loss", currentYear: 1250000, previousYear: 980000 },
    { id: "reserves", label: "General Reserves", currentYear: 750000, previousYear: 600000 },
  ];

  // Calculate totals
  const currentTotal = cashItems.reduce((s, i) => s + i.currentYear, 0);
  const fixedTotal = fixedItems.reduce((s, i) => s + i.currentYear, 0);
  const currentPrevTotal = cashItems.reduce((s, i) => s + i.previousYear, 0);
  const fixedPrevTotal = fixedItems.reduce((s, i) => s + i.previousYear, 0);

  const currLiabTotal = currentLiabItems.reduce((s, i) => s + i.currentYear, 0);
  const longTermTotal = longTermItems.reduce((s, i) => s + i.currentYear, 0);
  const equityTotal = equityItems.reduce((s, i) => s + i.currentYear, 0);
  const currLiabPrev = currentLiabItems.reduce((s, i) => s + i.previousYear, 0);
  const longTermPrev = longTermItems.reduce((s, i) => s + i.previousYear, 0);
  const equityPrev = equityItems.reduce((s, i) => s + i.previousYear, 0);

  return {
    assets: {
      current: { id: "current-assets", label: "Current Assets", items: cashItems, total: currentTotal, previousTotal: currentPrevTotal },
      fixed: { id: "fixed-assets", label: "Fixed Assets", items: fixedItems, total: fixedTotal, previousTotal: fixedPrevTotal },
      totalCurrent: currentTotal,
      totalFixed: fixedTotal,
      totalAssets: currentTotal + fixedTotal,
      previousTotalCurrent: currentPrevTotal,
      previousTotalFixed: fixedPrevTotal,
      previousTotalAssets: currentPrevTotal + fixedPrevTotal,
    },
    liabilities: {
      current: { id: "current-liabilities", label: "Current Liabilities", items: currentLiabItems, total: currLiabTotal, previousTotal: currLiabPrev },
      longTerm: { id: "long-term-liabilities", label: "Long-Term Liabilities", items: longTermItems, total: longTermTotal, previousTotal: longTermPrev },
      equity: { id: "equity", label: "Equity", items: equityItems, total: equityTotal, previousTotal: equityPrev },
      totalCurrent: currLiabTotal,
      totalLongTerm: longTermTotal,
      totalEquity: equityTotal,
      totalLiabilities: currLiabTotal + longTermTotal + equityTotal,
      previousTotalCurrent: currLiabPrev,
      previousTotalLongTerm: longTermPrev,
      previousTotalEquity: equityPrev,
      previousTotalLiabilities: currLiabPrev + longTermPrev + equityPrev,
    },
  };
}

function generateAuditNotes(): AuditNote[] {
  return [
    { id: "AUD-001", type: "verified", message: "All bank accounts reconciled as of 31st March 2026", timestamp: "2 hours ago" },
    { id: "AUD-002", type: "verified", message: "Fixed assets depreciation calculated and posted", timestamp: "1 day ago" },
    { id: "AUD-003", type: "info", message: "Pending vendor invoices for March quarter: ₹45,000", timestamp: "3 days ago" },
    { id: "AUD-004", type: "warning", message: "Security deposit reconciliation pending for East Wing", timestamp: "5 days ago" },
    { id: "AUD-005", type: "verified", message: "GST returns filed for Q4 FY 2025-26", timestamp: "1 week ago" },
  ];
}

// ─── Utility Functions ───────────────────────────────────────────────────────
function fmt(v: number): string {
  return "₹" + v.toLocaleString("en-IN");
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function getFinancialYear(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth();
  if (month >= 3) return `FY ${year}-${year + 1}`;
  return `FY ${year - 1}-${year}`;
}

function pctChange(current: number, previous: number): { pct: number; direction: "up" | "down"; color: string } {
  if (previous === 0) return { pct: 0, direction: "up", color: "text-slate-500" };
  const diff = ((current - previous) / previous) * 100;
  return {
    pct: Math.abs(Math.round(diff * 10) / 10),
    direction: diff >= 0 ? "up" : "down",
    color: diff >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
  };
}

// ─── Skeleton Components ─────────────────────────────────────────────────────
function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-slate-200 dark:bg-navy-700/60 ${className}`} />;
}

function LoadingSkeleton() {
  return (
    <div className="space-y-5 p-5">
      {/* Header skeletons */}
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-10 w-44" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>
      {/* KPI skeletons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card p-4 space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
      {/* Balance sheet skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5 space-y-4">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
        <div className="card p-5 space-y-4">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      </div>
    </div>
  );
}

// ─── Empty State Component ───────────────────────────────────────────────────
function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-navy-800 flex items-center justify-center mb-4">
        <Scale size={40} className="text-slate-400 dark:text-slate-500" />
      </div>
      <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">No Balance Sheet Data</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md">
        Balance sheet data is not available for the selected period. Try selecting a different financial year or branch.
      </p>
      <button className="mt-6 px-5 py-2.5 rounded-xl gold-gradient text-white text-sm font-semibold hover:opacity-90 transition flex items-center gap-2">
        <RefreshCw size={16} />
        Refresh Data
      </button>
    </div>
  );
}

// ─── Collapsible Section Component ───────────────────────────────────────────
function CollapsibleSection({
  title,
  icon,
  defaultOpen = true,
  children,
  count,
  total,
  previousTotal,
}: {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
  count: number;
  total: number;
  previousTotal: number;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const change = pctChange(total, previousTotal);

  return (
    <div className="border border-slate-200 dark:border-navy-700/60 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 dark:bg-navy-800/50 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          {icon && <span className="shrink-0 text-slate-500 dark:text-slate-400">{icon}</span>}
          <span className="text-[14px] font-semibold text-slate-800 dark:text-white truncate">{title}</span>
          <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-navy-700 px-2 py-0.5 rounded-full">{count} items</span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-[13px] font-bold text-slate-700 dark:text-slate-200">{fmt(total)}</span>
          <span className={`text-[11px] flex items-center gap-0.5 ${change.color}`}>
            {change.direction === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {change.pct}%
          </span>
          {open ? <ChevronDown size={16} className="text-slate-400 shrink-0" /> : <ChevronRight size={16} className="text-slate-400 shrink-0" />}
        </div>
      </button>
      {open && <div className="divide-y divide-slate-100 dark:divide-navy-700/60">{children}</div>}
    </div>
  );
}

// ─── Balance Row Component ───────────────────────────────────────────────────
function BalanceRow({ item, type }: { item: BalanceItem; type: "asset" | "liability" | "equity" }) {
  const change = pctChange(item.currentYear, item.previousYear);
  const colorMap = {
    asset: "text-emerald-600 dark:text-emerald-400",
    liability: "text-rose-600 dark:text-rose-400",
    equity: "text-blue-600 dark:text-blue-400",
  } as const;

  return (
    <div className="flex items-center justify-between gap-2 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors text-[13px]">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        {item.icon && <span className="shrink-0 text-slate-400">{item.icon}</span>}
        <span className="text-slate-700 dark:text-slate-300 truncate">{item.label}</span>
      </div>
      <div className="flex items-center gap-4 shrink-0">
        <span className={`font-semibold text-right w-28 ${colorMap[type]}`}>{fmt(item.currentYear)}</span>
        <span className="text-right w-28 text-slate-500 dark:text-slate-400 tabular-nums">{fmt(item.previousYear)}</span>
        <span className={`flex items-center gap-0.5 text-right w-16 justify-end text-[12px] ${change.color}`}>
          {change.direction === "up" ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
          {change.pct}%
        </span>
      </div>
    </div>
  );
}

// ─── Section Total Row ───────────────────────────────────────────────────────
function SectionTotal({
  label,
  total,
  previousTotal,
  type,
}: {
  label: string;
  total: number;
  previousTotal: number;
  type: "asset" | "liability" | "equity" | "grand";
}) {
  const change = pctChange(total, previousTotal);
  const colorMap: Record<string, string> = {
    asset: "text-emerald-700 dark:text-emerald-300",
    liability: "text-rose-700 dark:text-rose-300",
    equity: "text-blue-700 dark:text-blue-300",
    grand: "text-gold-dark dark:text-gold",
  };

  return (
    <div className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-100 dark:bg-navy-800 border-t border-slate-200 dark:border-navy-700/60">
      <span className="text-[13px] font-bold text-slate-800 dark:text-white">{label}</span>
      <div className="flex items-center gap-4">
        <span className={`font-bold text-right w-28 ${colorMap[type]}`}>{fmt(total)}</span>
        <span className="text-right w-28 text-slate-500 dark:text-slate-400 font-medium">{fmt(previousTotal)}</span>
        <span className={`flex items-center gap-0.5 text-right w-16 justify-end text-[12px] font-semibold ${change.color}`}>
          {change.direction === "up" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change.pct}%
        </span>
      </div>
    </div>
  );
}

// ─── Audit Summary Component ─────────────────────────────────────────────────
function AuditSummary({ notes }: { notes: AuditNote[] }) {
  const [open, setOpen] = useState(false);
  const verified = notes.filter(n => n.type === "verified").length;
  const warnings = notes.filter(n => n.type === "warning").length;
  const errors = notes.filter(n => n.type === "error").length;

  return (
    <div className="card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50 dark:hover:bg-navy-800/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg gold-gradient/10 flex items-center justify-center">
            <CheckCircle2 size={18} className="text-navy-950 dark:text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">Audit Summary</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {verified} verified · {warnings} warnings · {errors} errors
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] text-slate-500">{verified}</span>
            {warnings > 0 && (
              <>
                <span className="w-2 h-2 rounded-full bg-amber-500 ml-1" />
                <span className="text-[11px] text-slate-500">{warnings}</span>
              </>
            )}
          </div>
          {open ? <ChevronDown size={16} className="text-slate-400" /> : <ChevronRight size={16} className="text-slate-400" />}
        </div>
      </button>
      {open && (
        <div className="border-t border-slate-100 dark:border-navy-700/60 divide-y divide-slate-100 dark:divide-navy-700/60">
          {notes.map(note => (
            <div key={note.id} className="flex items-start gap-3 px-5 py-3 text-[13px]">
              {note.type === "verified" && <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-500" />}
              {note.type === "warning" && <AlertTriangle size={16} className="shrink-0 mt-0.5 text-amber-500" />}
              {note.type === "error" && <XCircle size={16} className="shrink-0 mt-0.5 text-rose-500" />}
              {note.type === "info" && <AlertTriangle size={16} className="shrink-0 mt-0.5 text-blue-500" />}
              <div className="min-w-0 flex-1">
                <p className="text-slate-700 dark:text-slate-300">{note.message}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{note.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Quick Action Button ─────────────────────────────────────────────────────
function QuickAction({ icon, label, href }: { icon: React.ReactNode; label: string; href?: string }) {
  return (
    <button
      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 dark:hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold dark:hover:text-gold"
      onClick={() => {
        if (href) window.location.href = href;
      }}
    >
      <span className="text-slate-400">{icon}</span>
      {label}
    </button>
  );
}

// ─── Main Balance Sheet Component ────────────────────────────────────────────
export default function BalanceSheetPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [branch, setBranch] = useState("main");
  const [searchQuery, setSearchQuery] = useState("");
  const asOnDate = formatDate(now);
  const data = useMemo(() => generateBalanceSheetData(), []);
  const auditNotes = useMemo(() => generateAuditNotes(), []);
  const [allCollapsed, setAllCollapsed] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleExport = useCallback(() => {
    // UI-only export handler
    alert("Export functionality will be available in the next update.");
  }, []);

  const handleRefresh = useCallback(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  }, []);

  // Derived KPIs
  const totalAssets = data.assets.totalAssets;
  const totalLiabilities = data.liabilities.totalLiabilities;
  const totalEquity = data.liabilities.totalEquity;
  const netWorth = data.liabilities.totalEquity;
  const workingCapital = data.assets.totalCurrent - data.liabilities.totalCurrent;
  const currentRatio = data.liabilities.totalCurrent > 0
    ? (data.assets.totalCurrent / data.liabilities.totalCurrent).toFixed(2)
    : "∞";
  const currentAssets = data.assets.totalCurrent;
  const fixedAssets = data.assets.totalFixed;

  const balanceValid = Math.abs(totalAssets - totalLiabilities) < 1000;
  const balanceDiff = totalAssets - totalLiabilities;

  const prevTotalAssets = data.assets.previousTotalAssets;
  const prevTotalLiabilities = data.liabilities.previousTotalLiabilities;
  const prevTotalEquity = data.liabilities.previousTotalEquity;
  const prevWorkingCapital = data.assets.previousTotalCurrent - data.liabilities.previousTotalCurrent;
  const prevCurrentAssets = data.assets.previousTotalCurrent;
  const prevFixedAssets = data.assets.previousTotalFixed;
  const prevCurrentRatio = data.liabilities.previousTotalCurrent > 0
    ? (data.assets.previousTotalCurrent / data.liabilities.previousTotalCurrent).toFixed(2)
    : "∞";

  if (loading) return <LoadingSkeleton />;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5 print:p-0">
      <WelcomeHeader subtitle="HostelCore · Finance · Balance Sheet" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        {/* Financial Year */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{getFinancialYear(now)}</span>
        </div>

        {/* As on Date */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{asOnDate}</span>
        </div>

        {/* Branch Selector */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <Building2 size={15} className="text-slate-400" />
          <select
            value={branch}
            onChange={e => setBranch(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {BRANCHES.map(b => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="text-[13px] text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none w-full placeholder:text-slate-400"
          />
        </div>

        {/* Print */}
        <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Print">
          <Printer size={15} />
          <span className="hidden sm:inline">Print</span>
        </button>

        {/* Export */}
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Export">
          <Download size={15} />
          <span className="hidden sm:inline">Export</span>
        </button>

        {/* Refresh */}
        <button onClick={handleRefresh} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900" title="Refresh">
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        {/* Toggle Collapse */}
        <button
          onClick={() => setAllCollapsed(!allCollapsed)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700/60 hover:border-gold/50 hover:shadow-sm transition-all text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-gold bg-white dark:bg-navy-900"
        >
          {allCollapsed ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
          <span className="hidden sm:inline">{allCollapsed ? "Expand All" : "Collapse All"}</span>
        </button>
      </div>

      {/* ─── KPI Cards ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 print:grid-cols-4">
        <StatCard
          icon={<Scale size={18} />}
          iconColor="#059669"
          iconBg="#D1FAE5"
          label="Total Assets"
          value={fmt(totalAssets)}
          delta={`Prev: ${fmt(prevTotalAssets)}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<Briefcase size={18} />}
          iconColor="#DC2626"
          iconBg="#FEE2E2"
          label="Total Liabilities"
          value={fmt(totalLiabilities)}
          delta={`Prev: ${fmt(prevTotalLiabilities)}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<PiggyBank size={18} />}
          iconColor="#2563EB"
          iconBg="#DBEAFE"
          label="Total Equity"
          value={fmt(totalEquity)}
          delta={`Prev: ${fmt(prevTotalEquity)}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<Wallet size={18} />}
          iconColor="#7C3AED"
          iconBg="#EDE9FE"
          label="Net Worth"
          value={fmt(netWorth)}
          delta={`Prev: ${fmt(prevTotalEquity)}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<DollarSign size={18} />}
          iconColor="#0891B2"
          iconBg="#CFFAFE"
          label="Working Capital"
          value={fmt(workingCapital)}
          delta={`Prev: ${fmt(prevWorkingCapital)}`}
          deltaTone={workingCapital >= 0 ? "up" : "down"}
        />
        <StatCard
          icon={<Banknote size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Current Assets"
          value={fmt(currentAssets)}
          delta={`Prev: ${fmt(prevCurrentAssets)}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<Building size={18} />}
          iconColor="#6366F1"
          iconBg="#E0E7FF"
          label="Fixed Assets"
          value={fmt(fixedAssets)}
          delta={`Prev: ${fmt(prevFixedAssets)}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<BarChart3 size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Current Ratio"
          value={currentRatio}
          delta={`Prev: ${prevCurrentRatio}`}
          deltaTone={parseFloat(currentRatio) >= 1.5 ? "up" : parseFloat(currentRatio) >= 1 ? "neutral" : "down"}
        />
      </div>

      {/* ─── Balance Validation ───────────────────────────────────────── */}
      <div className={`flex items-center gap-3 px-5 py-3 rounded-xl border ${
        balanceValid
          ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20"
          : "bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20"
      }`}>
        {balanceValid ? (
          <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
        ) : (
          <AlertTriangle size={20} className="text-amber-500 shrink-0" />
        )}
        <div className="min-w-0 flex-1">
          <p className={`text-[14px] font-semibold ${balanceValid ? "text-emerald-700 dark:text-emerald-300" : "text-amber-700 dark:text-amber-300"}`}>
            {balanceValid ? "Assets = Liabilities + Equity (Balance Sheet is Balanced)" : "Balance Sheet is NOT Balanced"}
          </p>
          <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">
            Total Assets: {fmt(totalAssets)} · Total Liabilities + Equity: {fmt(totalLiabilities + totalEquity)} · Difference: {fmt(balanceDiff)}
          </p>
        </div>
        <span className={`shrink-0 text-[12px] font-bold px-3 py-1 rounded-full ${
          balanceValid
            ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
            : "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300"
        }`}>
          {balanceValid ? "✓ Balanced" : "✗ Unbalanced"}
        </span>
      </div>

      {/* ─── Two-Column Layout ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ─── ASSETS COLUMN ──────────────────────────────────────────── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Scale size={18} className="text-emerald-600" />
              Assets
            </h2>
            <div className="flex items-center gap-3 text-[12px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold w-28 text-right">Current Year</span>
              <span className="font-semibold w-28 text-right">Previous Year</span>
              <span className="font-semibold w-16 text-right">Δ%</span>
            </div>
          </div>

          {/* Current Assets */}
          <CollapsibleSection
            title="Current Assets"
            icon={<Banknote size={15} />}
            defaultOpen={!allCollapsed}
            count={data.assets.current.items.length}
            total={data.assets.current.total}
            previousTotal={data.assets.current.previousTotal}
          >
            {data.assets.current.items
              .filter(item => !searchQuery || item.label.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(item => (
                <BalanceRow key={item.id} item={item} type="asset" />
              ))}
            <SectionTotal
              label="Total Current Assets"
              total={data.assets.current.total}
              previousTotal={data.assets.current.previousTotal}
              type="asset"
            />
          </CollapsibleSection>

          {/* Fixed Assets */}
          <CollapsibleSection
            title="Fixed Assets"
            icon={<Building size={15} />}
            defaultOpen={!allCollapsed}
            count={data.assets.fixed.items.length}
            total={data.assets.fixed.total}
            previousTotal={data.assets.fixed.previousTotal}
          >
            {data.assets.fixed.items
              .filter(item => !searchQuery || item.label.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(item => (
                <BalanceRow key={item.id} item={item} type="asset" />
              ))}
            <SectionTotal
              label="Total Fixed Assets"
              total={data.assets.fixed.total}
              previousTotal={data.assets.fixed.previousTotal}
              type="asset"
            />
          </CollapsibleSection>

          {/* Grand Total Assets */}
          <div className="flex items-center justify-between gap-2 px-5 py-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20">
            <span className="text-[15px] font-bold text-emerald-800 dark:text-emerald-200">Total Assets</span>
            <div className="flex items-center gap-4">
              <span className="font-bold text-right w-28 text-emerald-700 dark:text-emerald-300">{fmt(data.assets.totalAssets)}</span>
              <span className="text-right w-28 text-emerald-600 dark:text-emerald-400 font-medium">{fmt(data.assets.previousTotalAssets)}</span>
              <span className={`flex items-center gap-0.5 text-right w-16 justify-end text-[13px] font-semibold ${
                pctChange(data.assets.totalAssets, data.assets.previousTotalAssets).color
              }`}>
                {pctChange(data.assets.totalAssets, data.assets.previousTotalAssets).direction === "up" ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                {pctChange(data.assets.totalAssets, data.assets.previousTotalAssets).pct}%
              </span>
            </div>
          </div>
        </div>

        {/* ─── LIABILITIES & EQUITY COLUMN ────────────────────────────── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-slate-800 dark:text-white flex items-center gap-2">
              <Briefcase size={18} className="text-rose-600" />
              Liabilities & Equity
            </h2>
            <div className="flex items-center gap-3 text-[12px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold w-28 text-right">Current Year</span>
              <span className="font-semibold w-28 text-right">Previous Year</span>
              <span className="font-semibold w-16 text-right">Δ%</span>
            </div>
          </div>

          {/* Current Liabilities */}
          <CollapsibleSection
            title="Current Liabilities"
            icon={<Receipt size={15} />}
            defaultOpen={!allCollapsed}
            count={data.liabilities.current.items.length}
            total={data.liabilities.current.total}
            previousTotal={data.liabilities.current.previousTotal}
          >
            {data.liabilities.current.items
              .filter(item => !searchQuery || item.label.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(item => (
                <BalanceRow key={item.id} item={item} type="liability" />
              ))}
            <SectionTotal
              label="Total Current Liabilities"
              total={data.liabilities.current.total}
              previousTotal={data.liabilities.current.previousTotal}
              type="liability"
            />
          </CollapsibleSection>

          {/* Long-Term Liabilities */}
          <CollapsibleSection
            title="Long-Term Liabilities"
            icon={<Landmark size={15} />}
            defaultOpen={!allCollapsed}
            count={data.liabilities.longTerm.items.length}
            total={data.liabilities.longTerm.total}
            previousTotal={data.liabilities.longTerm.previousTotal}
          >
            {data.liabilities.longTerm.items
              .filter(item => !searchQuery || item.label.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(item => (
                <BalanceRow key={item.id} item={item} type="liability" />
              ))}
            <SectionTotal
              label="Total Long-Term Liabilities"
              total={data.liabilities.longTerm.total}
              previousTotal={data.liabilities.longTerm.previousTotal}
              type="liability"
            />
          </CollapsibleSection>

          {/* Equity */}
          <CollapsibleSection
            title="Equity"
            icon={<PiggyBank size={15} />}
            defaultOpen={!allCollapsed}
            count={data.liabilities.equity.items.length}
            total={data.liabilities.equity.total}
            previousTotal={data.liabilities.equity.previousTotal}
          >
            {data.liabilities.equity.items
              .filter(item => !searchQuery || item.label.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(item => (
                <BalanceRow key={item.id} item={item} type="equity" />
              ))}
            <SectionTotal
              label="Total Equity"
              total={data.liabilities.equity.total}
              previousTotal={data.liabilities.equity.previousTotal}
              type="equity"
            />
          </CollapsibleSection>

          {/* Grand Total Liabilities + Equity */}
          <div className="flex items-center justify-between gap-2 px-5 py-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20">
            <span className="text-[15px] font-bold text-rose-800 dark:text-rose-200">Total Liabilities & Equity</span>
            <div className="flex items-center gap-4">
              <span className="font-bold text-right w-28 text-rose-700 dark:text-rose-300">{fmt(data.liabilities.totalLiabilities + data.liabilities.totalEquity)}</span>
              <span className="text-right w-28 text-rose-600 dark:text-rose-400 font-medium">{fmt(data.liabilities.previousTotalLiabilities + data.liabilities.previousTotalEquity)}</span>
              <span className={`flex items-center gap-0.5 text-right w-16 justify-end text-[13px] font-semibold ${
                pctChange(
                  data.liabilities.totalLiabilities + data.liabilities.totalEquity,
                  data.liabilities.previousTotalLiabilities + data.liabilities.previousTotalEquity
                ).color
              }`}>
                {pctChange(
                  data.liabilities.totalLiabilities + data.liabilities.totalEquity,
                  data.liabilities.previousTotalLiabilities + data.liabilities.previousTotalEquity
                ).direction === "up" ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                {pctChange(
                  data.liabilities.totalLiabilities + data.liabilities.totalEquity,
                  data.liabilities.previousTotalLiabilities + data.liabilities.previousTotalEquity
                ).pct}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom Section: Audit + Quick Actions ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 print:hidden">
        {/* Audit Summary - takes 2 columns */}
        <div className="lg:col-span-2">
          <AuditSummary notes={auditNotes} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">Quick Actions</h3>
          <div className="flex flex-wrap gap-2">
            <QuickAction icon={<Eye size={15} />} label="View Ledger" />
            <QuickAction icon={<BarChart3 size={15} />} label="Trial Balance" />
            <QuickAction icon={<TrendingUp size={15} />} label="Profit & Loss" />
            <QuickAction icon={<DollarSign size={15} />} label="Cash Flow" />
          </div>
          <div className="mt-4 p-4 rounded-xl border border-slate-200 dark:border-navy-700/60">
            <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-2">Balance Sheet Summary</h4>
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between">
                <span className="text-slate-500">Assets Growth</span>
                <span className="font-semibold text-emerald-600">+{pctChange(totalAssets, prevTotalAssets).pct}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Liabilities Change</span>
                <span className={`font-semibold ${pctChange(totalLiabilities, prevTotalLiabilities).color}`}>
                  {pctChange(totalLiabilities, prevTotalLiabilities).direction === "up" ? "+" : "-"}{pctChange(totalLiabilities, prevTotalLiabilities).pct}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Equity Growth</span>
                <span className="font-semibold text-blue-600">+{pctChange(totalEquity, prevTotalEquity).pct}%</span>
              </div>
              <div className="border-t border-slate-200 dark:border-navy-700/60 pt-2 mt-2 flex justify-between">
                <span className="text-slate-500">Current Ratio</span>
                <span className="font-semibold text-slate-800 dark:text-white">{currentRatio}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Balance Sheet | Part of HostelCore Finance Module · Generated on {formatDate(now)} · {getFinancialYear(now)}
      </div>
    </main>
  );
}
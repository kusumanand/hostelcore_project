"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  Receipt, FileText, BarChart3, TrendingUp, TrendingDown,
  CalendarDays, Search, Printer, Download, RefreshCw,
  Building2, CheckCircle2, AlertTriangle, Clock, Landmark,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Invoice {
  id: string;
  customer: string;
  type: string;
  invoiceDate: string;
  dueDate: string;
  taxable: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
  status: "paid" | "pending" | "overdue" | "draft";
}

const GST_RATES = [5, 12, 18, 28];
const CUSTOMER_TYPES = ["All Types", "Student", "Vendor", "Corporate", "Guest"];

function generateInvoices(): Invoice[] {
  const customers = [
    "Amit Sharma", "Goyal Plumbing", "Sneha Patel", "TechCorp India", "Rahul Mehta",
    "Sharma Electricals", "Pooja Iyer", "Urban Cleaners", "Vikram Singh", "NetPro Solutions",
    "Kavita Rao", "GreenScape Services",
  ];
  const types = ["Student", "Vendor", "Corporate", "Guest"];
  return customers.map((customer, idx) => {
    const type = types[idx % types.length];
    const taxable = 5000 + Math.floor(Math.random() * 45000);
    const rate = GST_RATES[idx % GST_RATES.length];
    const half = Math.round((taxable * rate) / 200);
    const cgst = half;
    const sgst = half;
    const igst = 0;
    const total = taxable + cgst + sgst + igst;
    const statusArr: Invoice["status"][] = ["paid", "paid", "pending", "overdue", "draft"];
    return {
      id: "INV-" + String(5001 + idx),
      customer,
      type,
      invoiceDate: "0" + ((idx % 9) + 1) + " Apr 2026",
      dueDate: "1" + (idx % 9) + " Apr 2026",
      taxable,
      cgst,
      sgst,
      igst,
      total,
      status: statusArr[idx % statusArr.length],
    };
  });
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");

function statusBadge(status: Invoice["status"]) {
  const map: Record<Invoice["status"], { label: string; cls: string }> = {
    paid: { label: "Paid", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    pending: { label: "Pending", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
    overdue: { label: "Overdue", cls: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300" },
    draft: { label: "Draft", cls: "bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-300" },
  };
  return map[status];
}

export default function GstBillingPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [customerType, setCustomerType] = useState("All Types");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = useMemo(() => generateInvoices(), []);
  const totalTaxable = data.reduce((s, d) => s + d.taxable, 0);
  const totalCGST = data.reduce((s, d) => s + d.cgst, 0);
  const totalSGST = data.reduce((s, d) => s + d.sgst, 0);
  const totalIGST = data.reduce((s, d) => s + d.igst, 0);
  const totalTax = totalCGST + totalSGST + totalIGST;
  const totalBilled = data.reduce((s, d) => s + d.total, 0);
  const paidCount = data.filter(d => d.status === "paid").length;
  const pendingCount = data.filter(d => d.status === "pending").length;
  const overdueCount = data.filter(d => d.status === "overdue").length;
  const draftCount = data.filter(d => d.status === "draft").length;

  const filtered = data.filter(d => {
    const matchType = customerType === "All Types" || d.type === customerType;
    const matchSearch = !searchQuery ||
      d.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.id.toLowerCase().includes(searchQuery.toLowerCase());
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
      <WelcomeHeader subtitle="HostelCore · Finance · GST Billing" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">Q1 FY {now.getFullYear()}-{now.getFullYear() + 1}</span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <Building2 size={15} className="text-slate-400" />
          <select
            value={customerType}
            onChange={e => setCustomerType(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            {CUSTOMER_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search invoices..."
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
        <StatCard icon={<Receipt size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Billed" value={fmt(totalBilled)} delta="QTD" deltaTone="neutral" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Taxable Value" value={fmt(totalTaxable)} delta="Net sales" deltaTone="neutral" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="CGST + SGST" value={fmt(totalCGST + totalSGST)} delta="Intra-state" deltaTone="neutral" />
        <StatCard icon={<Landmark size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="IGST" value={fmt(totalIGST)} delta="Inter-state" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Paid" value={String(paidCount)} delta="Invoices" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(pendingCount)} delta="Awaiting" deltaTone="warning" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Overdue" value={String(overdueCount)} delta="Needs action" deltaTone="down" />
        <StatCard icon={<FileText size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Drafts" value={String(draftCount)} delta="Not issued" deltaTone="neutral" />
      </div>

      {/* ─── GST Summary Card ─────────────────────────────────────────── */}
      <div className="card p-5">
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white flex items-center gap-2 mb-4">
          <Receipt size={18} className="text-gold-dark dark:text-gold" /> GST Liability Summary
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Output Tax", value: fmt(totalTax), cls: "text-rose-600 dark:text-rose-400" },
            { label: "Input Credit", value: fmt(Math.round(totalTax * 0.6)), cls: "text-emerald-600 dark:text-emerald-400" },
            { label: "Net Payable", value: fmt(Math.round(totalTax * 0.4)), cls: "text-blue-600 dark:text-blue-400" },
            { label: "GSTR-3B Status", value: "Filed", cls: "text-gold-dark dark:text-gold" },
          ].map((item, idx) => (
            <div key={idx} className="rounded-xl border border-slate-100 dark:border-navy-700/60 p-4">
              <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-wide">{item.label}</p>
              <p className={`mt-1 text-lg font-bold ${item.cls}`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Invoices Table ───────────────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">GST Invoices</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Tax invoices issued for the selected period</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Invoice</th>
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Taxable</th>
                <th className="px-4 py-3 font-semibold">CGST</th>
                <th className="px-4 py-3 font-semibold">SGST</th>
                <th className="px-4 py-3 font-semibold">IGST</th>
                <th className="px-4 py-3 font-semibold">Total</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(inv => {
                const badge = statusBadge(inv.status);
                return (
                  <tr key={inv.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{inv.id}</td>
                    <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{inv.customer}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{inv.type}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{fmt(inv.taxable)}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{fmt(inv.cgst)}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{fmt(inv.sgst)}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{fmt(inv.igst) || "—"}</td>
                    <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">{fmt(inv.total)}</td>
                    <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>{badge.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Invoices:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Taxable:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(filtered.reduce((s, f) => s + f.taxable, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Tax:</span><span className="ml-2 font-bold text-rose-600 dark:text-rose-400">{fmt(filtered.reduce((s, f) => s + f.cgst + f.sgst + f.igst, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Total:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(filtered.reduce((s, f) => s + f.total, 0))}</span></div>
          </div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        GST Billing | Part of HostelCore Finance Module · Q1 FY {now.getFullYear()}-{now.getFullYear() + 1}
      </div>
    </main>
  );
}

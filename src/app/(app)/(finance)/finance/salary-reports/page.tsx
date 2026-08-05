"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  FileText, BarChart3, DollarSign, Clock,
  CalendarDays, Search, Printer, Download, RefreshCw,
  TrendingUp, TrendingDown, Users, Building2, CheckCircle2,
  Eye,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface PayslipEntry {
  id: string;
  employee: string;
  department: string;
  month: string;
  gross: number;
  deductions: number;
  net: number;
  status: "generated" | "pending" | "approved";
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DEPARTMENTS = ["All Departments", "Housekeeping", "Maintenance", "Food & Mess", "Security", "Admin & HR"];

function generatePayslips(): PayslipEntry[] {
  const names = [
    "Amit Sharma", "Priya Verma", "Rahul Mehta", "Sneha Patel", "Vikram Singh", "Anita Gupta",
    "Ravi Kumar", "Neha Joshi", "Suresh Nair", "Kavita Rao", "Manoj Yadav", "Pooja Iyer",
    "Deepak Reddy", "Sunita Das", "Arjun Bose",
  ];
  const depts = ["Housekeeping", "Maintenance", "Food & Mess", "Security", "Admin & HR"];
  return names.map((name, idx) => {
    const department = depts[idx % depts.length];
    const gross = 15000 + Math.floor(Math.random() * 30000);
    const deductions = Math.round(gross * (0.1 + Math.random() * 0.08));
    const net = gross - deductions;
    const statusArr: PayslipEntry["status"][] = ["generated", "generated", "approved", "pending"];
    return {
      id: "PS-" + String(9001 + idx),
      employee: name,
      department,
      month: MONTHS[idx % 12],
      gross,
      deductions,
      net,
      status: statusArr[idx % statusArr.length],
    };
  });
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");

function statusBadge(status: PayslipEntry["status"]) {
  const map: Record<PayslipEntry["status"], { label: string; cls: string }> = {
    generated: { label: "Generated", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    approved: { label: "Approved", cls: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
    pending: { label: "Pending", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
  };
  return map[status];
}

export default function SalaryReportsPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState("All Departments");
  const [month, setMonth] = useState("All Months");
  const [searchQuery, setSearchQuery] = useState("");
  const [reportType, setReportType] = useState("payslips");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = useMemo(() => generatePayslips(), []);
  const totalGross = data.reduce((s, d) => s + d.gross, 0);
  const totalDeductions = data.reduce((s, d) => s + d.deductions, 0);
  const totalNet = data.reduce((s, d) => s + d.net, 0);
  const generatedCount = data.filter(d => d.status === "generated").length;
  const approvedCount = data.filter(d => d.status === "approved").length;
  const pendingCount = data.filter(d => d.status === "pending").length;

  const filtered = data.filter(d => {
    const matchDept = department === "All Departments" || d.department === department;
    const matchMonth = month === "All Months" || d.month === month;
    const matchSearch = !searchQuery || d.employee.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDept && matchMonth && matchSearch;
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
      <WelcomeHeader subtitle="HostelCore · Finance · Salary Reports" />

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
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <select
            value={month}
            onChange={e => setMonth(e.target.value)}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-200 bg-transparent border-none outline-none appearance-none cursor-pointer pr-4"
          >
            <option>All Months</option>
            {MONTHS.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 flex-1 min-w-[160px] max-w-[260px]">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search employees..."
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
        <StatCard icon={<FileText size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Payslips Generated" value={String(generatedCount)} delta="Complete" deltaTone="neutral" />
        <StatCard icon={<DollarSign size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Net Pay" value={fmt(totalNet)} delta="All employees" deltaTone="neutral" />
        <StatCard icon={<BarChart3 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Gross" value={fmt(totalGross)} delta="Before deductions" deltaTone="neutral" />
        <StatCard icon={<TrendingDown size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Total Deductions" value={fmt(totalDeductions)} delta="Tax + PF" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Approved" value={String(approvedCount)} delta="Ready" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(pendingCount)} delta="Awaiting" deltaTone="warning" />
        <StatCard icon={<Users size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Employees" value={String(data.length)} delta="On records" deltaTone="neutral" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Avg Net Salary" value={fmt(Math.round(totalNet / data.length))} delta="Per employee" deltaTone="neutral" />
      </div>

      {/* ─── Report Type Tabs ─────────────────────────────────────────── */}
      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1 overflow-x-auto">
          {(["payslips", "tax", "history"] as const).map(type => (
            <button key={type} onClick={() => setReportType(type)} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap " + (reportType === type ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
              {type === "payslips" ? <FileText size={16} /> : type === "tax" ? <BarChart3 size={16} /> : <TrendingUp size={16} />}
              {type === "payslips" ? "Payslips" : type === "tax" ? "Tax Breakup" : "Payroll History"}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Payslips Table ───────────────────────────────────────────── */}
      {reportType === "payslips" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Employee Payslips</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Generated payslips for the selected period</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Employee</th>
                  <th className="px-4 py-3 font-semibold">Department</th>
                  <th className="px-4 py-3 font-semibold">Month</th>
                  <th className="px-4 py-3 font-semibold">Gross</th>
                  <th className="px-4 py-3 font-semibold">Deductions</th>
                  <th className="px-4 py-3 font-semibold">Net Pay</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filtered.map(ps => {
                  const badge = statusBadge(ps.status);
                  return (
                    <tr key={ps.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{ps.employee}</td>
                      <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{ps.department}</td>
                      <td className="px-4 py-3">{ps.month}</td>
                      <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{fmt(ps.gross)}</td>
                      <td className="px-4 py-3 text-rose-600 dark:text-rose-400">-{fmt(ps.deductions)}</td>
                      <td className="px-4 py-3 font-bold text-emerald-600 dark:text-emerald-400">{fmt(ps.net)}</td>
                      <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>{badge.label}</span></td>
                      <td className="px-4 py-3"><button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
              <div><span className="text-slate-500 dark:text-slate-400">Payslips:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Gross:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(filtered.reduce((s, f) => s + f.gross, 0))}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Deductions:</span><span className="ml-2 font-bold text-rose-600 dark:text-rose-400">{fmt(filtered.reduce((s, f) => s + f.deductions, 0))}</span></div>
              <div><span className="text-slate-500 dark:text-slate-400">Net:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(filtered.reduce((s, f) => s + f.net, 0))}</span></div>
            </div>
          </div>
        </section>
      )}

      {/* ─── Tax Breakup ──────────────────────────────────────────────── */}
      {reportType === "tax" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Tax & Deduction Breakup</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Standard deduction components for the payroll period</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Deduction Component</th>
                  <th className="px-4 py-3 font-semibold">Rate</th>
                  <th className="px-4 py-3 font-semibold">Total Amount</th>
                  <th className="px-4 py-3 font-semibold">Employees</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {[
                  { name: "Income Tax (TDS)", rate: "10%", amount: Math.round(totalGross * 0.1), count: data.length },
                  { name: "Provident Fund (PF)", rate: "12%", amount: Math.round(totalGross * 0.12), count: data.length },
                  { name: "Professional Tax", rate: "Fixed", amount: 200 * data.length, count: data.length },
                  { name: "Insurance Premium", rate: "Variable", amount: Math.round(totalGross * 0.04), count: data.length },
                  { name: "Other Deductions", rate: "Variable", amount: Math.round(totalGross * 0.02), count: data.length },
                ].map((d, idx) => (
                  <tr key={idx} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-100">{d.name}</td>
                    <td className="px-4 py-3">{d.rate}</td>
                    <td className="px-4 py-3 font-medium text-rose-600 dark:text-rose-400">{fmt(d.amount)}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{d.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Salary Reports | Part of HostelCore Finance Module · Generated for FY {now.getFullYear()}-{now.getFullYear() + 1}
      </div>
    </main>
  );
}

"use client";

import { useMemo, useState, useEffect, useCallback } from "react";
import {
  Wallet, Clock, Users, ArrowRight, FileText,
  CalendarDays, Search, Printer, Download, RefreshCw,
  Banknote, CheckCircle2, AlertTriangle, Building2,
  UserCheck, TrendingUp,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

// ─── Types ───────────────────────────────────────────────────────────────────
interface PayrollEmployee {
  id: string;
  name: string;
  department: string;
  role: string;
  basic: number;
  allowances: number;
  deductions: number;
  net: number;
  status: "processed" | "pending" | "approved" | "flagged";
}

const DEPARTMENTS = ["All Departments", "Housekeeping", "Maintenance", "Food & Mess", "Security", "Admin & HR"];

function generatePayrollData(): PayrollEmployee[] {
  const names = [
    "Amit Sharma", "Priya Verma", "Rahul Mehta", "Sneha Patel", "Vikram Singh", "Anita Gupta",
    "Ravi Kumar", "Neha Joshi", "Suresh Nair", "Kavita Rao", "Manoj Yadav", "Pooja Iyer",
    "Deepak Reddy", "Sunita Das", "Arjun Bose",
  ];
  const depts = ["Housekeeping", "Maintenance", "Food & Mess", "Security", "Admin & HR"];
  return names.map((name, idx) => {
    const department = depts[idx % depts.length];
    const basic = 12000 + Math.floor(Math.random() * 28000);
    const allowances = Math.round(basic * (0.15 + Math.random() * 0.2));
    const deductions = Math.round(basic * (0.08 + Math.random() * 0.05));
    const net = basic + allowances - deductions;
    const statusArr: PayrollEmployee["status"][] = ["processed", "processed", "pending", "approved", "flagged"];
    const status = statusArr[idx % statusArr.length];
    return { id: "EMP-" + String(101 + idx), name, department, role: idx % 2 === 0 ? "Staff" : "Supervisor", basic, allowances, deductions, net, status };
  });
}

const fmt = (v: number) => "₹" + v.toLocaleString("en-IN");

function statusBadge(status: PayrollEmployee["status"]) {
  const map: Record<PayrollEmployee["status"], { label: string; cls: string }> = {
    processed: { label: "Processed", cls: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" },
    pending: { label: "Pending", cls: "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300" },
    approved: { label: "Approved", cls: "bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300" },
    flagged: { label: "Flagged", cls: "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300" },
  };
  return map[status];
}

export default function SalaryProcessingPage() {
  const now = useMemo(() => new Date(), []);
  const [loading, setLoading] = useState(true);
  const [department, setDepartment] = useState("All Departments");
  const [searchQuery, setSearchQuery] = useState("");
  const [runOpen, setRunOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const data = useMemo(() => generatePayrollData(), []);
  const totalEmployees = 124;
  const totalNet = data.reduce((s, d) => s + d.net, 0);
  const totalBasic = data.reduce((s, d) => s + d.basic, 0);
  const totalDeductions = data.reduce((s, d) => s + d.deductions, 0);
  const pendingCount = data.filter(d => d.status === "pending").length;
  const flaggedCount = data.filter(d => d.status === "flagged").length;
  const processedCount = data.filter(d => d.status === "processed" || d.status === "approved").length;

  const filtered = data.filter(d => {
    const matchDept = department === "All Departments" || d.department === department;
    const matchSearch = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDept && matchSearch;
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
      <WelcomeHeader subtitle="HostelCore · Finance · Salary Processing" />

      {/* ─── Header Controls ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900">
          <CalendarDays size={15} className="text-slate-400" />
          <span className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{now.toLocaleString("en-IN", { month: "long", year: "numeric" })} Run</span>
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
        <StatCard icon={<Users size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Employees" value={String(totalEmployees)} delta="On payroll" deltaTone="neutral" />
        <StatCard icon={<Banknote size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Net Payout" value={fmt(totalNet * 8)} delta="This cycle" deltaTone="neutral" />
        <StatCard icon={<FileText size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Gross Salary" value={fmt((totalBasic + totalDeductions) * 8)} delta="Before deductions" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="Pending Payroll" value={String(pendingCount)} delta="Awaiting approval" deltaTone="warning" />
        <StatCard icon={<UserCheck size={18} />} iconColor="#0891B2" iconBg="#CFFAFE" label="Processed" value={String(processedCount)} delta="Completed" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Flagged" value={String(flaggedCount)} delta="Needs review" deltaTone="warning" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Avg Net Salary" value={fmt(Math.round(totalNet / data.length))} delta="Per employee" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Run Status" value={pendingCount > 0 ? "In Progress" : "Ready"} delta={pendingCount > 0 ? "Action needed" : "All clear"} deltaTone={pendingCount > 0 ? "down" : "up"} />
      </div>

      {/* ─── Payroll Run Card ─────────────────────────────────────────── */}
      <div className="card p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">
              <Wallet size={24} />
            </div>
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Monthly Payroll Run — {now.toLocaleString("en-IN", { month: "long", year: "numeric" })}</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Bulk process salaries for all departments. Review pending and flagged entries before final approval.</p>
            </div>
          </div>
          <button
            onClick={() => setRunOpen(!runOpen)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl gold-gradient text-navy-950 text-[13px] font-semibold hover:brightness-105 transition shrink-0"
          >
            <ArrowRight size={15} /> {runOpen ? "Close Run Setup" : "Start Payroll Run"}
          </button>
        </div>
        {runOpen && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-xl border border-slate-100 dark:border-navy-700/60 p-4">
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Payroll Period</label>
              <select className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-900 text-[13px] text-slate-700 dark:text-slate-200 outline-none">
                <option>April 2026</option>
                <option>March 2026</option>
                <option>February 2026</option>
              </select>
            </div>
            <div>
              <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Disbursement Mode</label>
              <select className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-900 text-[13px] text-slate-700 dark:text-slate-200 outline-none">
                <option>Bank Transfer</option>
                <option>Cheque</option>
                <option>Cash</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-[13px] font-semibold hover:bg-emerald-700 transition">
                Process Payroll
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Payroll Table ────────────────────────────────────────────── */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Employee Payroll Details</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Salary breakdown for the current payroll run</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                <th className="px-4 py-3 font-semibold">Basic</th>
                <th className="px-4 py-3 font-semibold">Allowances</th>
                <th className="px-4 py-3 font-semibold">Deductions</th>
                <th className="px-4 py-3 font-semibold">Net Salary</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(emp => {
                const badge = statusBadge(emp.status);
                return (
                  <tr key={emp.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gold-gradient/10 flex items-center justify-center text-navy-950 dark:text-white font-semibold text-[11px] shrink-0">{emp.name.charAt(0)}</div>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{emp.name}</p>
                          <p className="text-[11px] text-slate-400">{emp.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{emp.department}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-white">{fmt(emp.basic)}</td>
                    <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{fmt(emp.allowances)}</td>
                    <td className="px-4 py-3 text-rose-600 dark:text-rose-400">-{fmt(emp.deductions)}</td>
                    <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">{fmt(emp.net)}</td>
                    <td className="px-4 py-3"><span className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold ${badge.cls}`}>{badge.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[13px]">
            <div><span className="text-slate-500 dark:text-slate-400">Employees Listed:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{filtered.length}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Total Basic:</span><span className="ml-2 font-bold text-slate-800 dark:text-white">{fmt(filtered.reduce((s, f) => s + f.basic, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Total Net:</span><span className="ml-2 font-bold text-emerald-600 dark:text-emerald-400">{fmt(filtered.reduce((s, f) => s + f.net, 0))}</span></div>
            <div><span className="text-slate-500 dark:text-slate-400">Deductions:</span><span className="ml-2 font-bold text-rose-600 dark:text-rose-400">{fmt(filtered.reduce((s, f) => s + f.deductions, 0))}</span></div>
          </div>
        </div>
      </section>

      {/* ─── Footer ────────────────────────────────────────────────────── */}
      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1 print:mt-8">
        Salary Processing | Part of HostelCore Finance Module · Generated for {now.toLocaleString("en-IN", { month: "long", year: "numeric" })}
      </div>
    </main>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Download,
  Eye,
  Printer,
  Calendar,
  User,
  DollarSign,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

interface SalarySlip {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  month: string;
  year: number;
  basicSalary: number;
  hra: number;
  allowances: number;
  pf: number;
  tax: number;
  deductions: number;
  netSalary: number;
  grossSalary: number;
  generatedOn: string;
  status: "Generated" | "Pending" | "Regenerated";
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function generateSalarySlips(month: number, year: number): SalarySlip[] {
  const monthName = MONTHS[month - 1];
  return STAFF.map((staff, idx) => {
    const base = idx === 0 ? 45000 : idx === 1 ? 18000 : idx === 2 ? 15000 : idx === 3 ? 22000 : idx === 4 ? 16000 : 20000;
    const hra = Math.round(base * 0.2);
    const allowances = Math.round(base * 0.15);
    const pf = Math.round(base * 0.12);
    const tax = base > 20000 ? Math.round(base * 0.05) : 0;
    const deductions = pf + tax;
    const grossSalary = base + hra + allowances;
    const netSalary = grossSalary - deductions;

    return {
      id: `SLIP-${String(idx + 1).padStart(3, "0")}-${monthName.slice(0, 3)}${year}`,
      staffId: staff.id,
      staffName: staff.name,
      role: staff.role,
      department: staff.department,
      month: monthName,
      year,
      basicSalary: base,
      hra,
      allowances,
      pf,
      tax,
      deductions,
      netSalary,
      grossSalary,
      generatedOn: `01 ${monthName.slice(0, 3)} ${year}`,
      status: idx < 4 ? "Generated" : idx === 4 ? "Generated" : "Pending",
    };
  });
}

function formatCurrency(amount: number): string {
  return "\u20B9" + amount.toLocaleString("en-IN");
}

const statusColors: Record<string, string> = {
  Generated: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Regenerated: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

export default function SalarySlipsPage() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [query, setQuery] = useState("");
  const [selectedStaff, setSelectedStaff] = useState<string>("all");
  const [selectedSlip, setSelectedSlip] = useState<SalarySlip | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showPayslip, setShowPayslip] = useState(false);

  const slips = useMemo(() => generateSalarySlips(selectedMonth, selectedYear), [selectedMonth, selectedYear]);

  const generatedCount = slips.filter((s) => s.status === "Generated").length;
  const pendingCount = slips.filter((s) => s.status === "Pending").length;
  const totalNet = slips.reduce((acc, s) => acc + s.netSalary, 0);
  const totalGross = slips.reduce((acc, s) => acc + s.grossSalary, 0);

  const filteredSlips = useMemo(() => {
    return slips.filter((slip) => {
      const matchesQuery = `${slip.staffName} ${slip.staffId} ${slip.role}`.toLowerCase().includes(query.toLowerCase());
      const matchesStaff = selectedStaff === "all" || slip.staffId === selectedStaff;
      return matchesQuery && matchesStaff;
    });
  }, [slips, query, selectedStaff]);

  const openDetail = (slip: SalarySlip) => {
    setSelectedSlip(slip);
    setShowDetailModal(true);
  };

  const viewPayslip = (slip: SalarySlip) => {
    setSelectedSlip(slip);
    setShowPayslip(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore &middot; HR &middot; Salary Slips" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<FileText size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Slips"
          value={String(slips.length)}
          delta={`${MONTHS[selectedMonth - 1]} ${selectedYear}`}
          deltaTone="neutral"
        />
        <StatCard
          icon={<CheckCircle2 size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Generated"
          value={String(generatedCount)}
          delta="Ready to download"
          deltaTone="up"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Pending"
          value={String(pendingCount)}
          delta="Not yet generated"
          deltaTone="neutral"
        />
        <StatCard
          icon={<DollarSign size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Total Net Pay"
          value={formatCurrency(totalNet)}
          delta={`Gross: ${formatCurrency(totalGross)}`}
          deltaTone="up"
        />
      </div>

      {/* Controls */}
      <section className="card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Period</span>
          </div>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(Number(e.target.value))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
          >
            {MONTHS.map((name, idx) => (
              <option key={idx + 1} value={idx + 1}>{name}</option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
          >
            {Array.from({ length: 5 }, (_, i) => {
              const y = now.getFullYear() - 2 + i;
              return <option key={y} value={y}>{y}</option>;
            })}
          </select>
          <select
            value={selectedStaff}
            onChange={(e) => setSelectedStaff(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
          >
            <option value="all">All Employees</option>
            {STAFF.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
          <button className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
            <Download size={16} />
            Generate All
          </button>
        </div>
      </section>

      {/* Salary Slips Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Salary Slips</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
              Showing {filteredSlips.length} of {slips.length} slips
            </p>
          </div>
          <label className="relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search employee..."
              className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Gross Salary</th>
                <th className="px-4 py-3 font-semibold">Deductions</th>
                <th className="px-4 py-3 font-semibold">Net Salary</th>
                <th className="px-4 py-3 font-semibold">Generated On</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredSlips.map((slip) => (
                <tr
                  key={slip.id}
                  className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {slip.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{slip.staffName}</p>
                        <p className="text-[11px] text-slate-400">{slip.staffId} &middot; {slip.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{formatCurrency(slip.grossSalary)}</td>
                  <td className="px-4 py-3 text-rose-600 dark:text-rose-400">{formatCurrency(slip.deductions)}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-slate-800 dark:text-white">{formatCurrency(slip.netSalary)}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{slip.generatedOn}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[slip.status]}`}>
                      {slip.status === "Generated" ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                      {slip.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => viewPayslip(slip)}
                        className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                        title="View Payslip"
                      >
                        <Eye size={14} className="text-slate-500" />
                      </button>
                      <button
                        className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                        title="Download"
                      >
                        <Download size={14} className="text-slate-500" />
                      </button>
                      <button
                        className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                        title="Print"
                      >
                        <Printer size={14} className="text-slate-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredSlips.length && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                    No salary slips match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payslip Preview Modal */}
      {showPayslip && selectedSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Salary Slip</h3>
              <button
                onClick={() => setShowPayslip(false)}
                className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
              >
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-6">
              {/* Header */}
              <div className="text-center mb-6 pb-4 border-b border-slate-100 dark:border-navy-700/60">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">HostelCore</h2>
                <p className="text-[12px] text-slate-500">Salary Slip for {selectedSlip.month} {selectedSlip.year}</p>
              </div>

              {/* Employee Info */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <ProfileField label="Employee Name" value={selectedSlip.staffName} />
                <ProfileField label="Employee ID" value={selectedSlip.staffId} />
                <ProfileField label="Role" value={selectedSlip.role} />
                <ProfileField label="Department" value={selectedSlip.department} />
                <ProfileField label="Pay Period" value={`${selectedSlip.month} ${selectedSlip.year}`} />
                <ProfileField label="Generated On" value={selectedSlip.generatedOn} />
              </div>

              {/* Earnings & Deductions */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[13px] font-semibold text-emerald-600 dark:text-emerald-400 mb-3">Earnings</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[12px] py-1.5 border-b border-slate-100 dark:border-navy-700/60">
                      <span className="text-slate-600 dark:text-slate-300">Basic Salary</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-100">{formatCurrency(selectedSlip.basicSalary)}</span>
                    </div>
                    <div className="flex justify-between text-[12px] py-1.5 border-b border-slate-100 dark:border-navy-700/60">
                      <span className="text-slate-600 dark:text-slate-300">HRA</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-100">{formatCurrency(selectedSlip.hra)}</span>
                    </div>
                    <div className="flex justify-between text-[12px] py-1.5 border-b border-slate-100 dark:border-navy-700/60">
                      <span className="text-slate-600 dark:text-slate-300">Allowances</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-100">{formatCurrency(selectedSlip.allowances)}</span>
                    </div>
                    <div className="flex justify-between text-[12px] py-1.5 font-bold text-slate-700 dark:text-slate-100">
                      <span>Gross Salary</span>
                      <span>{formatCurrency(selectedSlip.grossSalary)}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-[13px] font-semibold text-rose-600 dark:text-rose-400 mb-3">Deductions</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[12px] py-1.5 border-b border-slate-100 dark:border-navy-700/60">
                      <span className="text-slate-600 dark:text-slate-300">PF</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-100">{formatCurrency(selectedSlip.pf)}</span>
                    </div>
                    <div className="flex justify-between text-[12px] py-1.5 border-b border-slate-100 dark:border-navy-700/60">
                      <span className="text-slate-600 dark:text-slate-300">Tax</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-100">{formatCurrency(selectedSlip.tax)}</span>
                    </div>
                    <div className="flex justify-between text-[12px] py-1.5 font-bold text-slate-700 dark:text-slate-100">
                      <span>Total Deductions</span>
                      <span>{formatCurrency(selectedSlip.deductions)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Net Pay */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-navy-700/60 text-center">
                <p className="text-[12px] text-slate-500 uppercase tracking-wide">Net Pay</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{formatCurrency(selectedSlip.netSalary)}</p>
              </div>

              {/* Actions */}
              <div className="mt-6 flex gap-3 justify-center">
                <button className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
                  <Download size={16} />
                  Download PDF
                </button>
                <button className="flex items-center gap-2 border border-slate-200 text-slate-600 text-[12px] font-semibold px-4 py-2 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">
                  <Printer size={16} />
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


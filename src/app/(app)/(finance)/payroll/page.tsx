"use client";

import { useMemo, useState } from "react";
import {
  Search,
  DollarSign,
  CreditCard,
  Landmark,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Eye,
  Download,
  Calendar,
  TrendingUp,
  Ban,
  Plus,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type PayrollStatus = "Pending" | "Processing" | "Paid" | "Cancelled";

interface PayrollEntry {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  basicSalary: number;
  hra: number;
  allowances: number;
  deductions: number;
  pf: number;
  tax: number;
  netSalary: number;
  payPeriod: string;
  payDate: string;
  status: PayrollStatus;
  bankAccount: string;
  ifsc: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function generatePayroll(month: number, year: number): PayrollEntry[] {
  const monthName = MONTHS[month - 1];
  return STAFF.map((staff, idx) => {
    const base = idx === 0 ? 45000 : idx === 1 ? 18000 : idx === 2 ? 15000 : idx === 3 ? 22000 : idx === 4 ? 16000 : 20000;
    const hra = Math.round(base * 0.2);
    const allowances = Math.round(base * 0.15);
    const pf = Math.round(base * 0.12);
    const tax = base > 20000 ? Math.round(base * 0.05) : 0;
    const deductions = pf + tax;
    const netSalary = base + hra + allowances - deductions;

    return {
      id: `PR-${String(idx + 1).padStart(3, "0")}`,
      staffId: staff.id,
      staffName: staff.name,
      role: staff.role,
      department: staff.department,
      basicSalary: base,
      hra,
      allowances,
      deductions,
      pf,
      tax,
      netSalary,
      payPeriod: `${monthName} ${year}`,
      payDate: `01 ${monthName.slice(0, 3)} ${year}`,
      status: idx < 4 ? "Paid" : idx === 4 ? "Processing" : "Pending",
      bankAccount: `XXXX${String(1234 + idx).slice(-4)}`,
      ifsc: "HOSTEL000XXXX",
    };
  });
}

function formatCurrency(amount: number): string {
  return "\u20B9" + amount.toLocaleString("en-IN");
}

const statusColors: Record<PayrollStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Processing: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const statusIcons: Record<PayrollStatus, React.ReactNode> = {
  Pending: <Clock size={14} />,
  Processing: <Clock size={14} />,
  Paid: <CheckCircle2 size={14} />,
  Cancelled: <Ban size={14} />,
};

export default function PayrollPage() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<PayrollStatus | "All">("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [payrollProcessed, setPayrollProcessed] = useState(false);
  const [createData, setCreateData] = useState({
    payPeriod: `${MONTHS[now.getMonth()]} ${now.getFullYear()}`,
    payDate: `01 ${MONTHS[now.getMonth()].slice(0, 3)} ${now.getFullYear()}`,
  });

  const payrollData = useMemo(() => generatePayroll(selectedMonth, selectedYear), [selectedMonth, selectedYear]);

  const totalPayroll = payrollData.reduce((acc, e) => acc + e.netSalary, 0);
  const paidCount = payrollData.filter((e) => e.status === "Paid").length;
  const pendingCount = payrollData.filter((e) => e.status === "Pending").length;
  const processingCount = payrollData.filter((e) => e.status === "Processing").length;
  const totalDeductions = payrollData.reduce((acc, e) => acc + e.deductions, 0);

  const filteredPayroll = useMemo(() => {
    return payrollData.filter((entry) => {
      const matchesQuery = `${entry.staffName} ${entry.staffId} ${entry.role} ${entry.department}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || entry.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [payrollData, query, statusFilter]);

  const selectedEntry = payrollData.find((e) => e.id === selectedId);

  const openDetail = (id: string) => {
    setSelectedId(id);
    setShowDetailModal(true);
  };

  const handleCreatePayroll = () => {
    setPayrollProcessed(true);
    setShowCreateModal(false);
  };

  const formatSalary = (val: number) => formatCurrency(val) + "/mo";

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore &middot; Finance &middot; Payroll Management" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<DollarSign size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Payroll" value={formatCurrency(totalPayroll)} delta={`${MONTHS[selectedMonth - 1]} ${selectedYear}`} deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Paid" value={String(paidCount)} delta="Employees" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending / Processing" value={`${pendingCount} / ${processingCount}`} delta="Awaiting payment" deltaTone="neutral" />
        <StatCard icon={<Landmark size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Deductions" value={formatCurrency(totalDeductions)} delta="PF + Tax" deltaTone="down" />
      </div>

      {/* Create Payroll Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Payroll</h3>
              <button onClick={() => setShowCreateModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-amber-50/50 dark:bg-amber-900/10 rounded-xl p-4 border border-amber-100 dark:border-amber-800/30">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Payroll Summary</p>
                <p className="text-[20px] font-bold text-slate-800 dark:text-white mt-1">{formatCurrency(totalPayroll)}</p>
                <p className="text-[12px] text-slate-500 mt-1">Total payroll for {STAFF.length} employees</p>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Pay Period</label>
                <input
                  value={createData.payPeriod}
                  onChange={e => setCreateData({...createData, payPeriod: e.target.value})}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Pay Date</label>
                <input
                  type="date"
                  value={createData.payDate}
                  onChange={e => setCreateData({...createData, payDate: e.target.value})}
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
                />
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Employee Breakdown</p>
                <div className="max-h-[200px] overflow-y-auto space-y-1.5">
                  {payrollData.map(entry => (
                    <div key={entry.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-navy-800/50">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full gold-gradient text-[8px] font-bold text-navy-950">
                          {entry.staffName.split(" ").map((p) => p[0]).join("")}
                        </span>
                        <span className="text-[12px] text-slate-700 dark:text-slate-200">{entry.staffName}</span>
                      </div>
                      <span className="text-[12px] font-semibold text-slate-800 dark:text-white">{formatCurrency(entry.netSalary)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreatePayroll} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <DollarSign size={16} className="inline mr-1" />
                  Process Payroll
                </button>
                <button onClick={() => setShowCreateModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payroll Processed Success Notification */}
      {payrollProcessed && (
        <div className="fixed top-5 right-5 z-50 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/30 rounded-xl p-4 shadow-lg flex items-center gap-3">
          <CheckCircle2 size={20} className="text-emerald-600" />
          <div>
            <p className="text-[13px] font-semibold text-emerald-700 dark:text-emerald-300">Payroll Processed Successfully</p>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400">All salaries have been processed for {MONTHS[selectedMonth - 1]} {selectedYear}</p>
          </div>
          <button onClick={() => setPayrollProcessed(false)} className="p-1 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded transition">
            <XCircle size={16} className="text-emerald-500" />
          </button>
        </div>
      )}

      {/* Period Selector */}
      <section className="card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Pay Period</span>
          </div>
          <select value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            {MONTHS.map((name, idx) => (
              <option key={idx + 1} value={idx + 1}>{name}</option>
            ))}
          </select>
          <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            {Array.from({ length: 5 }, (_, i) => {
              const y = now.getFullYear() - 2 + i;
              return <option key={y} value={y}>{y}</option>;
            })}
          </select>
          <button
            onClick={() => setShowCreateModal(true)}
            className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"
          >
            <Plus size={16} />
            Create Payroll
          </button>
        </div>
      </section>

      {/* Payroll Table */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Salary Details</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filteredPayroll.length} of {payrollData.length} employees</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search employee..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as PayrollStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Paid">Paid</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Basic</th>
                <th className="px-4 py-3 font-semibold">HRA</th>
                <th className="px-4 py-3 font-semibold">Allowances</th>
                <th className="px-4 py-3 font-semibold">Deductions</th>
                <th className="px-4 py-3 font-semibold">Net Salary</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredPayroll.map((entry) => (
                <tr key={entry.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {entry.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{entry.staffName}</p>
                        <p className="text-[11px] text-slate-400">{entry.staffId} &middot; {entry.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{formatCurrency(entry.basicSalary)}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(entry.hra)}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(entry.allowances)}</td>
                  <td className="px-4 py-3 text-rose-600 dark:text-rose-400">{formatCurrency(entry.deductions)}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-slate-800 dark:text-white">{formatCurrency(entry.netSalary)}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[entry.status]}`}>
                      {statusIcons[entry.status]}
                      {entry.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(entry.id)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details">
                        <Eye size={14} className="text-slate-500" />
                      </button>
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Download Slip">
                        <Download size={14} className="text-slate-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredPayroll.length && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No payroll entries match the selected filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Payroll Detail Modal */}
      {showDetailModal && selectedEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Payroll Details</h3>
              <button onClick={() => setShowDetailModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
                  {selectedEntry.staffName.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedEntry.staffName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedEntry.staffId} &middot; {selectedEntry.role}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedEntry.status]}`}>
                  {statusIcons[selectedEntry.status]}
                  {selectedEntry.status}
                </span>
              </div>
              <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/30 text-center">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide">Net Salary</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{formatCurrency(selectedEntry.netSalary)}</p>
                <p className="text-[12px] text-slate-500 mt-1">{selectedEntry.payPeriod}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Basic Salary" value={formatCurrency(selectedEntry.basicSalary)} />
                <ProfileField label="HRA" value={formatCurrency(selectedEntry.hra)} />
                <ProfileField label="Allowances" value={formatCurrency(selectedEntry.allowances)} />
                <ProfileField label="PF Deduction" value={formatCurrency(selectedEntry.pf)} />
                <ProfileField label="Tax Deduction" value={formatCurrency(selectedEntry.tax)} />
                <ProfileField label="Total Deductions" value={formatCurrency(selectedEntry.deductions)} />
                <ProfileField label="Pay Date" value={selectedEntry.payDate} />
                <ProfileField label="Bank Account" value={selectedEntry.bankAccount} />
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  CreditCard,
  Landmark,
  FileText,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
  User,
  Eye,
  Plus,
  ThumbsUp,
  ThumbsDown,
  Ban,
  TrendingUp,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type LoanType = "Personal Loan" | "Salary Advance" | "Emergency Loan" | "Education Loan" | "Travel Advance";
type LoanStatus = "Pending" | "Approved" | "Rejected" | "Disbursed" | "Completed" | "Cancelled";

interface LoanRequest {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  role: string;
  loanType: LoanType;
  amount: number;
  emiMonths: number;
  monthlyEmi: number;
  reason: string;
  status: LoanStatus;
  appliedOn: string;
  disbursedOn?: string;
  approvedBy?: string;
  remarks?: string;
  paidAmount: number;
}

const LOAN_TYPES: LoanType[] = [
  "Personal Loan",
  "Salary Advance",
  "Emergency Loan",
  "Education Loan",
  "Travel Advance",
];

const LOAN_DATA: LoanRequest[] = [
  {
    id: "LN-001",
    staffId: "STF-2001",
    staffName: "Vikram Sharma",
    department: "Administration",
    role: "Warden",
    loanType: "Personal Loan",
    amount: 50000,
    emiMonths: 10,
    monthlyEmi: 5250,
    reason: "Home renovation",
    status: "Disbursed",
    appliedOn: "01 Jun 2026",
    disbursedOn: "05 Jun 2026",
    approvedBy: "Hostel Director",
    remarks: "Approved with standard interest",
    paidAmount: 10500,
  },
  {
    id: "LN-002",
    staffId: "STF-2004",
    staffName: "Mohit Patel",
    department: "Maintenance",
    role: "Maintenance",
    loanType: "Salary Advance",
    amount: 15000,
    emiMonths: 3,
    monthlyEmi: 5100,
    reason: "Medical emergency in family",
    status: "Disbursed",
    appliedOn: "10 Jul 2026",
    disbursedOn: "12 Jul 2026",
    approvedBy: "Vikram Sharma",
    paidAmount: 0,
  },
  {
    id: "LN-003",
    staffId: "STF-2005",
    staffName: "Priya Verma",
    department: "Administration",
    role: "Support Staff",
    loanType: "Travel Advance",
    amount: 8000,
    emiMonths: 2,
    monthlyEmi: 4040,
    reason: "Official travel to Chandigarh office",
    status: "Approved",
    appliedOn: "18 Jul 2026",
    approvedBy: "Vikram Sharma",
    paidAmount: 0,
  },
  {
    id: "LN-004",
    staffId: "STF-2003",
    staffName: "Anjali Singh",
    department: "Operations",
    role: "Housekeeping",
    loanType: "Emergency Loan",
    amount: 25000,
    emiMonths: 6,
    monthlyEmi: 4375,
    reason: "Father's hospitalization",
    status: "Pending",
    appliedOn: "21 Jul 2026",
    paidAmount: 0,
  },
  {
    id: "LN-005",
    staffId: "STF-2006",
    staffName: "Deepak Singh",
    department: "Mess Operations",
    role: "Cook",
    loanType: "Personal Loan",
    amount: 30000,
    emiMonths: 12,
    monthlyEmi: 2675,
    reason: "Daughter's wedding expenses",
    status: "Rejected",
    appliedOn: "15 Jul 2026",
    approvedBy: "Vikram Sharma",
    remarks: "Existing loan not yet fully repaid",
    paidAmount: 0,
  },
  {
    id: "LN-006",
    staffId: "STF-2002",
    staffName: "Rajesh Kumar",
    department: "Security",
    role: "Security Guard",
    loanType: "Salary Advance",
    amount: 10000,
    emiMonths: 2,
    monthlyEmi: 5050,
    reason: "House rent payment",
    status: "Completed",
    appliedOn: "05 May 2026",
    disbursedOn: "07 May 2026",
    approvedBy: "Vikram Sharma",
    paidAmount: 10000,
  },
  {
    id: "LN-007",
    staffId: "STF-2001",
    staffName: "Vikram Sharma",
    department: "Administration",
    role: "Warden",
    loanType: "Education Loan",
    amount: 80000,
    emiMonths: 12,
    monthlyEmi: 7000,
    reason: "Child's college fee payment",
    status: "Pending",
    appliedOn: "21 Jul 2026",
    paidAmount: 0,
  },
];

const statusColors: Record<LoanStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Disbursed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Completed: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const statusIcons: Record<LoanStatus, React.ReactNode> = {
  Pending: <Clock size={14} />,
  Approved: <CheckCircle2 size={14} />,
  Rejected: <XCircle size={14} />,
  Disbursed: <ArrowUpRight size={14} />,
  Completed: <CheckCircle2 size={14} />,
  Cancelled: <Ban size={14} />,
};

const loanTypeColors: Record<LoanType, string> = {
  "Personal Loan": "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  "Salary Advance": "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  "Emergency Loan": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Education Loan": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Travel Advance": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

function formatCurrency(amount: number): string {
  return "₹" + amount.toLocaleString("en-IN");
}

function getLoanSummary(staffId: string) {
  const staffLoans = LOAN_DATA.filter((l) => l.staffId === staffId);
  const activeLoans = staffLoans.filter((l) => l.status === "Disbursed");
  const totalDisbursed = activeLoans.reduce((acc, l) => acc + l.amount, 0);
  const totalPaid = activeLoans.reduce((acc, l) => acc + l.paidAmount, 0);
  const totalPending = totalDisbursed - totalPaid;
  return {
    activeCount: activeLoans.length,
    totalDisbursed,
    totalPaid,
    totalPending,
    totalRequests: staffLoans.length,
  };
}

export default function LoanAdvancePage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<LoanStatus | "All">("All");
  const [typeFilter, setTypeFilter] = useState<LoanType | "All">("All");
  const [selectedLoan, setSelectedLoan] = useState<LoanRequest | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(STAFF[0].id);
  const [activeTab, setActiveTab] = useState<"requests" | "overview">("requests");

  const totalAmount = LOAN_DATA.reduce((acc, l) => acc + l.amount, 0);
  const pendingCount = LOAN_DATA.filter((l) => l.status === "Pending").length;
  const disbursedCount = LOAN_DATA.filter((l) => l.status === "Disbursed").length;
  const totalDisbursed = LOAN_DATA.filter((l) => l.status === "Disbursed" || l.status === "Completed")
    .reduce((acc, l) => acc + l.amount, 0);
  const totalRecovered = LOAN_DATA.reduce((acc, l) => acc + l.paidAmount, 0);

  const filteredLoans = useMemo(() => {
    return LOAN_DATA.filter((loan) => {
      const matchesQuery = `${loan.staffName} ${loan.staffId} ${loan.loanType} ${loan.department} ${loan.reason}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || loan.status === statusFilter;
      const matchesType = typeFilter === "All" || loan.loanType === typeFilter;
      return matchesQuery && matchesStatus && matchesType;
    });
  }, [query, statusFilter, typeFilter]);

  const openDetail = (loan: LoanRequest) => {
    setSelectedLoan(loan);
    setShowDetailModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR · Loan & Advance Management" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<FileText size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Requests"
          value={String(LOAN_DATA.length)}
          delta={formatCurrency(totalAmount)}
          deltaTone="neutral"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Pending"
          value={String(pendingCount)}
          delta="Awaiting approval"
          deltaTone="neutral"
        />
        <StatCard
          icon={<ArrowUpRight size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Disbursed"
          value={String(disbursedCount)}
          delta={formatCurrency(totalDisbursed)}
          deltaTone="up"
        />
        <StatCard
          icon={<TrendingUp size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Recovered"
          value={formatCurrency(totalRecovered)}
          delta="Total collected"
          deltaTone="up"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-100 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab("requests")}
            className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${
              activeTab === "requests"
                ? "border-gold text-gold dark:text-gold"
                : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Loan Requests
          </button>
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${
              activeTab === "overview"
                ? "border-gold text-gold dark:text-gold"
                : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Employee Overview
          </button>
        </div>
      </div>

      {activeTab === "requests" && (
        /* Loan Requests Table */
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">
                Loan & Advance Requests
              </h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                Showing {filteredLoans.length} of {LOAN_DATA.length} requests
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="relative">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search employee..."
                  className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
                />
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as LoanStatus | "All")}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Disbursed">Disbursed</option>
                <option value="Rejected">Rejected</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as LoanType | "All")}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              >
                <option value="All">All Types</option>
                {LOAN_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Employee</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">EMI</th>
                  <th className="px-4 py-3 font-semibold">Tenure</th>
                  <th className="px-4 py-3 font-semibold">Paid</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filteredLoans.map((loan) => (
                  <tr
                    key={loan.id}
                    className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {loan.staffName.split(" ").map((p) => p[0]).join("")}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{loan.staffName}</p>
                          <p className="text-[11px] text-slate-400">{loan.staffId} · {loan.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${loanTypeColors[loan.loanType]}`}>
                        {loan.loanType}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-slate-700 dark:text-slate-200">{formatCurrency(loan.amount)}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(loan.monthlyEmi)}/mo</td>
                    <td className="px-4 py-3">
                      <span className="text-slate-700 dark:text-slate-200">{loan.emiMonths} {loan.emiMonths === 1 ? "month" : "months"}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">{formatCurrency(loan.paidAmount)}</span>
                        {loan.amount > 0 && (
                          <span className="text-[10px] text-slate-400">
                            ({Math.round((loan.paidAmount / loan.amount) * 100)}%)
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[loan.status]}`}>
                        {statusIcons[loan.status]}
                        {loan.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openDetail(loan)}
                          className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                          title="View Details"
                        >
                          <Eye size={14} className="text-slate-500" />
                        </button>
                        {loan.status === "Pending" && (
                          <>
                            <button
                              className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition"
                              title="Approve"
                            >
                              <ThumbsUp size={14} className="text-emerald-600" />
                            </button>
                            <button
                              className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-700/30 dark:hover:bg-rose-900/20 transition"
                              title="Reject"
                            >
                              <ThumbsDown size={14} className="text-rose-600" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {!filteredLoans.length && (
                  <tr>
                    <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">
                      No loan or advance requests match the selected filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === "overview" && (
        /* Employee Loan Overview */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Employee Selector + Summary */}
          <section className="card p-5 lg:col-span-1">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <User size={16} className="text-gold" />
              Employee Loan Summary
            </h2>
            <div className="space-y-3">
              <select
                value={selectedStaff}
                onChange={(e) => setSelectedStaff(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              >
                {STAFF.map((staff) => (
                  <option key={staff.id} value={staff.id}>
                    {staff.name} ({staff.id})
                  </option>
                ))}
              </select>

              {(() => {
                const staff = STAFF.find((s) => s.id === selectedStaff);
                const summary = getLoanSummary(selectedStaff);
                return (
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30">
                      <span className="text-[13px] text-slate-700 dark:text-slate-200">Total Requests</span>
                      <span className="text-[13px] font-bold text-blue-600 dark:text-blue-400">{summary.totalRequests}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/30">
                      <span className="text-[13px] text-slate-700 dark:text-slate-200">Active Loans</span>
                      <span className="text-[13px] font-bold text-emerald-600 dark:text-emerald-400">{summary.activeCount}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30">
                      <span className="text-[13px] text-slate-700 dark:text-slate-200">Total Disbursed</span>
                      <span className="text-[13px] font-bold text-amber-600 dark:text-amber-400">{formatCurrency(summary.totalDisbursed)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30">
                      <span className="text-[13px] text-slate-700 dark:text-slate-200">Outstanding</span>
                      <span className="text-[13px] font-bold text-rose-600 dark:text-rose-400">{formatCurrency(summary.totalPending)}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-800/30">
                      <span className="text-[13px] text-slate-700 dark:text-slate-200">Total Paid</span>
                      <span className="text-[13px] font-bold text-slate-600 dark:text-slate-400">{formatCurrency(summary.totalPaid)}</span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </section>

          {/* All Employee Loan History */}
          <section className="card overflow-hidden lg:col-span-2">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">
                All Employee Loans
              </h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                Complete loan history across all employees
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-4 py-3 font-semibold">Employee</th>
                    <th className="px-4 py-3 font-semibold">Request ID</th>
                    <th className="px-4 py-3 font-semibold">Type</th>
                    <th className="px-4 py-3 font-semibold">Amount</th>
                    <th className="px-4 py-3 font-semibold">Paid</th>
                    <th className="px-4 py-3 font-semibold">Balance</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {LOAN_DATA.map((loan) => (
                    <tr
                      key={loan.id}
                      className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition cursor-pointer"
                      onClick={() => openDetail(loan)}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                            {loan.staffName.split(" ").map((p) => p[0]).join("")}
                          </span>
                          <span className="font-semibold text-slate-700 dark:text-slate-100">{loan.staffName}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{loan.id}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${loanTypeColors[loan.loanType]}`}>
                          {loan.loanType}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{formatCurrency(loan.amount)}</td>
                      <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(loan.paidAmount)}</td>
                      <td className="px-4 py-3">
                        <span className={`font-semibold ${loan.amount - loan.paidAmount > 0 ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                          {formatCurrency(loan.amount - loan.paidAmount)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[loan.status]}`}>
                          {statusIcons[loan.status]}
                          {loan.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* Loan Detail Modal */}
      {showDetailModal && selectedLoan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Loan Request Details</h3>
              <button
                onClick={() => setShowDetailModal(false)}
                className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
              >
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
                  {selectedLoan.staffName.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedLoan.staffName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedLoan.staffId} · {selectedLoan.role}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedLoan.status]}`}>
                  {statusIcons[selectedLoan.status]}
                  {selectedLoan.status}
                </span>
              </div>

              <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/30 text-center">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide">Loan Amount</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatCurrency(selectedLoan.amount)}
                </p>
                <div className="flex items-center justify-center gap-4 mt-2 text-[12px] text-slate-500">
                  <span>EMI: {formatCurrency(selectedLoan.monthlyEmi)}/mo</span>
                  <span className="text-slate-300 dark:text-navy-600">|</span>
                  <span>{selectedLoan.emiMonths} {selectedLoan.emiMonths === 1 ? "month" : "months"}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Loan Type" value={selectedLoan.loanType} />
                <ProfileField label="Department" value={selectedLoan.department} />
                <ProfileField label="Applied On" value={selectedLoan.appliedOn} />
                <ProfileField label="Paid Amount" value={formatCurrency(selectedLoan.paidAmount)} />
              </div>

              {selectedLoan.disbursedOn && (
                <ProfileField label="Disbursed On" value={selectedLoan.disbursedOn} />
              )}

              <div className="pt-2">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Reason</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">
                  {selectedLoan.reason}
                </p>
              </div>

              {selectedLoan.approvedBy && (
                <ProfileField label="Approved By" value={selectedLoan.approvedBy} />
              )}

              {selectedLoan.remarks && (
                <div className="pt-2">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Remarks</p>
                  <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">
                    {selectedLoan.remarks}
                  </p>
                </div>
              )}

              {selectedLoan.status === "Pending" && (
                <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  <button className="flex-1 flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                    <ThumbsUp size={16} />
                    Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 border border-rose-200 text-rose-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-50 dark:border-rose-700/30 dark:hover:bg-rose-900/20 transition">
                    <ThumbsDown size={16} />
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
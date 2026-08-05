"use client";

import { useMemo, useState } from "react";
import {
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  FileText,
  User,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Ban,
  Calendar,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type ApprovalStatus = "Pending" | "Approved" | "Rejected" | "Partially Approved";

interface PayrollApproval {
  id: string;
  batchId: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  grossPay: number;
  deductions: number;
  netPay: number;
  payPeriod: string;
  submittedBy: string;
  submittedOn: string;
  approvedBy?: string;
  approvedOn?: string;
  status: ApprovalStatus;
  remarks?: string;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function generateApprovals(month: number, year: number): PayrollApproval[] {
  const monthName = MONTHS[month - 1];
  return STAFF.map((staff, idx) => {
    const base = idx === 0 ? 45000 : idx === 1 ? 18000 : idx === 2 ? 15000 : idx === 3 ? 22000 : idx === 4 ? 16000 : 20000;
    const hra = Math.round(base * 0.2);
    const allowances = Math.round(base * 0.15);
    const pf = Math.round(base * 0.12);
    const tax = base > 20000 ? Math.round(base * 0.05) : 0;
    const deductions = pf + tax;
    const grossPay = base + hra + allowances;
    const netPay = grossPay - deductions;

    const statuses: ApprovalStatus[] = ["Approved", "Approved", "Pending", "Approved", "Pending", "Approved"];

    return {
      id: `PAY-${String(idx + 1).padStart(3, "0")}`,
      batchId: `BATCH-${monthName.slice(0, 3)}${year}`,
      staffId: staff.id,
      staffName: staff.name,
      role: staff.role,
      department: staff.department,
      grossPay,
      deductions,
      netPay,
      payPeriod: `${monthName} ${year}`,
      submittedBy: "HR Manager",
      submittedOn: `25 ${monthName.slice(0, 3)} ${year}`,
      approvedBy: statuses[idx] === "Approved" ? "Finance Manager" : undefined,
      approvedOn: statuses[idx] === "Approved" ? `28 ${monthName.slice(0, 3)} ${year}` : undefined,
      status: statuses[idx],
      remarks: statuses[idx] === "Approved" ? "All checks passed" : statuses[idx] === "Pending" ? "Awaiting finance review" : undefined,
    };
  });
}

function formatCurrency(amount: number): string {
  return "\u20B9" + amount.toLocaleString("en-IN");
}

const statusColors: Record<ApprovalStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Partially Approved": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

const statusIcons: Record<ApprovalStatus, React.ReactNode> = {
  Pending: <Clock size={14} />,
  Approved: <CheckCircle2 size={14} />,
  Rejected: <XCircle size={14} />,
  "Partially Approved": <AlertTriangle size={14} />,
};

export default function PayrollApprovalPage() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ApprovalStatus | "All">("All");
  const [selectedApproval, setSelectedApproval] = useState<PayrollApproval | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"pending" | "all">("pending");

  const approvals = useMemo(() => generateApprovals(selectedMonth, selectedYear), [selectedMonth, selectedYear]);

  const pendingCount = approvals.filter((a) => a.status === "Pending").length;
  const approvedCount = approvals.filter((a) => a.status === "Approved").length;
  const rejectedCount = approvals.filter((a) => a.status === "Rejected").length;
  const pendingAmount = approvals.filter((a) => a.status === "Pending").reduce((acc, a) => acc + a.netPay, 0);

  const filteredApprovals = useMemo(() => {
    return approvals.filter((a) => {
      const matchesQuery = `${a.staffName} ${a.staffId} ${a.role} ${a.department}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      const matchesTab = activeTab === "all" || a.status === "Pending";
      return matchesQuery && matchesStatus && matchesTab;
    });
  }, [approvals, query, statusFilter, activeTab]);

  const openDetail = (a: PayrollApproval) => {
    setSelectedApproval(a);
    setShowDetailModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore &middot; HR &middot; Payroll Approval" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<FileText size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Batches"
          value={String(approvals.length)}
          delta={`${MONTHS[selectedMonth - 1]} ${selectedYear}`}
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
          icon={<CheckCircle2 size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Approved"
          value={String(approvedCount)}
          delta="Ready for payment"
          deltaTone="up"
        />
        <StatCard
          icon={<DollarSign size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Pending Amount"
          value={formatCurrency(pendingAmount)}
          delta="Awaiting clearance"
          deltaTone="neutral"
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-100 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${
              activeTab === "pending"
                ? "border-gold text-gold dark:text-gold"
                : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            Pending Approval
            {pendingCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 text-[10px] font-bold">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2.5 text-[12px] font-medium border-b-2 transition-colors ${
              activeTab === "all"
                ? "border-gold text-gold dark:text-gold"
                : "border-transparent text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            All Records
          </button>
        </div>
      </div>

      {/* Filters */}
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
          <div className="flex items-center gap-2 sm:ml-auto">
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
              onChange={(e) => setStatusFilter(e.target.value as ApprovalStatus | "All")}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Partially Approved">Partially Approved</option>
            </select>
          </div>
        </div>
      </section>

      {/* Approval Table */}
      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Batch</th>
                <th className="px-4 py-3 font-semibold">Gross Pay</th>
                <th className="px-4 py-3 font-semibold">Deductions</th>
                <th className="px-4 py-3 font-semibold">Net Pay</th>
                <th className="px-4 py-3 font-semibold">Submitted</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredApprovals.map((a) => (
                <tr
                  key={a.id}
                  className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {a.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{a.staffName}</p>
                        <p className="text-[11px] text-slate-400">{a.staffId} &middot; {a.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{a.batchId}</td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(a.grossPay)}</td>
                  <td className="px-4 py-3 text-rose-600 dark:text-rose-400">{formatCurrency(a.deductions)}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-slate-800 dark:text-white">{formatCurrency(a.netPay)}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">
                    <p>{a.submittedOn}</p>
                    <p className="text-[11px]">{a.submittedBy}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[a.status]}`}>
                      {statusIcons[a.status]}
                      {a.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => openDetail(a)}
                        className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
                        title="View Details"
                      >
                        <Eye size={14} className="text-slate-500" />
                      </button>
                      {a.status === "Pending" && (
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
              {!filteredApprovals.length && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">
                    No payroll approval entries match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Approval Detail Modal */}
      {showDetailModal && selectedApproval && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Payroll Approval Details</h3>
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
                  {selectedApproval.staffName.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedApproval.staffName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedApproval.staffId} &middot; {selectedApproval.role}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedApproval.status]}`}>
                  {statusIcons[selectedApproval.status]}
                  {selectedApproval.status}
                </span>
              </div>

              <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/30 text-center">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide">Net Pay</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                  {formatCurrency(selectedApproval.netPay)}
                </p>
                <p className="text-[12px] text-slate-500 mt-1">{selectedApproval.payPeriod}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Gross Pay" value={formatCurrency(selectedApproval.grossPay)} />
                <ProfileField label="Deductions" value={formatCurrency(selectedApproval.deductions)} />
                <ProfileField label="Batch ID" value={selectedApproval.batchId} />
                <ProfileField label="Department" value={selectedApproval.department} />
                <ProfileField label="Submitted By" value={selectedApproval.submittedBy} />
                <ProfileField label="Submitted On" value={selectedApproval.submittedOn} />
              </div>

              {selectedApproval.approvedBy && (
                <ProfileField label="Approved By" value={`${selectedApproval.approvedBy} on ${selectedApproval.approvedOn}`} />
              )}

              {selectedApproval.remarks && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Remarks</p>
                  <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">
                    {selectedApproval.remarks}
                  </p>
                </div>
              )}

              {selectedApproval.status === "Pending" && (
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


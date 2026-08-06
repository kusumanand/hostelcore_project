"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Banknote,
  IndianRupee,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowDownLeft,
  ShieldCheck,
  FileWarning,
  Building2,
  Wallet,
  Filter,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type RefundStatus = "Requested" | "Approved" | "Processing" | "Completed" | "Rejected";
type RefundType = "Security Deposit" | "Fee Excess" | "Course Withdrawal" | "Duplicate Payment";

interface RefundRequest {
  id: string;
  residentName: string;
  residentId: string;
  room: string;
  type: RefundType;
  amount: number;
  reason: string;
  requestedOn: string;
  processedOn: string | null;
  status: RefundStatus;
  method: string;
}

const REFUNDS: RefundRequest[] = [
  { id: "RF-001", residentName: "Vikram Joshi", residentId: "RST-1005", room: "B-206", type: "Security Deposit", amount: 10000, reason: "Course withdrawal - vacated on 15 Mar", requestedOn: "18 Mar 2026", processedOn: null, status: "Requested", method: "Bank Transfer" },
  { id: "RF-002", residentName: "Neha Gupta", residentId: "RST-1006", room: "C-105", type: "Fee Excess", amount: 2500, reason: "Excess fee paid for mess plan", requestedOn: "12 Mar 2026", processedOn: null, status: "Approved", method: "UPI" },
  { id: "RF-003", residentName: "Rohit Kumar", residentId: "RST-1007", room: "A-205", type: "Duplicate Payment", amount: 32000, reason: "Double payment made for hostel fee", requestedOn: "10 Mar 2026", processedOn: "14 Mar 2026", status: "Processing", method: "Bank Transfer" },
  { id: "RF-004", residentName: "Priya Singh", residentId: "RST-1004", room: "A-110", type: "Security Deposit", amount: 10000, reason: "Vacated room on 28 Feb", requestedOn: "02 Mar 2026", processedOn: "20 Mar 2026", status: "Completed", method: "Bank Transfer" },
  { id: "RF-005", residentName: "Amit Sharma", residentId: "RST-1001", room: "A-101", type: "Course Withdrawal", amount: 45000, reason: "Dropped out mid-semester", requestedOn: "25 Feb 2026", processedOn: null, status: "Rejected", method: "Cheque" },
  { id: "RF-006", residentName: "Sneha Patel", residentId: "RST-1002", room: "B-204", type: "Fee Excess", amount: 1800, reason: "Laundry fee refund", requestedOn: "05 Mar 2026", processedOn: null, status: "Requested", method: "UPI" },
];

function fmt(v: number): string {
  return "\u20B9" + v.toLocaleString("en-IN");
}

const statusStyle: Record<RefundStatus, string> = {
  Requested: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Processing: "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function RefundManagementPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<RefundStatus | "All">("All");
  const [type, setType] = useState<RefundType | "All">("All");
  const [showAction, setShowAction] = useState(false);
  const [activeRefund, setActiveRefund] = useState<RefundRequest | null>(null);
  const [actionType, setActionType] = useState<"approve" | "reject">("approve");
  const [refunds, setRefunds] = useState<RefundRequest[]>(REFUNDS);

  const totalRequested = useMemo(() => refunds.filter(r => r.status === "Requested" || r.status === "Approved" || r.status === "Processing").reduce((s, r) => s + r.amount, 0), [refunds]);
  const totalCompleted = useMemo(() => refunds.filter(r => r.status === "Completed").reduce((s, r) => s + r.amount, 0), [refunds]);
  const pendingCount = useMemo(() => refunds.filter(r => r.status === "Requested").length, [refunds]);
  const rejectedCount = useMemo(() => refunds.filter(r => r.status === "Rejected").length, [refunds]);

  const filtered = useMemo(() => refunds.filter(r => {
    const m = (r.residentName + " " + r.residentId + " " + r.type + " " + r.reason).toLowerCase().includes(q.toLowerCase());
    const s = status === "All" || r.status === status;
    const t = type === "All" || r.type === type;
    return m && s && t;
  }), [q, status, type, refunds]);

  const handleApprove = () => {
    if (!activeRefund) return;
    setRefunds(prev => prev.map(r => r.id === activeRefund.id ? { ...r, status: "Approved", processedOn: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) } : r));
    setShowAction(false);
    setActiveRefund(null);
  };

  const handleReject = () => {
    if (!activeRefund) return;
    setRefunds(prev => prev.map(r => r.id === activeRefund.id ? { ...r, status: "Rejected", processedOn: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) } : r));
    setShowAction(false);
    setActiveRefund(null);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance · Refund Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Banknote size={18} />} iconColor="#15803D" iconBg="#DCFCE7" label="Refunds In Pipeline" value={fmt(totalRequested)} delta="Requested + processing" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Completed" value={fmt(totalCompleted)} delta="Total refunded" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="New Requests" value={String(pendingCount)} delta="Needs approval" deltaTone="neutral" />
        <StatCard icon={<FileWarning size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Rejected" value={String(rejectedCount)} delta="Not approved" deltaTone="down" />
      </div>

      <section className="card p-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center">
          <label className="relative flex-1 max-w-xs">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search resident or reason..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={status} onChange={e => setStatus(e.target.value as RefundStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="Requested">Requested</option>
            <option value="Approved">Approved</option>
            <option value="Processing">Processing</option>
            <option value="Completed">Completed</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select value={type} onChange={e => setType(e.target.value as RefundType | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Types</option>
            <option value="Security Deposit">Security Deposit</option>
            <option value="Fee Excess">Fee Excess</option>
            <option value="Course Withdrawal">Course Withdrawal</option>
            <option value="Duplicate Payment">Duplicate Payment</option>
          </select>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-slate-500 dark:text-slate-400 ml-auto">
            <Filter size={14} /> {filtered.length} of {REFUNDS.length} requests
          </span>
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Refund Requests</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Manage resident refund approvals and processing</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Refund ID</th>
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Requested On</th>
                <th className="px-4 py-3 font-semibold">Method</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(r => (
                <tr key={r.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{r.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {r.residentName.split(" ").map(x => x[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{r.residentName}</p>
                        <p className="text-[11px] text-slate-400">{r.residentId} - {r.room}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                      {r.type === "Security Deposit" ? <Building2 size={13} className="text-gold" /> : r.type === "Fee Excess" ? <Wallet size={13} className="text-gold" /> : <ShieldCheck size={13} className="text-gold" />}{r.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-emerald-600 dark:text-emerald-400">{fmt(r.amount)}</td>
                  <td className="px-4 py-3 max-w-[220px] truncate text-slate-500 dark:text-slate-400" title={r.reason}>{r.reason}</td>
                  <td className="px-4 py-3">{r.requestedOn}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200">
                      <IndianRupee size={12} className="text-slate-400" />{r.method}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[r.status]}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    {(r.status === "Requested" || r.status === "Approved") && (
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => { setActionType("approve"); setActiveRefund(r); setShowAction(true); }} className="flex items-center gap-1 rounded-lg border border-emerald-200 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-900/30 transition">
                          <ArrowDownLeft size={13} /> Approve
                        </button>
                        <button onClick={() => { setActionType("reject"); setActiveRefund(r); setShowAction(true); }} className="flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 dark:hover:bg-rose-900/30 transition">
                          <XCircle size={13} /> Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={9} className="px-4 py-10 text-center text-sm text-slate-400">No refund requests match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Action Modal */}
      {showAction && activeRefund && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{actionType === "approve" ? "Approve Refund Request" : "Reject Refund Request"}</h3>
              <button onClick={() => setShowAction(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{activeRefund.residentName.split(" ").map(p => p[0]).join("")}</span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{activeRefund.residentName}</h4>
                  <p className="text-[12px] text-slate-500">{activeRefund.residentId} - {activeRefund.room}</p>
                </div>
                <span className={"ml-auto rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[activeRefund.status]}>{activeRefund.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Type</p>
                  <p className="text-[13px] font-semibold text-slate-800 dark:text-white mt-0.5">{activeRefund.type}</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Amount</p>
                  <p className="text-[14px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{fmt(activeRefund.amount)}</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-amber-50/50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-800/30">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold mb-1">Reason</p>
                <p className="text-[12px] text-slate-600 dark:text-slate-300">{activeRefund.reason}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Refund Method</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option>Bank Transfer</option>
                  <option>UPI</option>
                  <option>Cheque</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Remarks (optional)</label>
                <textarea rows={2} placeholder="Add approval notes..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                {actionType === "approve" ? (
                  <button onClick={handleApprove} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                    <CheckCircle2 size={16} className="inline mr-1" /> Confirm Approval
                  </button>
                ) : (
                  <button onClick={handleReject} className="flex-1 bg-rose-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-700 transition">
                    <XCircle size={16} className="inline mr-1" /> Confirm Rejection
                  </button>
                )}
                <button onClick={() => setShowAction(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


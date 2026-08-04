"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShieldCheck,
  IndianRupee,
  CheckCircle2,
  Clock,
  ArrowDownLeft,
  ArrowUpRight,
  XCircle,
  Building2,
  FileWarning,
  Wallet,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type DepositStatus = "Held" | "Refunded" | "Deducted" | "Pending Refund";

interface DepositEntry {
  id: string;
  residentName: string;
  residentId: string;
  room: string;
  depositType: string;
  amount: number;
  collectedOn: string;
  refundedOn: string | null;
  deductedAmount: number;
  status: DepositStatus;
}

const DEPOSITS: DepositEntry[] = [
  { id: "SD-001", residentName: "Amit Sharma", residentId: "RST-1001", room: "A-101", depositType: "Caution Deposit", amount: 10000, collectedOn: "15 Jan 2026", refundedOn: null, deductedAmount: 0, status: "Held" },
  { id: "SD-002", residentName: "Sneha Patel", residentId: "RST-1002", room: "B-204", depositType: "Electricity Deposit", amount: 5000, collectedOn: "12 Jan 2026", refundedOn: null, deductedAmount: 0, status: "Held" },
  { id: "SD-003", residentName: "Rahul Verma", residentId: "RST-1003", room: "C-302", depositType: "Caution Deposit", amount: 10000, collectedOn: "10 Jan 2026", refundedOn: "18 Mar 2026", deductedAmount: 500, status: "Refunded" },
  { id: "SD-004", residentName: "Priya Singh", residentId: "RST-1004", room: "A-110", depositType: "Electricity Deposit", amount: 5000, collectedOn: "08 Jan 2026", refundedOn: null, deductedAmount: 0, status: "Held" },
  { id: "SD-005", residentName: "Vikram Joshi", residentId: "RST-1005", room: "B-206", depositType: "Caution Deposit", amount: 10000, collectedOn: "05 Jan 2026", refundedOn: null, deductedAmount: 0, status: "Pending Refund" },
  { id: "SD-006", residentName: "Neha Gupta", residentId: "RST-1006", room: "C-105", depositType: "Electricity Deposit", amount: 5000, collectedOn: "03 Jan 2026", refundedOn: "10 Mar 2026", deductedAmount: 0, status: "Refunded" },
  { id: "SD-007", residentName: "Rohit Kumar", residentId: "RST-1007", room: "A-205", depositType: "Caution Deposit", amount: 10000, collectedOn: "09 Jan 2026", refundedOn: null, deductedAmount: 2000, status: "Deducted" },
  { id: "SD-008", residentName: "Anjali Singh", residentId: "RST-1008", room: "B-101", depositType: "Electricity Deposit", amount: 5000, collectedOn: "11 Jan 2026", refundedOn: null, deductedAmount: 0, status: "Pending Refund" },
];

function fmt(v: number): string {
  return "\u20B9" + v.toLocaleString("en-IN");
}

const statusStyle: Record<DepositStatus, string> = {
  Held: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Refunded: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Deducted: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Pending Refund": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

export default function SecurityDepositPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<DepositStatus | "All">("All");
  const [showRefund, setShowRefund] = useState(false);
  const [refundTarget, setRefundTarget] = useState<DepositEntry | null>(null);
  const [refundAmount, setRefundAmount] = useState("");

  const totalHeld = useMemo(() => DEPOSITS.filter(d => d.status === "Held").reduce((s, d) => s + d.amount, 0), []);
  const totalRefunded = useMemo(() => DEPOSITS.filter(d => d.status === "Refunded").reduce((s, d) => s + (d.amount - d.deductedAmount), 0), []);
  const totalDeducted = useMemo(() => DEPOSITS.reduce((s, d) => s + d.deductedAmount, 0), []);
  const pendingRefunds = useMemo(() => DEPOSITS.filter(d => d.status === "Pending Refund").length, []);

  const filtered = useMemo(() => DEPOSITS.filter(d => {
    const m = (d.residentName + " " + d.residentId + " " + d.room + " " + d.depositType).toLowerCase().includes(q.toLowerCase());
    const s = status === "All" || d.status === status;
    return m && s;
  }), [q, status]);

  const handleRefund = () => {
    if (!refundTarget) return;
    setShowRefund(false);
    setRefundAmount("");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance · Security Deposit" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ShieldCheck size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Deposits Held" value={fmt(totalHeld)} delta="Active deposits" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Refunded" value={fmt(totalRefunded)} delta="Total returned" deltaTone="up" />
        <StatCard icon={<FileWarning size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Deductions" value={fmt(totalDeducted)} delta="Claims against deposits" deltaTone="down" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending Refunds" value={String(pendingRefunds)} delta="Needs processing" deltaTone="neutral" />
      </div>

      <section className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <label className="relative flex-1 max-w-xs">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search resident or deposit type..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={status} onChange={e => setStatus(e.target.value as DepositStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="Held">Held</option>
            <option value="Refunded">Refunded</option>
            <option value="Deducted">Deducted</option>
            <option value="Pending Refund">Pending Refund</option>
          </select>
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Security Deposit Records</h2>
          <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filtered.length} of {DEPOSITS.length} deposits</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Deposit ID</th>
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Collected On</th>
                <th className="px-4 py-3 font-semibold">Deductions</th>
                <th className="px-4 py-3 font-semibold">Refunded On</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(d => (
                <tr key={d.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{d.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {d.residentName.split(" ").map(x => x[0]).join("")}
                      </span>
                      <div>
                        <p className="font-semibold text-slate-700 dark:text-slate-100">{d.residentName}</p>
                        <p className="text-[11px] text-slate-400">{d.residentId} - {d.room}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-200">
                      {d.depositType === "Caution Deposit" ? <Building2 size={13} className="text-gold" /> : <Wallet size={13} className="text-gold" />}{d.depositType}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(d.amount)}</td>
                  <td className="px-4 py-3">{d.collectedOn}</td>
                  <td className="px-4 py-3">
                    {d.deductedAmount > 0 ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400"><ArrowUpRight size={12} /> {fmt(d.deductedAmount)}</span>
                    ) : <span className="text-slate-400">—</span>}
                  </td>
                  <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{d.refundedOn || <span className="text-slate-400">—</span>}</td>
                  <td className="px-4 py-3">
                    <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[d.status]}>{d.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    {(d.status === "Held" || d.status === "Pending Refund") && (
                      <button onClick={() => { setRefundTarget(d); setRefundAmount(String(d.amount - d.deductedAmount)); setShowRefund(true); }} className="flex items-center gap-1.5 rounded-lg border border-emerald-200 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-900/30 transition">
                        <ArrowDownLeft size={13} /> Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={9} className="px-4 py-10 text-center text-sm text-slate-400">No deposit records match your filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Refund Modal */}
      {showRefund && refundTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Process Deposit Refund</h3>
              <button onClick={() => setShowRefund(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{refundTarget.residentName.split(" ").map(p => p[0]).join("")}</span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{refundTarget.residentName}</h4>
                  <p className="text-[12px] text-slate-500">{refundTarget.residentId} - {refundTarget.room}</p>
                </div>
                <span className={"ml-auto rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[refundTarget.status]}>{refundTarget.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Deposit</p>
                  <p className="text-[15px] font-bold text-slate-800 dark:text-white mt-0.5">{fmt(refundTarget.amount)}</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Deductions</p>
                  <p className="text-[15px] font-bold text-rose-600 dark:text-rose-400 mt-0.5">{fmt(refundTarget.deductedAmount)}</p>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Refund Amount (Rs)</label>
                <input type="number" value={refundAmount} onChange={e => setRefundAmount(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Deduction Reason (if any)</label>
                <textarea rows={2} placeholder="e.g. Room damage, unpaid dues..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleRefund} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <ArrowDownLeft size={16} className="inline mr-1" /> Process Refund
                </button>
                <button onClick={() => setShowRefund(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        Security Deposit | Part of HostelCore Finance Module
      </div>
    </main>
  );
}


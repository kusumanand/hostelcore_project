"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  CalendarDays,
  CheckCircle2,
  Clock,
  IndianRupee,
  Plus,
  Search,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type PlanStatus = "Active" | "Completed" | "Overdue" | "Paused";
type InstallmentStatus = "Paid" | "Pending" | "Upcoming";

interface InstallmentPlan {
  id: string;
  residentName: string;
  residentId: string;
  room: string;
  totalAmount: number;
  installments: number;
  paidInstallments: number;
  startDate: string;
  nextDue: string;
  status: PlanStatus;
}

interface InstallmentRow {
  id: string;
  residentName: string;
  residentId: string;
  planId: string;
  dueDate: string;
  amount: number;
  paidOn: string | null;
  status: InstallmentStatus;
}

const PLANS: InstallmentPlan[] = [
  { id: "PLN-001", residentName: "Amit Sharma", residentId: "RST-1001", room: "A-101", totalAmount: 95000, installments: 4, paidInstallments: 2, startDate: "10 Jan 2026", nextDue: "10 Apr 2026", status: "Active" },
  { id: "PLN-002", residentName: "Sneha Patel", residentId: "RST-1002", room: "B-204", totalAmount: 65000, installments: 3, paidInstallments: 3, startDate: "05 Jan 2026", nextDue: "—", status: "Completed" },
  { id: "PLN-003", residentName: "Rahul Verma", residentId: "RST-1003", room: "C-302", totalAmount: 75000, installments: 4, paidInstallments: 1, startDate: "12 Jan 2026", nextDue: "12 Mar 2026", status: "Overdue" },
  { id: "PLN-004", residentName: "Priya Singh", residentId: "RST-1004", room: "A-110", totalAmount: 60000, installments: 3, paidInstallments: 2, startDate: "08 Jan 2026", nextDue: "08 Apr 2026", status: "Active" },
  { id: "PLN-005", residentName: "Vikram Joshi", residentId: "RST-1005", room: "B-206", totalAmount: 70000, installments: 4, paidInstallments: 0, startDate: "15 Jan 2026", nextDue: "15 Feb 2026", status: "Paused" },
  { id: "PLN-006", residentName: "Neha Gupta", residentId: "RST-1006", room: "C-105", totalAmount: 55000, installments: 2, paidInstallments: 2, startDate: "03 Jan 2026", nextDue: "—", status: "Completed" },
  { id: "PLN-007", residentName: "Rohit Kumar", residentId: "RST-1007", room: "A-205", totalAmount: 80000, installments: 4, paidInstallments: 3, startDate: "09 Jan 2026", nextDue: "09 Apr 2026", status: "Active" },
  { id: "PLN-008", residentName: "Anjali Singh", residentId: "RST-1008", room: "B-101", totalAmount: 62000, installments: 3, paidInstallments: 1, startDate: "11 Jan 2026", nextDue: "11 Mar 2026", status: "Overdue" },
];

const INSTALLMENTS: InstallmentRow[] = [
  { id: "INS-1001", residentName: "Amit Sharma", residentId: "RST-1001", planId: "PLN-001", dueDate: "10 Jan 2026", amount: 23750, paidOn: "10 Jan 2026", status: "Paid" },
  { id: "INS-1002", residentName: "Amit Sharma", residentId: "RST-1001", planId: "PLN-001", dueDate: "10 Feb 2026", amount: 23750, paidOn: "09 Feb 2026", status: "Paid" },
  { id: "INS-1003", residentName: "Amit Sharma", residentId: "RST-1001", planId: "PLN-001", dueDate: "10 Mar 2026", amount: 23750, paidOn: null, status: "Pending" },
  { id: "INS-1004", residentName: "Amit Sharma", residentId: "RST-1001", planId: "PLN-001", dueDate: "10 Apr 2026", amount: 23750, paidOn: null, status: "Upcoming" },
  { id: "INS-2001", residentName: "Rahul Verma", residentId: "RST-1003", planId: "PLN-003", dueDate: "12 Jan 2026", amount: 18750, paidOn: "12 Jan 2026", status: "Paid" },
  { id: "INS-2002", residentName: "Rahul Verma", residentId: "RST-1003", planId: "PLN-003", dueDate: "12 Feb 2026", amount: 18750, paidOn: null, status: "Pending" },
  { id: "INS-2003", residentName: "Rahul Verma", residentId: "RST-1003", planId: "PLN-003", dueDate: "12 Mar 2026", amount: 18750, paidOn: null, status: "Pending" },
  { id: "INS-2004", residentName: "Rahul Verma", residentId: "RST-1003", planId: "PLN-003", dueDate: "12 Apr 2026", amount: 18750, paidOn: null, status: "Upcoming" },
  { id: "INS-3001", residentName: "Priya Singh", residentId: "RST-1004", planId: "PLN-004", dueDate: "08 Jan 2026", amount: 20000, paidOn: "08 Jan 2026", status: "Paid" },
  { id: "INS-3002", residentName: "Priya Singh", residentId: "RST-1004", planId: "PLN-004", dueDate: "08 Feb 2026", amount: 20000, paidOn: "10 Feb 2026", status: "Paid" },
  { id: "INS-3003", residentName: "Priya Singh", residentId: "RST-1004", planId: "PLN-004", dueDate: "08 Mar 2026", amount: 20000, paidOn: null, status: "Pending" },
  { id: "INS-4001", residentName: "Anjali Singh", residentId: "RST-1008", planId: "PLN-008", dueDate: "11 Jan 2026", amount: 20667, paidOn: "11 Jan 2026", status: "Paid" },
  { id: "INS-4002", residentName: "Anjali Singh", residentId: "RST-1008", planId: "PLN-008", dueDate: "11 Feb 2026", amount: 20667, paidOn: null, status: "Pending" },
  { id: "INS-4003", residentName: "Anjali Singh", residentId: "RST-1008", planId: "PLN-008", dueDate: "11 Mar 2026", amount: 20666, paidOn: null, status: "Upcoming" },
];

const RESIDENTS = [
  { id: "RST-1001", name: "Amit Sharma", room: "A-101" },
  { id: "RST-1002", name: "Sneha Patel", room: "B-204" },
  { id: "RST-1003", name: "Rahul Verma", room: "C-302" },
  { id: "RST-1004", name: "Priya Singh", room: "A-110" },
  { id: "RST-1005", name: "Vikram Joshi", room: "B-206" },
  { id: "RST-1006", name: "Neha Gupta", room: "C-105" },
  { id: "RST-1007", name: "Rohit Kumar", room: "A-205" },
  { id: "RST-1008", name: "Anjali Singh", room: "B-101" },
];

function fmt(v: number): string {
  return "\u20B9" + v.toLocaleString("en-IN");
}

const planStatusStyle: Record<PlanStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Completed: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Paused: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
};

const installmentStatusStyle: Record<InstallmentStatus, string> = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Upcoming: "bg-slate-50 text-slate-600 dark:bg-navy-700/50 dark:text-slate-300",
};

export default function InstallmentsPage() {
  const [tab, setTab] = useState<"plans" | "schedule">("plans");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<PlanStatus | "All">("All");
  const [showCreate, setShowCreate] = useState(false);
  const [newPlan, setNewPlan] = useState({ residentId: "", totalAmount: "", installments: "4", startDate: "" });

  const totalPlanned = useMemo(() => PLANS.reduce((s, p) => s + p.totalAmount, 0), []);
  const totalCollected = useMemo(() => INSTALLMENTS.filter(i => i.status === "Paid").reduce((s, i) => s + i.amount, 0), []);
  const totalPending = useMemo(() => INSTALLMENTS.filter(i => i.status === "Pending").reduce((s, i) => s + i.amount, 0), []);
  const overduePlans = useMemo(() => PLANS.filter(p => p.status === "Overdue").length, []);

  const filteredPlans = useMemo(() => PLANS.filter(p => {
    const m = (p.residentName + " " + p.residentId + " " + p.room).toLowerCase().includes(q.toLowerCase());
    const s = status === "All" || p.status === status;
    return m && s;
  }), [q, status]);

  const filteredInst = useMemo(() => INSTALLMENTS.filter(i =>
    (i.residentName + " " + i.residentId + " " + i.planId).toLowerCase().includes(q.toLowerCase())
  ), [q]);

  const handleCreatePlan = () => {
    if (!newPlan.residentId || !newPlan.totalAmount) return;
    const resident = RESIDENTS.find(r => r.id === newPlan.residentId);
    const id = "PLN-" + String(PLANS.length + 1).padStart(3, "0");
    const amount = parseInt(newPlan.totalAmount) || 0;
    const count = parseInt(newPlan.installments) || 4;
    PLANS.push({
      id, residentName: resident?.name || "Unknown", residentId: resident?.id || "", room: resident?.room || "",
      totalAmount: amount, installments: count, paidInstallments: 0,
      startDate: newPlan.startDate || new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      nextDue: newPlan.startDate || new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Active",
    });
    setShowCreate(false);
    setNewPlan({ residentId: "", totalAmount: "", installments: "4", startDate: "" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance · Fee Installments" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Planned" value={fmt(totalPlanned)} delta="Across all plans" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Collected" value={fmt(totalCollected)} delta="Via installments" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Pending" value={fmt(totalPending)} delta="Due now" deltaTone="down" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Overdue Plans" value={String(overduePlans)} delta="Needs follow-up" deltaTone="down" />
      </div>

      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button onClick={() => setTab("plans")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "plans" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <Calendar size={16} /> Installment Plans
          </button>
          <button onClick={() => setTab("schedule")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "schedule" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <CalendarDays size={16} /> Payment Schedule
          </button>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <label className="relative flex-1 max-w-xs">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search resident or plan..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          {tab === "plans" && (
            <select value={status} onChange={e => setStatus(e.target.value as PlanStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
              <option value="Paused">Paused</option>
            </select>
          )}
          <button onClick={() => setShowCreate(true)} className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
            <Plus size={16} /> Create Plan
          </button>
        </div>
      </div>

      {tab === "plans" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Installment Plans</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filteredPlans.length} of {PLANS.length} plans</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Plan</th>
                  <th className="px-4 py-3 font-semibold">Resident</th>
                  <th className="px-4 py-3 font-semibold">Total Amount</th>
                  <th className="px-4 py-3 font-semibold">Installments</th>
                  <th className="px-4 py-3 font-semibold">Progress</th>
                  <th className="px-4 py-3 font-semibold">Next Due</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filteredPlans.map(p => {
                  const pct = Math.round((p.paidInstallments / p.installments) * 100);
                  return (
                    <tr key={p.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{p.id}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                            {p.residentName.split(" ").map(x => x[0]).join("")}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-700 dark:text-slate-100">{p.residentName}</p>
                            <p className="text-[11px] text-slate-400">{p.residentId} - {p.room}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(p.totalAmount)}</td>
                      <td className="px-4 py-3">{p.paidInstallments}/{p.installments}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden">
                            <div className="h-full rounded-full bg-emerald-500" style={{ width: pct + "%" }} />
                          </div>
                          <span className="text-[11px] text-slate-500">{pct}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">{p.nextDue}</td>
                      <td className="px-4 py-3">
                        <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + planStatusStyle[p.status]}>{p.status}</span>
                      </td>
                    </tr>
                  );
                })}
                {!filteredPlans.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No plans match your filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "schedule" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Installment Payment Schedule</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">All installments across active plans</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Installment</th>
                  <th className="px-4 py-3 font-semibold">Resident</th>
                  <th className="px-4 py-3 font-semibold">Plan</th>
                  <th className="px-4 py-3 font-semibold">Due Date</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Paid On</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filteredInst.map(i => (
                  <tr key={i.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{i.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-700 dark:text-slate-100">{i.residentName}</p>
                      <p className="text-[11px] text-slate-400">{i.residentId}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{i.planId}</td>
                    <td className="px-4 py-3">{i.dueDate}</td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(i.amount)}</td>
                    <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{i.paidOn || <span className="text-slate-400">—</span>}</td>
                    <td className="px-4 py-3">
                      <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + installmentStatusStyle[i.status]}>
                        {i.status === "Paid" ? <CheckCircle2 size={12} /> : i.status === "Pending" ? <Clock size={12} /> : <CalendarDays size={12} />}{i.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {!filteredInst.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No installments found.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Create Plan Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Installment Plan</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/30 flex items-start gap-3">
                <ShieldCheck size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 dark:text-slate-300">Create a fee installment plan so residents can pay their hostel fees in multiple scheduled installments.</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Resident</label>
                <select value={newPlan.residentId} onChange={e => setNewPlan({ ...newPlan, residentId: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="">Select resident...</option>
                  {RESIDENTS.map(r => <option key={r.id} value={r.id}>{r.name} ({r.room})</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Total Amount (Rs)</label>
                  <input type="number" value={newPlan.totalAmount} onChange={e => setNewPlan({ ...newPlan, totalAmount: e.target.value })} placeholder="e.g. 95000" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">No. of Installments</label>
                  <select value={newPlan.installments} onChange={e => setNewPlan({ ...newPlan, installments: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="6">6</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Start Date</label>
                <input type="date" value={newPlan.startDate} onChange={e => setNewPlan({ ...newPlan, startDate: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreatePlan} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Create Plan
                </button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


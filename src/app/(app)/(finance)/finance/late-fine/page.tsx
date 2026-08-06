"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ReceiptText,
  IndianRupee,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  XCircle,
  Percent,
  Calendar,
  Scale,
  FileWarning,
  Tag,
  Trash2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type FineStatus = "Unpaid" | "Paid" | "Waived";

interface LateFineEntry {
  id: string;
  residentName: string;
  residentId: string;
  room: string;
  feeType: string;
  dueDate: string;
  daysOverdue: number;
  fineAmount: number;
  status: FineStatus;
  paidOn: string | null;
}

interface FineRule {
  id: string;
  name: string;
  feeType: string;
  gracePeriod: number;
  rateType: "Flat" | "Percentage";
  rateValue: number;
  maxCap: number;
}

const FINES: LateFineEntry[] = [
  { id: "LF-001", residentName: "Rahul Verma", residentId: "RST-1003", room: "C-302", feeType: "Hostel Fee", dueDate: "10 Feb 2026", daysOverdue: 21, fineAmount: 1050, status: "Unpaid", paidOn: null },
  { id: "LF-002", residentName: "Anjali Singh", residentId: "RST-1008", room: "B-101", feeType: "Mess Fee", dueDate: "11 Feb 2026", daysOverdue: 18, fineAmount: 720, status: "Unpaid", paidOn: null },
  { id: "LF-003", residentName: "Vikram Joshi", residentId: "RST-1005", room: "B-206", feeType: "Hostel Fee", dueDate: "15 Jan 2026", daysOverdue: 45, fineAmount: 2250, status: "Waived", paidOn: null },
  { id: "LF-004", residentName: "Priya Singh", residentId: "RST-1004", room: "A-110", feeType: "Electricity", dueDate: "08 Feb 2026", daysOverdue: 5, fineAmount: 150, status: "Paid", paidOn: "16 Feb 2026" },
  { id: "LF-005", residentName: "Amit Sharma", residentId: "RST-1001", room: "A-101", feeType: "Hostel Fee", dueDate: "10 Jan 2026", daysOverdue: 8, fineAmount: 400, status: "Paid", paidOn: "20 Jan 2026" },
  { id: "LF-006", residentName: "Neha Gupta", residentId: "RST-1006", room: "C-105", feeType: "Mess Fee", dueDate: "03 Feb 2026", daysOverdue: 12, fineAmount: 480, status: "Unpaid", paidOn: null },
  { id: "LF-007", residentName: "Rohit Kumar", residentId: "RST-1007", room: "A-205", feeType: "Hostel Fee", dueDate: "09 Feb 2026", daysOverdue: 30, fineAmount: 1500, status: "Waived", paidOn: null },
];

const INITIAL_RULES: FineRule[] = [
  { id: "FR-01", name: "Hostel Fee Late Fine", feeType: "Hostel Fee", gracePeriod: 5, rateType: "Percentage", rateValue: 0.5, maxCap: 5000 },
  { id: "FR-02", name: "Mess Fee Late Fine", feeType: "Mess Fee", gracePeriod: 3, rateType: "Percentage", rateValue: 0.5, maxCap: 3000 },
  { id: "FR-03", name: "Electricity Late Fine", feeType: "Electricity", gracePeriod: 7, rateType: "Flat", rateValue: 50, maxCap: 500 },
  { id: "FR-04", name: "Caution Deposit Penalty", feeType: "Caution Deposit", gracePeriod: 10, rateType: "Flat", rateValue: 100, maxCap: 1000 },
];

function fmt(v: number): string {
  return "\u20B9" + v.toLocaleString("en-IN");
}

const statusStyle: Record<FineStatus, string> = {
  Unpaid: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Waived: "bg-slate-50 text-slate-600 dark:bg-navy-700/50 dark:text-slate-300",
};

export default function LateFinePage() {
  const [tab, setTab] = useState<"fines" | "rules">("fines");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<FineStatus | "All">("All");
  const [showRule, setShowRule] = useState(false);
  const [newRule, setNewRule] = useState({ name: "", feeType: "Hostel Fee", gracePeriod: "5", rateType: "Percentage", rateValue: "0.5", maxCap: "5000" });
  const [rules, setRules] = useState<FineRule[]>(INITIAL_RULES);

  const totalFines = useMemo(() => FINES.reduce((s, f) => s + f.fineAmount, 0), []);
  const collectedFines = useMemo(() => FINES.filter(f => f.status === "Paid").reduce((s, f) => s + f.fineAmount, 0), []);
  const unpaidCount = useMemo(() => FINES.filter(f => f.status === "Unpaid").length, []);
  const waivedCount = useMemo(() => FINES.filter(f => f.status === "Waived").length, []);

  const filtered = useMemo(() => FINES.filter(f => {
    const m = (f.residentName + " " + f.residentId + " " + f.feeType).toLowerCase().includes(q.toLowerCase());
    const s = status === "All" || f.status === status;
    return m && s;
  }), [q, status]);

  const handleCreateRule = () => {
    if (!newRule.name) return;
    const newId = "FR-" + String(rules.length + 1).padStart(2, "0");
    setRules(prev => [...prev, {
      id: newId,
      name: newRule.name,
      feeType: newRule.feeType,
      gracePeriod: Number(newRule.gracePeriod),
      rateType: newRule.rateType as "Flat" | "Percentage",
      rateValue: Number(newRule.rateValue),
      maxCap: Number(newRule.maxCap),
    }]);
    setShowRule(false);
    setNewRule({ name: "", feeType: "Hostel Fee", gracePeriod: "5", rateType: "Percentage", rateValue: "0.5", maxCap: "5000" });
  };

  const handleDeleteRule = (r: FineRule) => {
    if (window.confirm(`Delete rule "${r.name}"? This will remove the fine rule permanently.`)) {
      setRules(prev => prev.filter(x => x.id !== r.id));
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance · Late Fine Management" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ReceiptText size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Fines" value={fmt(totalFines)} delta="All late fines" deltaTone="down" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Collected" value={fmt(collectedFines)} delta="Fines settled" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Unpaid" value={String(unpaidCount)} delta="Outstanding" deltaTone="neutral" />
        <StatCard icon={<Scale size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Waived" value={String(waivedCount)} delta="Approved waivers" deltaTone="neutral" />
      </div>

      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button onClick={() => setTab("fines")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "fines" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <ReceiptText size={16} /> Fine Records
          </button>
          <button onClick={() => setTab("rules")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "rules" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <Scale size={16} /> Fine Rules
          </button>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <label className="relative flex-1 max-w-xs">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search resident or fee type..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          {tab === "fines" && (
            <select value={status} onChange={e => setStatus(e.target.value as FineStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Paid">Paid</option>
              <option value="Waived">Waived</option>
            </select>
          )}
          {tab === "rules" && (
            <button onClick={() => setShowRule(true)} className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={16} /> Create Rule
            </button>
          )}
        </div>
      </div>

      {tab === "fines" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Late Fine Records</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filtered.length} of {FINES.length} fines</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Fine ID</th>
                  <th className="px-4 py-3 font-semibold">Resident</th>
                  <th className="px-4 py-3 font-semibold">Fee Type</th>
                  <th className="px-4 py-3 font-semibold">Due Date</th>
                  <th className="px-4 py-3 font-semibold">Days Overdue</th>
                  <th className="px-4 py-3 font-semibold">Fine Amount</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filtered.map(f => (
                  <tr key={f.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{f.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {f.residentName.split(" ").map(x => x[0]).join("")}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{f.residentName}</p>
                          <p className="text-[11px] text-slate-400">{f.residentId} - {f.room}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{f.feeType}</td>
                    <td className="px-4 py-3">{f.dueDate}</td>
                    <td className="px-4 py-3">
                      <span className={"inline-flex items-center gap-1 font-semibold " + (f.daysOverdue > 20 ? "text-rose-600 dark:text-rose-400" : f.daysOverdue > 10 ? "text-amber-600 dark:text-amber-400" : "text-slate-600 dark:text-slate-300")}>
                        <AlertTriangle size={12} /> {f.daysOverdue} days
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(f.fineAmount)}</td>
                    <td className="px-4 py-3">
                      <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[f.status]}>{f.status}</span>
                    </td>
                  </tr>
                ))}
                {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No late fines match your filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "rules" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rules.map(r => (
            <div key={r.id} className="card p-5">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#FEE2E2", color: "#DC2626" }}>
                  <Scale size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white truncate">{r.name}</h3>
                  <p className="text-[11px] text-slate-400">{r.id} · {r.feeType}</p>
                </div>
                <button onClick={() => handleDeleteRule(r)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-rose-50 hover:border-rose-300 dark:border-navy-600 dark:hover:bg-rose-900/20 dark:hover:border-rose-800 transition shrink-0" title="Delete Rule">
                  <Trash2 size={13} className="text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold flex items-center gap-1"><Calendar size={11} /> Grace</p>
                  <p className="text-[14px] font-bold text-slate-800 dark:text-white mt-0.5">{r.gracePeriod} days</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold flex items-center gap-1">{r.rateType === "Percentage" ? <Percent size={11} /> : <Tag size={11} />} Rate</p>
                  <p className="text-[14px] font-bold text-slate-800 dark:text-white mt-0.5">{r.rateType === "Percentage" ? r.rateValue + "%/day" : fmt(r.rateValue) + "/day"}</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wide font-semibold flex items-center gap-1"><FileWarning size={11} /> Max Cap</p>
                  <p className="text-[14px] font-bold text-slate-800 dark:text-white mt-0.5">{fmt(r.maxCap)}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="card p-5 flex flex-col items-center justify-center text-center border-dashed">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-50 text-amber-600 mb-3"><AlertTriangle size={22} /></div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Auto Calculation Active</p>
            <p className="text-[12px] text-slate-500 mt-1 max-w-[220px]">Late fines are automatically calculated based on the configured rules when a payment is overdue.</p>
          </div>
        </div>
      )}

      {/* Create Rule Modal */}
      {showRule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Late Fine Rule</h3>
              <button onClick={() => setShowRule(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-rose-50/50 dark:bg-rose-900/10 rounded-xl p-4 border border-rose-100 dark:border-rose-800/30 flex items-start gap-3">
                <AlertTriangle size={16} className="text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 dark:text-slate-300">Configure how late fines are applied when residents miss their fee payment deadlines.</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Rule Name</label>
                <input value={newRule.name} onChange={e => setNewRule({ ...newRule, name: e.target.value })} placeholder="e.g. Hostel Fee Late Fine" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Fee Type</label>
                  <select value={newRule.feeType} onChange={e => setNewRule({ ...newRule, feeType: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option>Hostel Fee</option>
                    <option>Mess Fee</option>
                    <option>Electricity</option>
                    <option>Caution Deposit</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Grace Period (days)</label>
                  <input type="number" value={newRule.gracePeriod} onChange={e => setNewRule({ ...newRule, gracePeriod: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Rate Type</label>
                  <select value={newRule.rateType} onChange={e => setNewRule({ ...newRule, rateType: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option>Percentage</option>
                    <option>Flat</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{newRule.rateType === "Percentage" ? "Rate (%/day)" : "Rate (Rs/day)"}</label>
                  <input type="number" step="0.1" value={newRule.rateValue} onChange={e => setNewRule({ ...newRule, rateValue: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Max Cap (Rs)</label>
                <input type="number" value={newRule.maxCap} onChange={e => setNewRule({ ...newRule, maxCap: e.target.value })} placeholder="e.g. 5000" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreateRule} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Create Rule
                </button>
                <button onClick={() => setShowRule(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


"use client";

import { useMemo, useState } from "react";
import {
  IndianRupee, ReceiptText, FileWarning, TrendingUp,
  Search, Calendar, CheckCircle2, XCircle, Clock,
  AlertCircle, Plus, Send, Eye, Building2, BookOpen, Zap, Shield, Edit2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type FeeStatus = "Paid" | "Partial" | "Due" | "Overdue";
interface FeeEntry {
  id: string; residentId: string; residentName: string; room: string;
  course: string; feeType: string; amount: number; paid: number;
  dueDate: string; lastPaidOn: string; status: FeeStatus; paymentMethod: string;
}

interface FeeStructure {
  id: string; category: string; description: string;
  amount: number; frequency: string; applicableTo: string;
}

const RESIDENTS = [
  { id: "RST-1001", name: "Amit Sharma", room: "A-101", course: "B.Tech CSE 3rd Year" },
  { id: "RST-1002", name: "Sneha Patel", room: "B-204", course: "B.Sc Nursing 2nd Year" },
  { id: "RST-1003", name: "Rahul Verma", room: "C-302", course: "MBA 1st Year" },
  { id: "RST-1004", name: "Priya Singh", room: "A-110", course: "BA LLB 4th Year" },
  { id: "RST-1005", name: "Vikram Joshi", room: "B-206", course: "M.Tech 2nd Year" },
  { id: "RST-1006", name: "Neha Gupta", room: "C-105", course: "B.Com 2nd Year" },
  { id: "RST-1007", name: "Rohit Kumar", room: "A-205", course: "B.Pharm 3rd Year" },
  { id: "RST-1008", name: "Anjali Singh", room: "B-101", course: "BA 1st Year" },
];

const FEE_TYPES = ["Hostel Fee", "Mess Fee", "Electricity", "Caution Deposit"];

const INITIAL_FEE_STRUCTURES: FeeStructure[] = [
  { id: "FS-001", category: "Hostel Fee (AC)", description: "Air-conditioned room with attached bathroom", amount: 95000, frequency: "Annual", applicableTo: "All Residents" },
  { id: "FS-002", category: "Hostel Fee (Non-AC)", description: "Non-AC room with common bathroom", amount: 65000, frequency: "Annual", applicableTo: "All Residents" },
  { id: "FS-003", category: "Mess Fee (Veg)", description: "Vegetarian meal plan - 3 meals/day", amount: 36000, frequency: "Annual", applicableTo: "All Residents" },
  { id: "FS-004", category: "Mess Fee (Non-Veg)", description: "Non-vegetarian meal plan - 3 meals/day", amount: 42000, frequency: "Annual", applicableTo: "All Residents" },
  { id: "FS-005", category: "Electricity Deposit", description: "Refundable electricity security deposit", amount: 5000, frequency: "One-time", applicableTo: "New Residents" },
  { id: "FS-006", category: "Caution Deposit", description: "Refundable caution money", amount: 10000, frequency: "One-time", applicableTo: "New Residents" },
  { id: "FS-007", category: "Laundry Fee", description: "Weekly laundry service", amount: 6000, frequency: "Annual", applicableTo: "Optional" },
  { id: "FS-008", category: "Internet Fee", description: "High-speed Wi-Fi access", amount: 3000, frequency: "Annual", applicableTo: "All Residents" },
  { id: "FS-009", category: "Library Fee", description: "Library membership & access", amount: 2000, frequency: "Annual", applicableTo: "All Residents" },
  { id: "FS-010", category: "Sports Fee", description: "Sports facility access", amount: 2500, frequency: "Annual", applicableTo: "Optional" },
];

function generateFees(): FeeEntry[] {
  return RESIDENTS.map((r, idx) => {
    const amounts = [85000, 65000, 75000, 60000, 70000, 55000, 80000, 62000];
    const statuses: FeeStatus[] = ["Paid", "Partial", "Due", "Overdue", "Paid", "Paid", "Due", "Partial"];
    const status = statuses[idx];
    const paid = status === "Paid" ? amounts[idx] : status === "Partial" ? Math.round(amounts[idx] * 0.6) : status === "Due" ? 0 : Math.round(amounts[idx] * 0.3);
    const methods = ["Online", "Cash", "Cheque", "UPI", "Online", "Cash", "UPI", "Cheque"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
    const dates = ["15 Mar 2026", "12 Mar 2026", "18 Mar 2026", "05 Feb 2026", "20 Mar 2026", "10 Mar 2026", "22 Mar 2026", "08 Mar 2026"];
    return {
      id: "FEE-" + String(idx + 1).padStart(3, "0"),
      residentId: r.id, residentName: r.name, room: r.room, course: r.course,
      feeType: FEE_TYPES[idx % 4], amount: amounts[idx], paid,
      dueDate: "10 " + months[idx] + " 2026",
      lastPaidOn: (status === "Due" || status === "Overdue") ? "-" : dates[idx],
      status, paymentMethod: (status === "Due" || status === "Overdue") ? "-" : methods[idx],
    };
  });
}

function fmt(v: number): string { return "\u20B9" + v.toLocaleString("en-IN"); }

const sc: Record<FeeStatus, string> = {
  Paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Partial: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Due: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};
const si: Record<FeeStatus, React.ReactNode> = {
  Paid: <CheckCircle2 size={14} />, Partial: <AlertCircle size={14} />,
  Due: <Clock size={14} />, Overdue: <XCircle size={14} />,
};

export default function FeesPage() {
  const [tab, setTab] = useState<"collection" | "structure">("collection");
  const [q, sq] = useState("");
  const [sf, ssf] = useState<FeeStatus | "All">("All");
  const [sid, ssid] = useState<string | null>(null);
  const [sdm, ssdm] = useState(false);
  const [scm, sscm] = useState(false);
  const [srm, ssrm] = useState(false);
  const [sem, ssem] = useState(false);
  const [seid, sseid] = useState<string | null>(null);
  const [ca, sca] = useState("");
  const [fsq, sfsq] = useState("");
  const [editingFee, setEditingFee] = useState<FeeStructure | null>(null);
  const [editCategory, setEditCategory] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editFrequency, setEditFrequency] = useState("");
  const [editApplicableTo, setEditApplicableTo] = useState("");
  const [feeStructures, setFeeStructures] = useState<FeeStructure[]>(INITIAL_FEE_STRUCTURES);
  const [showCreateFee, setShowCreateFee] = useState(false);
  const [newFee, setNewFee] = useState({ category: "", description: "", amount: "", frequency: "Annual", applicableTo: "All Residents" });

  const fees = useMemo(() => generateFees(), []);
  const st = useMemo(() => {
    const tc = fees.filter(f => f.status === "Paid" || f.status === "Partial").reduce((a, f) => a + f.paid, 0);
    const td = fees.filter(f => f.status !== "Paid").reduce((a, f) => a + (f.amount - f.paid), 0);
    const oc = fees.filter(f => f.status === "Overdue").length;
    const cr = Math.round((fees.filter(f => f.status === "Paid").length / fees.length) * 100);
    return { tc, td, oc, cr };
  }, [fees]);
  const flt = useMemo(() => fees.filter(f => {
    const m = (f.residentName + " " + f.residentId + " " + f.room + " " + f.feeType).toLowerCase().includes(q.toLowerCase());
    const s = sf === "All" || f.status === sf; return m && s;
  }), [fees, q, sf]);
  const se = fees.find(f => f.id === sid);
  const fsf = useMemo(() => feeStructures.filter(fs => fs.category.toLowerCase().includes(fsq.toLowerCase()) || fs.description.toLowerCase().includes(fsq.toLowerCase())), [fsq, feeStructures]);
  const totalStructureAmount = useMemo(() => feeStructures.filter(fs => fs.applicableTo !== "Optional").reduce((a, fs) => a + fs.amount, 0), [feeStructures]);

  const handleSaveEdit = () => {
    if (!editingFee) return;
    setFeeStructures(prev => prev.map(fs =>
      fs.id === editingFee.id ? { ...fs, category: editCategory, description: editDescription, amount: parseInt(editAmount) || 0, frequency: editFrequency, applicableTo: editApplicableTo } : fs
    ));
    ssem(false);
  };

  const handleCreateFee = () => {
    if (!newFee.category || !newFee.amount) return;
    const newId = `FS-${String(feeStructures.length + 1).padStart(3, "0")}`;
    setFeeStructures(prev => [...prev, { id: newId, category: newFee.category, description: newFee.description, amount: parseInt(newFee.amount) || 0, frequency: newFee.frequency, applicableTo: newFee.applicableTo }]);
    setShowCreateFee(false);
    setNewFee({ category: "", description: "", amount: "", frequency: "Annual", applicableTo: "All Residents" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore - Finance - Fee Collection" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Collected" value={fmt(st.tc)} delta="This Semester" deltaTone="up" />
        <StatCard icon={<ReceiptText size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Pending Dues" value={fmt(st.td)} delta="Outstanding" deltaTone="down" />
        <StatCard icon={<FileWarning size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Overdue Accounts" value={String(st.oc)} delta="Needs follow-up" deltaTone="down" />
        <StatCard icon={<TrendingUp size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Collection Rate" value={st.cr + "%"} delta="This Month" deltaTone={st.cr >= 70 ? "up" : "neutral"} />
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button onClick={() => setTab("collection")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "collection" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <IndianRupee size={16} /> Fee Collection
          </button>
          <button onClick={() => setTab("structure")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "structure" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <Building2 size={16} /> Fee Structure
          </button>

        </div>
      </div>

      {/* Fee Collection Tab */}
      {tab === "collection" && (
        <>
          <section className="card p-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gold" />
                <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Fee Period: Jan - Jun 2026</span>
              </div>
              <button onClick={() => { ssid(null); sca(""); sscm(true); }} className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
                <Plus size={16} /> Record Payment
              </button>
              <button onClick={() => ssrm(true)} className="flex items-center gap-2 border border-slate-200 dark:border-navy-600 text-slate-700 dark:text-slate-200 text-[12px] font-semibold px-4 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-navy-800 transition">
                <Send size={16} /> Send Reminders
              </button>
            </div>
          </section>

          <section className="card overflow-hidden">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Fee Records</h2>
                <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {flt.length} of {fees.length} entries</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <label className="relative">
                  <input value={q} onChange={e => sq(e.target.value)} placeholder="Search resident..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </label>
                <select value={sf} onChange={e => ssf(e.target.value as FeeStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="All">All Status</option>
                  <option value="Paid">Paid</option><option value="Partial">Partial</option>
                  <option value="Due">Due</option><option value="Overdue">Overdue</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left">
                <thead className="bg-slate-50 dark:bg-navy-800/70">
                  <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="px-4 py-3 font-semibold">Resident</th>
                    <th className="px-4 py-3 font-semibold">Fee Type</th>
                    <th className="px-4 py-3 font-semibold">Total</th>
                    <th className="px-4 py-3 font-semibold">Paid</th>
                    <th className="px-4 py-3 font-semibold">Balance</th>
                    <th className="px-4 py-3 font-semibold">Due Date</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                  {flt.map(e => {
                    const b = e.amount - e.paid;
                    return (
                      <tr key={e.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                              {e.residentName.split(" ").map(p => p[0]).join("")}
                            </span>
                            <div>
                              <p className="font-semibold text-slate-700 dark:text-slate-100">{e.residentName}</p>
                              <p className="text-[11px] text-slate-400">{e.residentId} - {e.room}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{e.feeType}</td>
                        <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{fmt(e.amount)}</td>
                        <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{fmt(e.paid)}</td>
                        <td className="px-4 py-3">
                          <span className={"font-semibold " + (b > 0 ? "text-rose-600 dark:text-rose-400" : "text-slate-700 dark:text-slate-200")}>{fmt(b)}</span>
                        </td>
                        <td className="px-4 py-3">{e.dueDate}</td>
                        <td className="px-4 py-3">
                          <span className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold " + sc[e.status]}>
                            {si[e.status]}{e.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button onClick={() => { ssid(e.id); ssdm(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View"><Eye size={14} className="text-slate-500" /></button>
                            {(e.status === "Due" || e.status === "Overdue" || e.status === "Partial") && (
                              <button onClick={() => { ssid(e.id); sca(""); sscm(true); }} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/30 transition" title="Collect"><IndianRupee size={14} className="text-emerald-600" /></button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {!flt.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No fee records match the selected filters.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* Fee Structure Tab */}
      {tab === "structure" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Fee Structure</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
                Total mandatory fees: <span className="font-semibold text-slate-700 dark:text-slate-200">{fmt(totalStructureAmount)}</span> per resident
              </p>
            </div>
            <div className="flex gap-2">
              <label className="relative">
                <input value={fsq} onChange={e => sfsq(e.target.value)} placeholder="Search fee category..." className="w-full sm:w-56 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </label>
              <button onClick={() => setShowCreateFee(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
                <Plus size={16} /> Create Fee
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Description</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Frequency</th>
                  <th className="px-4 py-3 font-semibold">Applicable To</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {fsf.map(fs => (
                  <tr key={fs.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold-dark">
                          {fs.category.includes("Hostel") ? <Building2 size={14} /> : fs.category.includes("Mess") ? <BookOpen size={14} /> : fs.category.includes("Electricity") || fs.category.includes("Caution") ? <Shield size={14} /> : <Zap size={14} />}
                        </span>
                        <span className="font-semibold text-slate-700 dark:text-slate-100">{fs.category}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{fs.description}</td>
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{fmt(fs.amount)}</td>
                    <td className="px-4 py-3">
                      <span className={"rounded-full px-2.5 py-1 text-[11px] font-semibold " + (fs.frequency === "Annual" ? "bg-blue-50 text-blue-700" : fs.frequency === "One-time" ? "bg-purple-50 text-purple-700" : "bg-slate-50 text-slate-700")}>
                        {fs.frequency}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={"rounded-full px-2.5 py-1 text-[11px] font-semibold " + (fs.applicableTo === "All Residents" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700")}>
                        {fs.applicableTo}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => { setEditingFee(fs); setEditCategory(fs.category); setEditDescription(fs.description); setEditAmount(String(fs.amount)); setEditFrequency(fs.frequency); setEditApplicableTo(fs.applicableTo); ssem(true); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit">
                        <Edit2 size={14} className="text-slate-500" />
                      </button>
                    </td>
                  </tr>
                ))}
                {!fsf.length && <tr><td colSpan={6} className="px-4 py-10 text-center text-sm text-slate-400">No fee categories match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-slate-100 dark:border-navy-700/60 bg-slate-50/50 dark:bg-navy-800/30">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-slate-600 dark:text-slate-300">Total Mandatory Fees (per resident):</span>
              <span className="font-bold text-slate-800 dark:text-white">{fmt(totalStructureAmount)}</span>
            </div>
          </div>
        </section>
      )}

      {/* Fee Detail Modal */}
      {sdm && se && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Fee Details</h3>
              <button onClick={() => ssdm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{se.residentName.split(" ").map(p => p[0]).join("")}</span>
                <div><h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{se.residentName}</h4><p className="text-[12px] text-slate-500">{se.residentId} - {se.room}</p></div>
                <span className={"ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + sc[se.status]}>{si[se.status]}{se.status}</span>
              </div>
              <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl p-4 border border-emerald-100 dark:border-emerald-800/30 text-center">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide">Fee Status</p>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{fmt(se.amount)}</p>
                <p className="text-[12px] text-slate-500 mt-1">{se.feeType} - Due {se.dueDate}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Resident" value={se.residentName} />
                <ProfileField label="Room" value={se.room} />
                <ProfileField label="Fee Type" value={se.feeType} />
                <ProfileField label="Total" value={fmt(se.amount)} />
                <ProfileField label="Paid" value={fmt(se.paid)} />
                <ProfileField label="Balance" value={fmt(se.amount - se.paid)} />
                <ProfileField label="Due Date" value={se.dueDate} />
                <ProfileField label="Payment" value={se.paymentMethod} />
                <ProfileField label="Last Paid" value={se.lastPaidOn} />
                <ProfileField label="Course" value={se.course} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Collect Payment Modal */}
      {scm && se && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Collect Payment</h3>
              <button onClick={() => sscm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full gold-gradient text-xs font-bold text-navy-950">{se.residentName.split(" ").map(p => p[0]).join("")}</span>
                <div><p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{se.residentName}</p><p className="text-[11px] text-slate-400">{se.residentId} - Balance: {fmt(se.amount - se.paid)}</p></div>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Payment Method</label>
                <select className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option>Cash</option><option>UPI</option><option>Online Transfer</option><option>Cheque</option>
                </select>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Amount (Rs)</label>
                <input type="number" value={ca} onChange={e => sca(e.target.value)} placeholder={"Max: " + fmt(se.amount - se.paid)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => sscm(false)} className="flex-1 rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
                <button onClick={() => sscm(false)} className="flex-1 rounded-lg gold-gradient py-2 text-[12px] font-semibold text-navy-950 hover:brightness-105 transition">Collect Payment</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Send Reminders Modal */}
      {srm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Send Reminders</h3>
              <button onClick={() => ssrm(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-amber-50/50 dark:bg-amber-900/10 rounded-xl p-4 border border-amber-100 dark:border-amber-800/30">
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">Send payment reminders to all residents with pending dues?</p>
                <p className="text-[12px] text-slate-500 mt-1">{fees.filter(f => f.status !== "Paid").length} residents have outstanding balances.</p>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Reminder Message</label>
                <textarea rows={4} defaultValue="Dear resident, this is a reminder that your hostel fee payment is pending. Please clear your dues at the earliest to avoid late fees." className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => ssrm(false)} className="flex-1 rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
                <button onClick={() => ssrm(false)} className="flex-1 rounded-lg gold-gradient py-2 text-[12px] font-semibold text-navy-950 hover:brightness-105 transition">Send Reminders</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Fee Structure Modal */}
      {sem && editingFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Edit Fee Structure</h3>
              <button onClick={() => ssem(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Category</label>
                <input type="text" value={editCategory} onChange={e => setEditCategory(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Description</label>
                <input type="text" value={editDescription} onChange={e => setEditDescription(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Amount (Rs)</label>
                <input type="number" value={editAmount} onChange={e => setEditAmount(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Frequency</label>
                <select value={editFrequency} onChange={e => setEditFrequency(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option>Annual</option><option>One-time</option><option>Monthly</option>
                </select>
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Applicable To</label>
                <select value={editApplicableTo} onChange={e => setEditApplicableTo(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option>All Residents</option><option>New Residents</option><option>Optional</option>
                </select>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => ssem(false)} className="flex-1 rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
                <button onClick={handleSaveEdit} className="flex-1 rounded-lg gold-gradient py-2 text-[12px] font-semibold text-navy-950 hover:brightness-105 transition">Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Fee Modal */}
      {showCreateFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Create Fee Category</h3>
              <button onClick={() => setShowCreateFee(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Category Name</label>
                <input value={newFee.category} onChange={e => setNewFee({...newFee, category: e.target.value})} placeholder="e.g. Gym Fee" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Description</label>
                <input value={newFee.description} onChange={e => setNewFee({...newFee, description: e.target.value})} placeholder="Fee description" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Amount (Rs)</label>
                <input type="number" value={newFee.amount} onChange={e => setNewFee({...newFee, amount: e.target.value})} placeholder="e.g. 5000" className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Frequency</label>
                  <select value={newFee.frequency} onChange={e => setNewFee({...newFee, frequency: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option>Annual</option><option>One-time</option><option>Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-medium text-slate-600 dark:text-slate-300">Applicable To</label>
                  <select value={newFee.applicableTo} onChange={e => setNewFee({...newFee, applicableTo: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                    <option>All Residents</option><option>New Residents</option><option>Optional</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setShowCreateFee(false)} className="flex-1 rounded-lg border border-slate-200 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
                <button onClick={handleCreateFee} className="flex-1 rounded-lg gold-gradient py-2 text-[12px] font-semibold text-navy-950 hover:brightness-105 transition">Create Fee</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}

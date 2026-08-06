"use client";

import { useMemo, useState } from "react";
import {
  Search,
  GraduationCap,
  IndianRupee,
  CheckCircle2,
  Clock,
  XCircle,
  Plus,
  Award,
  Users,
  FileCheck2,
  AlertTriangle,
  Pencil,
  Trash2,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type AwardStatus = "Approved" | "Pending" | "Disbursed" | "Rejected";

interface ScholarshipAward {
  id: string;
  residentName: string;
  residentId: string;
  course: string;
  scholarshipName: string;
  amount: number;
  awardedOn: string;
  disbursedOn: string | null;
  status: AwardStatus;
}

const AWARDS: ScholarshipAward[] = [
  { id: "SCH-001", residentName: "Priya Singh", residentId: "RST-1004", course: "BA LLB 4th Year", scholarshipName: "Merit Scholarship", amount: 25000, awardedOn: "15 Jan 2026", disbursedOn: "20 Jan 2026", status: "Disbursed" },
  { id: "SCH-002", residentName: "Vikram Joshi", residentId: "RST-1005", course: "M.Tech 2nd Year", scholarshipName: "Merit Scholarship", amount: 30000, awardedOn: "15 Jan 2026", disbursedOn: "20 Jan 2026", status: "Disbursed" },
  { id: "SCH-003", residentName: "Neha Gupta", residentId: "RST-1006", course: "B.Com 2nd Year", scholarshipName: "Need-Based Aid", amount: 15000, awardedOn: "18 Jan 2026", disbursedOn: null, status: "Approved" },
  { id: "SCH-004", residentName: "Anjali Singh", residentId: "RST-1008", course: "BA 1st Year", scholarshipName: "Merit Scholarship", amount: 20000, awardedOn: "20 Jan 2026", disbursedOn: null, status: "Pending" },
  { id: "SCH-005", residentName: "Rohit Kumar", residentId: "RST-1007", course: "B.Pharm 3rd Year", scholarshipName: "Sports Scholarship", amount: 12000, awardedOn: "22 Jan 2026", disbursedOn: null, status: "Approved" },
  { id: "SCH-006", residentName: "Amit Sharma", residentId: "RST-1001", course: "B.Tech CSE 3rd Year", scholarshipName: "Research Grant", amount: 40000, awardedOn: "10 Feb 2026", disbursedOn: null, status: "Rejected" },
  { id: "SCH-007", residentName: "Sneha Patel", residentId: "RST-1002", course: "B.Sc Nursing 2nd Year", scholarshipName: "Minority Scholarship", amount: 18000, awardedOn: "12 Feb 2026", disbursedOn: null, status: "Pending" },
];

interface ScholarshipProgram {
  id: string;
  name: string;
  description: string;
  amount: number;
  slots: number;
}

const INITIAL_PROGRAMS: ScholarshipProgram[] = [
  { id: "SL-01", name: "Merit Scholarship", description: "For students with CGPA above 8.5", amount: 25000, slots: 10 },
  { id: "SL-02", name: "Need-Based Aid", description: "For economically weaker students", amount: 15000, slots: 15 },
  { id: "SL-03", name: "Sports Scholarship", description: "For state/national level athletes", amount: 12000, slots: 5 },
  { id: "SL-04", name: "Minority Scholarship", description: "For minority community students", amount: 18000, slots: 8 },
  { id: "SL-05", name: "Research Grant", description: "For research-oriented postgraduate students", amount: 40000, slots: 3 },
];

function fmt(v: number): string {
  return "\u20B9" + v.toLocaleString("en-IN");
}

const statusStyle: Record<AwardStatus, string> = {
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Disbursed: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function ScholarshipsPage() {
  const [tab, setTab] = useState<"awards" | "programs">("awards");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<AwardStatus | "All">("All");
  const [showAward, setShowAward] = useState(false);
  const [newAward, setNewAward] = useState({ residentId: "", scholarshipName: "", amount: "" });

  // ─── Scholarship Program CRUD state ───────────────────────────────
  const [programs, setPrograms] = useState<ScholarshipProgram[]>(INITIAL_PROGRAMS);
  const [showProgramModal, setShowProgramModal] = useState(false);
  const [editingProgram, setEditingProgram] = useState<ScholarshipProgram | null>(null);
  const [programForm, setProgramForm] = useState({ name: "", description: "", amount: "", slots: "" });

  const totalDisbursed = useMemo(() => AWARDS.filter(a => a.status === "Disbursed").reduce((s, a) => s + a.amount, 0), []);
  const totalApproved = useMemo(() => AWARDS.filter(a => a.status === "Approved").reduce((s, a) => s + a.amount, 0), []);
  const pendingCount = useMemo(() => AWARDS.filter(a => a.status === "Pending").length, []);
  const totalAwards = useMemo(() => AWARDS.length, []);
  const programBudget = useMemo(() => programs.reduce((s, p) => s + p.amount * p.slots, 0), [programs]);

  const filtered = useMemo(() => AWARDS.filter(a => {
    const m = (a.residentName + " " + a.residentId + " " + a.scholarshipName).toLowerCase().includes(q.toLowerCase());
    const s = status === "All" || a.status === status;
    return m && s;
  }), [q, status]);

  const handleAward = () => {
    if (!newAward.residentId || !newAward.scholarshipName || !newAward.amount) return;
    setShowAward(false);
    setNewAward({ residentId: "", scholarshipName: "", amount: "" });
  };

  // ─── Program CRUD handlers ────────────────────────────────────────
  const openCreateProgram = () => {
    setEditingProgram(null);
    setProgramForm({ name: "", description: "", amount: "", slots: "" });
    setShowProgramModal(true);
  };

  const openEditProgram = (p: ScholarshipProgram) => {
    setEditingProgram(p);
    setProgramForm({ name: p.name, description: p.description, amount: String(p.amount), slots: String(p.slots) });
    setShowProgramModal(true);
  };

  const handleSaveProgram = () => {
    if (!programForm.name || !programForm.amount || !programForm.slots) return;
    const amount = Number(programForm.amount);
    const slots = Number(programForm.slots);
    if (editingProgram) {
      setPrograms(prev => prev.map(p => p.id === editingProgram.id ? { ...p, name: programForm.name, description: programForm.description, amount, slots } : p));
    } else {
      const newId = "SL-" + String(programs.length + 1).padStart(2, "0");
      setPrograms(prev => [...prev, { id: newId, name: programForm.name, description: programForm.description, amount, slots }]);
    }
    setShowProgramModal(false);
    setEditingProgram(null);
    setProgramForm({ name: "", description: "", amount: "", slots: "" });
  };

  const handleDeleteProgram = (p: ScholarshipProgram) => {
    if (window.confirm(`Delete "${p.name}"? This will remove the scholarship program permanently.`)) {
      setPrograms(prev => prev.filter(x => x.id !== p.id));
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Finance · Scholarships" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<IndianRupee size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Disbursed" value={fmt(totalDisbursed)} delta="Total released" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Approved" value={fmt(totalApproved)} delta="Awaiting disbursal" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pendingCount)} delta="Needs review" deltaTone="neutral" />
        <StatCard icon={<Award size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Total Awards" value={String(totalAwards)} delta="This session" deltaTone="up" />
      </div>

      <div className="border-b border-slate-200 dark:border-navy-700/60">
        <div className="flex gap-1">
          <button onClick={() => setTab("awards")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "awards" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <GraduationCap size={16} /> Award Records
          </button>
          <button onClick={() => setTab("programs")} className={"flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium border-b-2 transition-colors " + (tab === "programs" ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200")}>
            <Users size={16} /> Scholarship Programs
          </button>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <label className="relative flex-1 max-w-xs">
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search resident or scholarship..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          {tab === "awards" && (
            <select value={status} onChange={e => setStatus(e.target.value as AwardStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Disbursed">Disbursed</option>
              <option value="Rejected">Rejected</option>
            </select>
          )}
          {tab === "awards" && (
            <button onClick={() => setShowAward(true)} className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={16} /> Award Scholarship
            </button>
          )}
          {tab === "programs" && (
            <button onClick={openCreateProgram} className="ml-auto flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
              <Plus size={16} /> Create Program
            </button>
          )}
        </div>
      </div>

      {tab === "awards" && (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Scholarship Awards</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filtered.length} of {AWARDS.length} awards</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Award ID</th>
                  <th className="px-4 py-3 font-semibold">Resident</th>
                  <th className="px-4 py-3 font-semibold">Scholarship</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Awarded On</th>
                  <th className="px-4 py-3 font-semibold">Disbursed On</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filtered.map(a => (
                  <tr key={a.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{a.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {a.residentName.split(" ").map(x => x[0]).join("")}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{a.residentName}</p>
                          <p className="text-[11px] text-slate-400">{a.residentId} - {a.course}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
                        <FileCheck2 size={13} className="text-gold" />{a.scholarshipName}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-600 dark:text-emerald-400">{fmt(a.amount)}</td>
                    <td className="px-4 py-3">{a.awardedOn}</td>
                    <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{a.disbursedOn || <span className="text-slate-400">—</span>}</td>
                    <td className="px-4 py-3">
                      <span className={"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold " + statusStyle[a.status]}>{a.status}</span>
                    </td>
                  </tr>
                ))}
                {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No scholarship awards match your filters.</td></tr>}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "programs" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {programs.map(p => {
            const awarded = AWARDS.filter(a => a.scholarshipName === p.name).length;
            const filled = Math.round((awarded / p.slots) * 100);
            return (
              <div key={p.id} className="card p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#E7F8F5", color: "#0D9488" }}>
                    <GraduationCap size={22} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white truncate">{p.name}</h3>
                    <p className="text-[11px] text-slate-400">{p.id}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => openEditProgram(p)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 hover:border-gold/50 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit Program">
                      <Pencil size={13} className="text-slate-500 dark:text-slate-400" />
                    </button>
                    <button onClick={() => handleDeleteProgram(p)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-rose-50 hover:border-rose-300 dark:border-navy-600 dark:hover:bg-rose-900/20 dark:hover:border-rose-800 transition" title="Delete Program">
                      <Trash2 size={13} className="text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400" />
                    </button>
                  </div>
                </div>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{p.description}</p>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                    <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Amount</p>
                    <p className="text-[14px] font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">{fmt(p.amount)}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                    <p className="text-[11px] text-slate-500 uppercase tracking-wide font-semibold">Slots</p>
                    <p className="text-[14px] font-bold text-slate-800 dark:text-white mt-0.5">{awarded}/{p.slots}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-navy-700 overflow-hidden">
                    <div className="h-full rounded-full bg-teal-500" style={{ width: Math.min(filled, 100) + "%" }} />
                  </div>
                  <span className="text-[11px] text-slate-500">{filled}% filled</span>
                </div>
              </div>
            );
          })}
          <div className="card p-5 flex flex-col items-center justify-center text-center border-dashed">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-amber-50 text-amber-600 mb-3"><AlertTriangle size={22} /></div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">Program Budget</p>
            <p className="text-[20px] font-bold text-slate-800 dark:text-white mt-1">{fmt(programBudget)}</p>
            <p className="text-[12px] text-slate-500 mt-1">Total allocation for this session</p>
          </div>
        </div>
      )}

      {/* Award Modal */}
      {showAward && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Award Scholarship</h3>
              <button onClick={() => setShowAward(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-teal-50/50 dark:bg-teal-900/10 rounded-xl p-4 border border-teal-100 dark:border-teal-800/30 flex items-start gap-3">
                <Award size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 dark:text-slate-300">Award a scholarship to an eligible resident. The award will be reviewed and disbursed after approval.</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Resident</label>
                <select value={newAward.residentId} onChange={e => setNewAward({ ...newAward, residentId: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="">Select resident...</option>
                  <option value="RST-1001">Amit Sharma</option>
                  <option value="RST-1002">Sneha Patel</option>
                  <option value="RST-1003">Rahul Verma</option>
                  <option value="RST-1004">Priya Singh</option>
                  <option value="RST-1005">Vikram Joshi</option>
                  <option value="RST-1006">Neha Gupta</option>
                  <option value="RST-1007">Rohit Kumar</option>
                  <option value="RST-1008">Anjali Singh</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Scholarship Program</label>
                <select value={newAward.scholarshipName} onChange={e => setNewAward({ ...newAward, scholarshipName: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                  <option value="">Select program...</option>
                  {programs.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Amount (Rs)</label>
                <input type="number" value={newAward.amount} onChange={e => setNewAward({ ...newAward, amount: e.target.value })} placeholder="e.g. 25000" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleAward} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> Award
                </button>
                <button onClick={() => setShowAward(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Program Modal */}
      {showProgramModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{editingProgram ? "Edit Scholarship Program" : "Create Scholarship Program"}</h3>
              <button onClick={() => setShowProgramModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-teal-50/50 dark:bg-teal-900/10 rounded-xl p-4 border border-teal-100 dark:border-teal-800/30 flex items-start gap-3">
                <GraduationCap size={16} className="text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <p className="text-[12px] text-slate-600 dark:text-slate-300">{editingProgram ? "Update the scholarship program details below." : "Create a new scholarship program with the details below."}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Program Name</label>
                <input value={programForm.name} onChange={e => setProgramForm({ ...programForm, name: e.target.value })} placeholder="e.g. Merit Scholarship" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Description</label>
                <textarea rows={2} value={programForm.description} onChange={e => setProgramForm({ ...programForm, description: e.target.value })} placeholder="Describe eligibility criteria..." className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Amount (Rs)</label>
                  <input type="number" value={programForm.amount} onChange={e => setProgramForm({ ...programForm, amount: e.target.value })} placeholder="e.g. 25000" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Slots</label>
                  <input type="number" value={programForm.slots} onChange={e => setProgramForm({ ...programForm, slots: e.target.value })} placeholder="e.g. 10" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" />
                </div>
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleSaveProgram} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                  <Plus size={16} className="inline mr-1" /> {editingProgram ? "Save Changes" : "Create Program"}
                </button>
                <button onClick={() => setShowProgramModal(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { ArrowUpFromLine, PlusCircle, X, UserPlus } from "lucide-react";
import { ISSUE_RETURN_RECORDS, type IssueRecord } from "@/lib/data/store-manager-data";

const STATUS_CLASS: Record<IssueRecord["status"], string> = {
  Issued: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Returned: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Overdue: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Lost: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Damaged: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface IssueEntry {
  id: string;
  item: string;
  issuedTo: string;
  type: string;
  issueDate: string;
  dueDate?: string;
  status: IssueRecord["status"];
}

export default function IssueReturnManagementPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [records, setRecords] = useState<IssueEntry[]>(ISSUE_RETURN_RECORDS);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    item: "", issuedTo: "", type: "Student", issueDate: "", dueDate: "",
  });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.item.trim() || !form.issuedTo.trim()) return;
    setRecords(prev => [...prev, {
      id: `ISS-${prev.length + 1}`,
      item: form.item,
      issuedTo: form.issuedTo,
      type: form.type,
      issueDate: form.issueDate ? new Date(form.issueDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      dueDate: form.dueDate ? new Date(form.dueDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : undefined,
      status: "Issued",
    }]);
    setForm({ item: "", issuedTo: "", type: "Student", issueDate: "", dueDate: "" });
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Store Manager Portal · Issue & Return Management" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <section className="card">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Student, Department & Employee Issues</h3>
            <button onClick={() => setShowForm(!showForm)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
              {showForm ? <X size={14} /> : <PlusCircle size={14} />} {showForm ? "Close" : "New Issue"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
              <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><UserPlus size={15} className="text-gold" /> Create New Issue</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Item *</label>
                  <input className={inputClass} value={form.item} onChange={(e) => setForm({...form, item: e.target.value})} placeholder="e.g. Bedsheet (Single)" required />
                </div>
                <div>
                  <label className={labelClass}>Issued To *</label>
                  <input className={inputClass} value={form.issuedTo} onChange={(e) => setForm({...form, issuedTo: e.target.value})} placeholder="e.g. Amit Sharma (RST-1001)" required />
                </div>
                <div>
                  <label className={labelClass}>Type</label>
                  <select className={inputClass} value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}>
                    <option>Student</option>
                    <option>Department</option>
                    <option>Employee</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Issue Date</label>
                  <input type="date" className={inputClass} value={form.issueDate} onChange={(e) => setForm({...form, issueDate: e.target.value})} />
                </div>
                <div>
                  <label className={labelClass}>Due Date</label>
                  <input type="date" className={inputClass} value={form.dueDate} onChange={(e) => setForm({...form, dueDate: e.target.value})} />
                </div>
              </div>
              {success && <div className="mt-3"><InlineBanner tone="success" message="Item issued successfully" /></div>}
              <div className="flex items-center justify-end gap-3 mt-4">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
                  <ArrowUpFromLine size={14} /> Issue Item
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-100 dark:divide-navy-700">
            {records.map((r) => (
              <div key={r.id} className="p-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500 shrink-0"><ArrowUpFromLine size={16} /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.item}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.issuedTo} · {r.type} · Issued {r.issueDate}{r.dueDate ? ` · Due ${r.dueDate}` : ""}</p>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[r.status]}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
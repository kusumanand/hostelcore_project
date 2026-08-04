"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import Tabs from "@/components/ui/Tabs";
import InlineBanner from "@/components/ui/InlineBanner";
import { ScanLine, RotateCcw, RefreshCw, AlertOctagon, Plus, Send } from "lucide-react";
import { ISSUE_RECORDS, LOST_DAMAGED_BOOKS, type IssueRecord, type LostDamagedBook } from "@/lib/data/librarian-data";

const STATUS_CLASS: Record<IssueRecord["status"], string> = {
  Issued: "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Returned: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Overdue: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

function IssueTab() {
  const [success, setSuccess] = useState(false);
  return (
    <div className="space-y-4">
      <section className="card p-5 max-w-lg">
        <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3">Issue Book</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <input placeholder="Book title or ISBN" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          <input placeholder="Student name / ID" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
        </div>
        {success && <div className="mb-3"><InlineBanner tone="success" message="Book issued — due in 14 days" /></div>}
        <button onClick={() => setSuccess(true)} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
          <ScanLine size={14} /> Issue
        </button>
      </section>
      <section className="card divide-y divide-slate-100 dark:divide-navy-700">
        {ISSUE_RECORDS.filter((r) => r.status !== "Returned").map((r) => (
          <div key={r.id} className="p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.book}</p>
              <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.student} · {r.room} · Due {r.dueDate}</p>
            </div>
            <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[r.status]}`}>{r.status}{r.fine ? ` · ₹${r.fine}` : ""}</span>
          </div>
        ))}
      </section>
    </div>
  );
}

function ReturnRenewTab() {
  const [success, setSuccess] = useState<string | null>(null);
  return (
    <section className="card divide-y divide-slate-100 dark:divide-navy-700">
      {success && <div className="p-4"><InlineBanner tone="success" message={success} /></div>}
      {ISSUE_RECORDS.filter((r) => r.status !== "Returned").map((r) => (
        <div key={r.id} className="p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{r.book}</p>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.student} · Due {r.dueDate}{r.fine ? ` · Fine ₹${r.fine}` : ""}</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setSuccess(`${r.book} marked as returned`)} className="text-[12px] font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1">
              <RotateCcw size={12} /> Return
            </button>
            <button onClick={() => setSuccess(`${r.book} renewed for 14 more days`)} className="text-[12px] font-semibold px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:border-gold/50 transition flex items-center gap-1">
              <RefreshCw size={12} /> Renew
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}

function LostDamagedTab() {
  const [items, setItems] = useState<LostDamagedBook[]>(LOST_DAMAGED_BOOKS);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ book: "", student: "", type: "Lost" as "Lost" | "Damaged", fine: "" });

  const submit = () => {
    if (!form.book || !form.student) return;
    const newItem: LostDamagedBook = {
      id: `LD-${Date.now()}`,
      book: form.book,
      student: form.student,
      reportedOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      fine: Number(form.fine) || 0,
      status: "Pending Payment",
      type: form.type,
    };
    setItems((prev) => [newItem, ...prev]);
    setForm({ book: "", student: "", type: "Lost", fine: "" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={() => setShowForm((v) => !v)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
          <Plus size={14} /> {showForm ? "Cancel" : "Report Lost / Damaged Book"}
        </button>
      </div>

      {showForm && (
        <section className="card p-5 max-w-2xl">
          <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><AlertOctagon size={15} /> Report Lost / Damaged Book</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <input value={form.book} onChange={(e) => setForm((f) => ({ ...f, book: e.target.value }))} placeholder="Book title" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            <input value={form.student} onChange={(e) => setForm((f) => ({ ...f, student: e.target.value }))} placeholder="Student name / ID" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
            <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as "Lost" | "Damaged" }))} className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
              <option value="Lost">Lost</option>
              <option value="Damaged">Damaged</option>
            </select>
            <input value={form.fine} onChange={(e) => setForm((f) => ({ ...f, fine: e.target.value }))} type="number" placeholder="Fine amount (₹)" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30" />
          </div>
          {success && <div className="mb-3"><InlineBanner tone="success" message="Lost / damaged book reported successfully" /></div>}
          <button onClick={submit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
            <Send size={14} /> Submit Report
          </button>
        </section>
      )}

      {items.length === 0 ? (
        <EmptyState icon={<AlertOctagon size={20} />} title="No lost or damaged books" description="Reported lost or damaged books will appear here." />
      ) : (
        <section className="card divide-y divide-slate-100 dark:divide-navy-700">
          {items.map((l) => (
            <div key={l.id} className="p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100">{l.book}</p>
                <p className="text-[12px] text-slate-500 dark:text-slate-400">{l.student} · Reported {l.reportedOn} · {l.type}</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 shrink-0">₹{l.fine} · {l.status}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default function IssueReturnPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · Issue & Return" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <Tabs
          tabs={[
            { id: "issue", label: "Issue Book", icon: <ScanLine size={13} />, content: <IssueTab /> },
            { id: "return", label: "Return / Renew", icon: <RotateCcw size={13} />, content: <ReturnRenewTab /> },
            { id: "lostdamaged", label: "Lost / Damaged Books", icon: <AlertOctagon size={13} />, content: <LostDamagedTab /> },
          ]}
        />
      )}
    </main>
  );
}
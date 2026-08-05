"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { ClipboardList, Plus, Send, X } from "lucide-react";
import { LIBRARIAN_REQUESTS, type LibrarianRequest } from "@/lib/data/librarian-data";

const STATUS_CLASS: Record<LibrarianRequest["status"], string> = {
  Submitted: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "Under Review": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const PRIORITY_CLASS: Record<LibrarianRequest["priority"], string> = {
  Low: "text-slate-500",
  Medium: "text-amber-600",
  High: "text-rose-600",
};

export default function MyRequestsPage() {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState<LibrarianRequest[]>(LIBRARIAN_REQUESTS);
  const [showForm, setShowForm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ type: "Leave Request", subject: "", description: "", priority: "Medium" as "Low" | "Medium" | "High" });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const submit = () => {
    if (!form.subject || !form.description) return;
    const newRequest: LibrarianRequest = {
      id: `LR-${String(requests.length + 1).padStart(3, "0")}`,
      type: form.type,
      subject: form.subject,
      description: form.description,
      submittedOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Submitted",
      priority: form.priority,
    };
    setRequests((prev) => [newRequest, ...prev]);
    setForm({ type: "Leave Request", subject: "", description: "", priority: "Medium" });
    setShowForm(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Librarian Portal · My Requests" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button onClick={() => setShowForm((v) => !v)} className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition">
              {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Cancel" : "New Request"}
            </button>
          </div>

          {showForm && (
            <section className="card p-5 max-w-2xl">
              <h3 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-3 flex items-center gap-2"><ClipboardList size={15} /> Submit New Request</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))} className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
                  <option value="Leave Request">Leave Request</option>
                  <option value="Purchase Request">Purchase Request</option>
                  <option value="Maintenance Request">Maintenance Request</option>
                  <option value="Other">Other</option>
                </select>
                <select value={form.priority} onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as "Low" | "Medium" | "High" }))} className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30">
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                </select>
                <input value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} placeholder="Subject" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 sm:col-span-2" />
                <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3} placeholder="Describe your request…" className="text-[13px] px-3 py-2.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-gold/30 sm:col-span-2" />
              </div>
              {success && <div className="mb-3"><InlineBanner tone="success" message="Request submitted successfully" /></div>}
              <button onClick={submit} className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg hover:brightness-105 transition flex items-center gap-2">
                <Send size={14} /> Submit Request
              </button>
            </section>
          )}

          {requests.length === 0 ? (
            <EmptyState icon={<ClipboardList size={20} />} title="No requests found" description="Your submitted requests will appear here." />
          ) : (
            <section className="card divide-y divide-slate-100 dark:divide-navy-700">
              {requests.map((r) => (
                <div key={r.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.subject}</p>
                        <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${STATUS_CLASS[r.status]}`}>{r.status}</span>
                      </div>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-0.5">{r.id} · {r.type} · Submitted {r.submittedOn}</p>
                      <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-1.5">{r.description}</p>
                      <p className={`text-[11px] font-medium mt-1 ${PRIORITY_CLASS[r.priority]}`}>{r.priority} Priority</p>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      )}
    </main>
  );
}
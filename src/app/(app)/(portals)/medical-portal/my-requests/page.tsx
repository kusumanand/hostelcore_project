"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import InlineBanner from "@/components/ui/InlineBanner";
import { ClipboardList, Plus, X, Package, FileText, Pill, Truck, Wrench } from "lucide-react";

const REQUEST_TYPES = [
  { label: "Medicine Stock", icon: <Pill size={16} /> },
  { label: "Medical Equipment", icon: <Wrench size={16} /> },
  { label: "Supplies / Consumables", icon: <Package size={16} /> },
  { label: "Vendor / Purchase", icon: <Truck size={16} /> },
  { label: "Other", icon: <FileText size={16} /> },
];

interface RequestItem {
  id: string;
  type: string;
  title: string;
  details: string;
  date: string;
  status: "Pending" | "Approved" | "Rejected";
}

const INITIAL_REQUESTS: RequestItem[] = [
  { id: "REQ-1", type: "Medicine Stock", title: "Paracetamol 650mg restock", details: "Need 100 units, current stock below threshold", date: "29 Jul 2026", status: "Pending" },
  { id: "REQ-2", type: "Medical Equipment", title: "Digital thermometer replacement", details: "Old unit malfunctioning", date: "25 Jul 2026", status: "Approved" },
];

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

export default function MedicalMyRequestsPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [requests, setRequests] = useState<RequestItem[]>(INITIAL_REQUESTS);
  const [type, setType] = useState(REQUEST_TYPES[0].label);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;
    const newRequest: RequestItem = {
      id: `REQ-${requests.length + 1}`,
      type,
      title: title.trim(),
      details: details.trim(),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Pending",
    };
    setRequests((prev) => [newRequest, ...prev]);
    setTitle("");
    setDetails("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Medical Officer Portal · My Requests" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px] flex items-center gap-2">
                <ClipboardList size={15} /> My Requests
              </h3>
              <button
                onClick={() => setShowForm(!showForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "New Request"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmit} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Create New Request</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Request Type</label>
                    <select className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
                      {REQUEST_TYPES.map((t) => (
                        <option key={t.label}>{t.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Request Title</label>
                    <input
                      className={inputClass}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Paracetamol 650mg restock"
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Details / Justification</label>
                    <textarea
                      className={`${inputClass} h-24 py-2 resize-none`}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="e.g. Need 100 units, current stock below threshold"
                      required
                    />
                  </div>
                </div>
                {success && <div className="mt-3"><InlineBanner tone="success" message="Request submitted successfully" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-slate-100 dark:divide-navy-700">
              {requests.map((r) => (
                <div key={r.id} className="p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-500/10 flex items-center justify-center text-sky-600 shrink-0">
                    {REQUEST_TYPES.find((t) => t.label === r.type)?.icon ?? <FileText size={16} />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{r.title}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400">{r.type} · {r.date}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{r.details}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                    r.status === "Pending"
                      ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                      : r.status === "Approved"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"
                      : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300"
                  }`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
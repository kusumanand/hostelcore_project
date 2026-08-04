"use client";

import { useEffect, useState } from "react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import PageSkeleton from "@/components/ui/PageSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import InlineBanner from "@/components/ui/InlineBanner";
import { ShieldAlert, Image as ImageIcon, Plus, X } from "lucide-react";
import { INCIDENTS, type IncidentStatus } from "@/lib/data/security-guard-data";

const STATUS_CLASS: Record<IncidentStatus, string> = {
  Reported: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Under Investigation": "bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

const inputClass =
  "w-full h-10 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 px-3 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition";
const labelClass = "text-[12.5px] font-medium text-slate-600 dark:text-slate-300 mb-1.5 block";

interface IncidentItem {
  id: string;
  title: string;
  category: string;
  reportedOn: string;
  status: IncidentStatus;
  location?: string;
  reportedBy?: string;
}

export default function SecurityIncidentsPage() {
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [incidents, setIncidents] = useState<IncidentItem[]>(INCIDENTS);
  const [category, setCategory] = useState("Unauthorized Entry");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [reportedBy, setReportedBy] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setError("Please describe the incident.");
    setError("");
    const newIncident: IncidentItem = {
      id: `INC-${incidents.length + 31}`,
      title: title.trim(),
      category,
      reportedOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Reported",
      ...(location.trim() ? { location: location.trim() } : {}),
      ...(reportedBy.trim() ? { reportedBy: reportedBy.trim() } : {}),
    };
    setIncidents((prev) => [newIncident, ...prev]);
    setTitle("");
    setLocation("");
    setReportedBy("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
    setShowForm(false);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-4">
      <WelcomeHeader subtitle="HostelCore · Security Guard Portal · Security Incidents" />
      {loading ? (
        <PageSkeleton rows={5} />
      ) : (
        <>
          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Report Incident</h3>
              <button
                onClick={() => setShowForm(!showForm)}
                className="gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 hover:brightness-105 transition"
              >
                {showForm ? <X size={14} /> : <Plus size={14} />} {showForm ? "Close" : "New Incident"}
              </button>
            </div>

            {showForm && (
              <form onSubmit={submit} className="p-5 border-b border-slate-100 dark:border-navy-700">
                <h4 className="text-[13px] font-semibold text-slate-800 dark:text-white mb-4">Report New Security Incident</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Incident Category</label>
                    <select className={inputClass} value={category} onChange={(e) => setCategory(e.target.value)}>
                      {["Theft", "Altercation", "Property Damage", "Unauthorized Entry", "Other"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input className={inputClass} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Block B, 2nd Floor" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Incident Description</label>
                    <textarea
                      className={`${inputClass} h-24 py-2 resize-none`}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Describe the incident in detail..."
                      required
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Reported By</label>
                    <input className={inputClass} value={reportedBy} onChange={(e) => setReportedBy(e.target.value)} placeholder="e.g. Vikram Singh" />
                  </div>
                  <div className="flex items-end">
                    <button className="w-full flex items-center justify-center gap-2 text-[12px] font-medium text-slate-500 dark:text-slate-400 border border-dashed border-slate-300 dark:border-navy-700 rounded-lg py-2.5 hover:border-gold/50 transition">
                      <ImageIcon size={14} /> Upload Images
                    </button>
                  </div>
                </div>
                {error && <div className="mt-3"><InlineBanner tone="error" message={error} /></div>}
                {success && <div className="mt-3"><InlineBanner tone="success" message="Incident reported and logged for investigation" /></div>}
                <div className="flex items-center justify-end gap-3 mt-4">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors">Cancel</button>
                  <button type="submit" className="gold-gradient text-navy-950 text-[13px] font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition flex items-center gap-2">
                    <Plus size={14} /> Submit Report
                  </button>
                </div>
              </form>
            )}
          </section>

          <section className="card">
            <div className="p-4 border-b border-slate-100 dark:border-navy-700"><h3 className="font-semibold text-slate-800 dark:text-white text-[13px]">Investigation Status & History</h3></div>
            {incidents.length === 0 ? (
              <div className="p-6"><EmptyState icon={<ShieldAlert size={20} />} title="No incidents reported" description="Incidents you report will be tracked here." /></div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-navy-700">
                {incidents.map((i) => (
                  <div key={i.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{i.title}</p>
                      <p className="text-[12px] text-slate-500 dark:text-slate-400">{i.category} · Reported {i.reportedOn}</p>
                      {i.location && <p className="text-[11px] text-slate-400 mt-0.5">Location: {i.location}</p>}
                      {i.reportedBy && <p className="text-[11px] text-slate-400">Reported by: {i.reportedBy}</p>}
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${STATUS_CLASS[i.status]}`}>{i.status}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
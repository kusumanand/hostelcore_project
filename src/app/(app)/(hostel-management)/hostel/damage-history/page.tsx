"use client";

import { useMemo, useState } from "react";
import {
  FileText, Search, CheckCircle2, Clock, AlertTriangle, XCircle,
  Eye, Edit3, Building2, IndianRupee, User, CalendarDays, Flag, Plus, X as XIcon,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type DamageStatus = "Reported" | "Assessed" | "Repairing" | "Resolved" | "Written Off";
type DamageSeverity = "Minor" | "Moderate" | "Major" | "Severe";

interface DamageRecord {
  id: string; item: string; location: string; roomNo: string;
  description: string; reportedBy: string; reportedDate: string;
  severity: DamageSeverity; status: DamageStatus;
  estimatedCost: number; actualCost?: number; assignedTo?: string;
  resolvedDate?: string; remarks?: string;
}

const INITIAL_DAMAGES: DamageRecord[] = [
  { id: "DMG-001", item: "Study Chair", location: "Block A", roomNo: "A-101", description: "Chair leg broken and unstable", reportedBy: "Amit Sharma", reportedDate: "24 Jul 2026", severity: "Minor", status: "Reported", estimatedCost: 800 },
  { id: "DMG-002", item: "Ceiling Fan", location: "Block B", roomNo: "B-204", description: "Fan making noise and wobbling", reportedBy: "Sneha Patel", reportedDate: "24 Jul 2026", severity: "Moderate", status: "Reported", estimatedCost: 1500 },
  { id: "DMG-003", item: "Window Glass", location: "Block C", roomNo: "C-302", description: "Window pane cracked due to storm", reportedBy: "Rahul Verma", reportedDate: "23 Jul 2026", severity: "Moderate", status: "Assessed", estimatedCost: 2000, assignedTo: "Mohit Patel", remarks: "Need to order custom size glass" },
  { id: "DMG-004", item: "Bed Frame", location: "Block A", roomNo: "A-110", description: "Bed frame wooden slat broken", reportedBy: "Priya Singh", reportedDate: "23 Jul 2026", severity: "Minor", status: "Repairing", estimatedCost: 500, assignedTo: "Mohit Patel" },
  { id: "DMG-005", item: "Water Pipe", location: "Block B", roomNo: "B-206", description: "Pipe burst under washbasin, water leakage", reportedBy: "Vikram Joshi", reportedDate: "22 Jul 2026", severity: "Major", status: "Resolved", estimatedCost: 3000, actualCost: 2500, assignedTo: "Mohit Patel", resolvedDate: "23 Jul 2026", remarks: "Replaced damaged pipe section" },
  { id: "DMG-006", item: "Door Lock", location: "Block A", roomNo: "A-102", description: "Main door lock jammed, key not working", reportedBy: "Priya M.", reportedDate: "22 Jul 2026", severity: "Minor", status: "Resolved", estimatedCost: 400, actualCost: 350, assignedTo: "Mohit Patel", resolvedDate: "22 Jul 2026" },
  { id: "DMG-007", item: "AC Outdoor Unit", location: "Block C", roomNo: "C-301", description: "Outdoor unit fan damaged", reportedBy: "Deepak P.", reportedDate: "21 Jul 2026", severity: "Severe", status: "Resolved", estimatedCost: 5000, actualCost: 4500, assignedTo: "Mohit Patel", resolvedDate: "23 Jul 2026", remarks: "Replaced fan motor" },
  { id: "DMG-008", item: "Wall Paint", location: "Block B", roomNo: "B-201", description: "Large water stain on wall due to pipe leak", reportedBy: "Vikram Joshi", reportedDate: "20 Jul 2026", severity: "Moderate", status: "Assessed", estimatedCost: 2000, remarks: "Need to fix pipe before painting" },
  { id: "DMG-009", item: "TV Unit", location: "Block A", roomNo: "A-201", description: "TV screen cracked - cause unknown", reportedBy: "Vikram S.", reportedDate: "19 Jul 2026", severity: "Major", status: "Written Off", estimatedCost: 15000, actualCost: 0, remarks: "Beyond economical repair" },
  { id: "DMG-010", item: "Washbasin", location: "Block C", roomNo: "C-305", description: "Washbasin cracked near drainage area", reportedBy: "Neha Gupta", reportedDate: "18 Jul 2026", severity: "Moderate", status: "Resolved", estimatedCost: 2500, actualCost: 2200, assignedTo: "Mohit Patel", resolvedDate: "20 Jul 2026" },
];

const severityColors: Record<DamageSeverity, string> = {
  Minor: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Moderate: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Major: "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300",
  Severe: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const statusColors: Record<DamageStatus, string> = {
  Reported: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Assessed: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Repairing: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Resolved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Written Off": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

export default function DamageHistoryPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DamageStatus | "All">("All");
  const [damages, setDamages] = useState<DamageRecord[]>(INITIAL_DAMAGES);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState<DamageRecord | null>(null);
  const [newForm, setNewForm] = useState({ item: "", location: "", roomNo: "", description: "", reportedBy: "", severity: "Minor" as DamageSeverity, estimatedCost: "", remarks: "" });

  const totalCost = damages.reduce((acc, d) => acc + (d.actualCost ?? d.estimatedCost), 0);
  const openCount = damages.filter((d) => d.status !== "Resolved" && d.status !== "Written Off").length;
  const resolvedCount = damages.filter((d) => d.status === "Resolved").length;
  const severeCount = damages.filter((d) => d.severity === "Severe").length;

  const filtered = useMemo(() => {
    return damages.filter((d) => {
      const mq = `${d.item} ${d.location} ${d.roomNo} ${d.description} ${d.reportedBy}`.toLowerCase().includes(query.toLowerCase());
      const ms = statusFilter === "All" || d.status === statusFilter;
      return mq && ms;
    });
  }, [query, statusFilter, damages]);

  const handleCreate = () => {
    if (!newForm.item || !newForm.location || !newForm.roomNo) return;
    const newRecord: DamageRecord = {
      id: `DMG-${String(damages.length + 1).padStart(3, "0")}`,
      item: newForm.item, location: newForm.location, roomNo: newForm.roomNo,
      description: newForm.description || "N/A", reportedBy: newForm.reportedBy || "System",
      reportedDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      severity: newForm.severity, status: "Reported",
      estimatedCost: parseInt(newForm.estimatedCost) || 0, remarks: newForm.remarks || undefined,
    };
    setDamages((prev) => [newRecord, ...prev]);
    setShowCreate(false);
    setNewForm({ item: "", location: "", roomNo: "", description: "", reportedBy: "", severity: "Minor", estimatedCost: "", remarks: "" });
  };

  const handleStatusUpdate = (id: string, newStatus: DamageStatus) => {
    setDamages((prev) => prev.map((d) => d.id === id ? { ...d, status: newStatus, resolvedDate: newStatus === "Resolved" ? new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : d.resolvedDate } : d));
  };

  const handleDelete = (id: string) => {
    setDamages((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Hostel Management · Damage History" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<FileText size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Records" value={String(damages.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Open Cases" value={String(openCount)} delta="Pending resolution" deltaTone="down" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value={String(resolvedCount)} delta={`${Math.round((resolvedCount / damages.length) * 100)}% rate`} deltaTone="up" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Total Cost" value={`₹${(totalCost / 1000).toFixed(1)}K`} delta="All damages" deltaTone="neutral" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Damage Records</h2><p className="mt-0.5 text-[12px] text-slate-500">{filtered.length} records</p></div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"><Plus size={16} /> Add Damage</button>
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search damages..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as DamageStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option><option value="Reported">Reported</option><option value="Assessed">Assessed</option><option value="Repairing">Repairing</option><option value="Resolved">Resolved</option><option value="Written Off">Written Off</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Damaged Item</th><th className="px-4 py-3 font-semibold">Location</th><th className="px-4 py-3 font-semibold">Reported By</th><th className="px-4 py-3 font-semibold">Severity</th><th className="px-4 py-3 font-semibold">Cost</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((d) => (
                <tr key={d.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3"><p className="font-semibold text-slate-700 dark:text-slate-100">{d.item}</p><p className="text-[11px] text-slate-400 max-w-[200px] truncate">{d.description}</p></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-1.5"><Building2 size={12} className="text-gold" /><div><p className="font-medium text-slate-700 dark:text-slate-200">{d.location}</p><p className="text-[11px] text-slate-400">{d.roomNo}</p></div></div></td>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">{d.reportedBy.split(" ").map((p) => p[0]).join("")}</span><div><p className="font-medium text-slate-700 dark:text-slate-200">{d.reportedBy}</p><p className="text-[10px] text-slate-400">{d.reportedDate}</p></div></div></td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${severityColors[d.severity]}`}><Flag size={10} />{d.severity}</span></td>
                  <td className="px-4 py-3 font-semibold text-slate-700">₹{(d.actualCost ?? d.estimatedCost).toLocaleString()}</td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[d.status]}`}>{d.status === "Resolved" ? <CheckCircle2 size={12} /> : d.status === "Written Off" ? <XCircle size={12} /> : <Clock size={12} />}{d.status}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => setShowDetail(d)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><Eye size={14} className="text-slate-500" /></button>
                      {d.status === "Reported" && <button onClick={() => handleStatusUpdate(d.id, "Assessed")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20 transition" title="Assess"><CheckCircle2 size={14} className="text-blue-600" /></button>}
                      {d.status === "Assessed" && <button onClick={() => handleStatusUpdate(d.id, "Repairing")} className="rounded-lg border border-amber-200 p-1.5 hover:bg-amber-50 dark:border-amber-800 dark:hover:bg-amber-900/20 transition" title="Start Repair"><AlertTriangle size={14} className="text-amber-600" /></button>}
                      {(d.status === "Repairing" || d.status === "Assessed") && <button onClick={() => handleStatusUpdate(d.id, "Resolved")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-900/20 transition" title="Resolve"><CheckCircle2 size={14} className="text-emerald-600" /></button>}
                      <button onClick={() => handleDelete(d.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition"><XCircle size={14} className="text-rose-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No damage records match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add Damage Record</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Damaged Item</label><input value={newForm.item} onChange={(e) => setNewForm({...newForm, item: e.target.value})} placeholder="e.g. Chair" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Severity</label>
                  <select value={newForm.severity} onChange={(e) => setNewForm({...newForm, severity: e.target.value as DamageSeverity})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Minor">Minor</option><option value="Moderate">Moderate</option><option value="Major">Major</option><option value="Severe">Severe</option>
                  </select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Location</label><input value={newForm.location} onChange={(e) => setNewForm({...newForm, location: e.target.value})} placeholder="Block" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Room No</label><input value={newForm.roomNo} onChange={(e) => setNewForm({...newForm, roomNo: e.target.value})} placeholder="A-101" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Description</label><textarea value={newForm.description} onChange={(e) => setNewForm({...newForm, description: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Reported By</label><input value={newForm.reportedBy} onChange={(e) => setNewForm({...newForm, reportedBy: e.target.value})} placeholder="Staff name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Est. Cost (₹)</label><input type="number" value={newForm.estimatedCost} onChange={(e) => setNewForm({...newForm, estimatedCost: e.target.value})} placeholder="0" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Remarks</label><textarea value={newForm.remarks} onChange={(e) => setNewForm({...newForm, remarks: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreate} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Save Record</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Damage Details</h3>
              <button onClick={() => setShowDetail(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-slate-500 uppercase">{showDetail.id}</span><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[showDetail.status]}`}>{showDetail.status}</span></div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{showDetail.item}</h4>
              <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{showDetail.description}</p>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Location</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.location} - {showDetail.roomNo}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Reported By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.reportedBy}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Severity</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.severity}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Est. Cost</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">₹{showDetail.estimatedCost.toLocaleString()}</p></div>
                {showDetail.actualCost !== undefined && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Actual Cost</p><p className="text-[13px] text-emerald-600 mt-1 font-semibold">₹{showDetail.actualCost.toLocaleString()}</p></div>}
                {showDetail.assignedTo && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Assigned To</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.assignedTo}</p></div>}
                {showDetail.resolvedDate && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Resolved Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.resolvedDate}</p></div>}
              </div>
              {showDetail.remarks && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Remarks</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{showDetail.remarks}</p></div>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  X,
  CheckCircle2,
  XCircle,
  Clock,
  Coffee,
  Sun,
  Moon,
  Salad,
  AlertTriangle,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import { SPECIAL_DIET_REQUESTS, getAllResidents, type SpecialDietRequest } from "@/lib/data/meal-management-data";
import type { MealCategory } from "@/lib/data/menu-data";

const STATUS_STYLES: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300 border-amber-200",
  Approved: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 border-blue-200",
  Rejected: "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300 border-red-200",
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 border-emerald-200",
  Expired: "bg-slate-50 text-slate-500 dark:bg-slate-500/10 dark:text-slate-300 border-slate-200",
};

export default function SpecialDietRequestPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [requests, setRequests] = useState(SPECIAL_DIET_REQUESTS);

  const [formResident, setFormResident] = useState("");
  const [formDietType, setFormDietType] = useState("");
  const [formReason, setFormReason] = useState("");
  const [formMedical, setFormMedical] = useState("");
  const [formStartDate, setFormStartDate] = useState(new Date().toISOString().split("T")[0]);
  const [formEndDate, setFormEndDate] = useState("");

  const residents = getAllResidents();

  const filtered = useMemo(() =>
    requests.filter(r =>
      (r.residentName.toLowerCase().includes(search.toLowerCase()) || r.dietType.toLowerCase().includes(search.toLowerCase())) &&
      (statusFilter === "All" || r.status === statusFilter)
    ), [search, statusFilter, requests]);

  const stats = useMemo(() => ({
    total: requests.length,
    active: requests.filter(r => r.status === "Active").length,
    pending: requests.filter(r => r.status === "Pending").length,
    expired: requests.filter(r => r.status === "Expired").length,
  }), [requests]);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const handleSubmit = () => {
    if (!formResident || !formDietType) { showToast("Please fill required fields", false); return; }
    const resident = residents.find(r => r.id === formResident)!;
    const newReq: SpecialDietRequest = {
      id: `SDR-${String(requests.length + 1).padStart(3, "0")}`,
      residentId: formResident,
      residentName: resident.name,
      roomNo: resident.room,
      dietType: formDietType,
      reason: formReason,
      medicalCondition: formMedical || undefined,
      startDate: formStartDate,
      endDate: formEndDate || formStartDate,
      status: "Pending",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setRequests([newReq, ...requests]);
    showToast("Special diet request submitted", true);
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormResident(""); setFormDietType(""); setFormReason(""); setFormMedical(""); setFormEndDate("");
  };

  const handleAction = (id: string, action: "Approved" | "Rejected") => {
    setRequests(requests.map(r =>
      r.id === id ? { ...r, status: action, approvedBy: "Mess Manager", approvedAt: new Date().toISOString().split("T")[0] } : r
    ));
    showToast(`Request ${action.toLowerCase()}`, true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Special Diet Request" />

      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Salad size={18} />} iconColor="#7C3AED" iconBg="#EDE9FE" label="Total Requests" value={String(stats.total)} delta="All diet requests" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#D1FAE5" label="Active" value={String(stats.active)} delta="Currently active" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#D97706" iconBg="#FEF3C7" label="Pending" value={String(stats.pending)} delta="Awaiting approval" deltaTone="neutral" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#6B7280" iconBg="#F3F4F6" label="Expired" value={String(stats.expired)} delta="Needs renewal" deltaTone="down" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="relative">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or diet..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          </label>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
            <option value="All">All Status</option>
            <option value="Pending">Pending</option><option value="Approved">Approved</option>
            <option value="Active">Active</option><option value="Rejected">Rejected</option><option value="Expired">Expired</option>
          </select>
        </div>
        <button onClick={() => setShowModal(true)} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[13px] font-semibold">
          <Plus size={16} />New Diet Request
        </button>
      </div>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Resident</th>
                <th className="px-4 py-3 font-semibold">Diet Type</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Medical Condition</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map(r => (
                <tr key={r.id} className="text-[12px] text-slate-600 dark:text-slate-300">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                        {r.residentName.split(" ").map(p => p[0]).join("")}
                      </span>
                      <div><p className="font-semibold text-slate-700 dark:text-slate-100">{r.residentName}</p><p className="text-[11px] text-slate-400">{r.roomNo}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border bg-purple-100 text-purple-700 border-purple-200"><Salad size={12} />{r.dietType}</span></td>
                  <td className="px-4 py-3 max-w-[200px]"><p className="truncate">{r.reason}</p></td>
                  <td className="px-4 py-3">{r.medicalCondition || "—"}</td>
                  <td className="px-4 py-3"><p className="text-[11px] text-slate-400">{r.startDate} to {r.endDate}</p></td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border ${STATUS_STYLES[r.status]}`}>
                      {r.status === "Active" ? <CheckCircle2 size={12} /> : r.status === "Pending" ? <Clock size={12} /> : <XCircle size={12} />}{r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {r.status === "Pending" && (
                      <div className="flex gap-1">
                        <button onClick={() => handleAction(r.id, "Approved")} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50"><CheckCircle2 size={14} className="text-emerald-600" /></button>
                        <button onClick={() => handleAction(r.id, "Rejected")} className="rounded-lg border border-red-200 p-1.5 hover:bg-red-50"><XCircle size={14} className="text-red-500" /></button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No diet requests found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-800 rounded-2xl shadow-xl w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div><h2 className="text-[15px] font-bold text-slate-800 dark:text-white">Special Diet Request</h2><p className="text-[12px] text-slate-500 mt-0.5">Request dietary accommodation</p></div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100"><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Resident</label>
                <select value={formResident} onChange={e => setFormResident(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="">Select Resident</option>
                  {residents.map(r => <option key={r.id} value={r.id}>{r.name} ({r.room})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Diet Type</label>
                <select value={formDietType} onChange={e => setFormDietType(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="">Select Diet Type</option>
                  <option value="Lactose-Free">Lactose-Free</option>
                  <option value="Gluten-Free">Gluten-Free</option>
                  <option value="Diabetic">Diabetic</option>
                  <option value="Low-Sodium">Low-Sodium</option>
                  <option value="High-Protein">High-Protein</option>
                  <option value="Low-Fat">Low-Fat</option>
                  <option value="Vegan">Vegan</option>
                  <option value="Jain">Jain</option>
                  <option value="Eggetarian">Eggetarian</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Reason</label>
                <textarea value={formReason} onChange={e => setFormReason(e.target.value)} placeholder="Describe the dietary requirement..." className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold min-h-[60px]" />
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 mb-1">Medical Condition (optional)</label>
                <input type="text" value={formMedical} onChange={e => setFormMedical(e.target.value)} placeholder="e.g. Lactose Intolerance" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">Start Date</label>
                  <input type="date" value={formStartDate} onChange={e => setFormStartDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 mb-1">End Date</label>
                  <input type="date" value={formEndDate} onChange={e => setFormEndDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-[12px] font-semibold text-slate-600">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 rounded-lg gold-gradient text-navy-950 text-[12px] font-semibold">Submit Request</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

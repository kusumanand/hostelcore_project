"use client";

import { useMemo, useState } from "react";
import {
  ClipboardList, Search, CheckCircle2, Clock, AlertTriangle, XCircle,
  Eye, Edit3, Building2, IndianRupee, CalendarDays, User, FileText, Phone, Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type AMCStatus = "Active" | "Expiring Soon" | "Expired" | "Under Renewal" | "Cancelled";
type ServiceType = "Comprehensive" | "Non-Comprehensive" | "Parts Only" | "Labor Only";

interface AMCContract {
  id: string; vendorName: string; vendorContact: string; vendorPhone: string;
  serviceType: ServiceType; equipment: string; location: string;
  startDate: string; endDate: string; contractValue: number;
  paymentFrequency: "Monthly" | "Quarterly" | "Half-Yearly" | "Yearly";
  status: AMCStatus; lastRenewalDate?: string; nextRenewalDate?: string; remarks?: string;
}

const INITIAL_CONTRACTS: AMCContract[] = [
  { id: "AMC-001", vendorName: "CoolTech Solutions", vendorContact: "Rajesh Mehta", vendorPhone: "+91 98765 10001", serviceType: "Comprehensive", equipment: "AC Units (All Blocks)", location: "Block A, B, C", startDate: "01 Jan 2026", endDate: "31 Dec 2026", contractValue: 240000, paymentFrequency: "Quarterly", status: "Active", lastRenewalDate: "01 Jan 2026", nextRenewalDate: "01 Jan 2027" },
  { id: "AMC-002", vendorName: "SecureGuard Systems", vendorContact: "Amit Kapoor", vendorPhone: "+91 98765 10002", serviceType: "Comprehensive", equipment: "Fire Extinguishers & Smoke Detectors", location: "All Blocks", startDate: "15 Mar 2026", endDate: "14 Mar 2027", contractValue: 96000, paymentFrequency: "Half-Yearly", status: "Active", lastRenewalDate: "15 Mar 2026", nextRenewalDate: "15 Mar 2027" },
  { id: "AMC-003", vendorName: "PowerGen Services", vendorContact: "Suresh Reddy", vendorPhone: "+91 98765 10003", serviceType: "Comprehensive", equipment: "Diesel Generator", location: "Generator Room", startDate: "01 Jun 2025", endDate: "31 May 2026", contractValue: 60000, paymentFrequency: "Yearly", status: "Expired", lastRenewalDate: "01 Jun 2025", remarks: "Awaiting new quotation" },
  { id: "AMC-004", vendorName: "AquaPure Systems", vendorContact: "Priya Nair", vendorPhone: "+91 98765 10004", serviceType: "Non-Comprehensive", equipment: "Water Purifiers (10 units)", location: "Kitchen & Common Areas", startDate: "01 Jul 2026", endDate: "30 Jun 2027", contractValue: 36000, paymentFrequency: "Quarterly", status: "Active", lastRenewalDate: "01 Jul 2026", nextRenewalDate: "01 Jul 2027" },
  { id: "AMC-005", vendorName: "LiftTech Elevators", vendorContact: "Vikram Singh", vendorPhone: "+91 98765 10005", serviceType: "Comprehensive", equipment: "Elevator / Lift", location: "New Girls Block", startDate: "01 Jan 2026", endDate: "31 Dec 2026", contractValue: 120000, paymentFrequency: "Quarterly", status: "Active", lastRenewalDate: "01 Jan 2026", nextRenewalDate: "01 Jan 2027" },
  { id: "AMC-006", vendorName: "PestFree India", vendorContact: "Rohan Desai", vendorPhone: "+91 98765 10006", serviceType: "Non-Comprehensive", equipment: "Pest Control Treatment", location: "All Blocks", startDate: "01 Aug 2026", endDate: "31 Jul 2027", contractValue: 48000, paymentFrequency: "Monthly", status: "Active", lastRenewalDate: "01 Aug 2026", nextRenewalDate: "01 Aug 2027" },
  { id: "AMC-007", vendorName: "ElectroSafe Engineers", vendorContact: "Anita Sharma", vendorPhone: "+91 98765 10007", serviceType: "Parts Only", equipment: "Electrical Panels & Switchgear", location: "Main Switch Room", startDate: "01 Apr 2026", endDate: "31 Mar 2027", contractValue: 72000, paymentFrequency: "Half-Yearly", status: "Active", lastRenewalDate: "01 Apr 2026", nextRenewalDate: "01 Apr 2027" },
  { id: "AMC-008", vendorName: "CoolTech Solutions", vendorContact: "Rajesh Mehta", vendorPhone: "+91 98765 10001", serviceType: "Labor Only", equipment: "Plumbing Maintenance", location: "All Blocks", startDate: "01 Feb 2026", endDate: "31 Jan 2027", contractValue: 60000, paymentFrequency: "Quarterly", status: "Active", lastRenewalDate: "01 Feb 2026", nextRenewalDate: "01 Feb 2027" },
  { id: "AMC-009", vendorName: "SafeNet Security", vendorContact: "Karan Joshi", vendorPhone: "+91 98765 10009", serviceType: "Comprehensive", equipment: "CCTV Cameras & System", location: "All Blocks", startDate: "01 Sep 2025", endDate: "31 Aug 2026", contractValue: 144000, paymentFrequency: "Quarterly", status: "Expiring Soon", lastRenewalDate: "01 Sep 2025", nextRenewalDate: "01 Sep 2026", remarks: "Renewal notice sent" },
  { id: "AMC-010", vendorName: "SolarTech Energy", vendorContact: "Neha Gupta", vendorPhone: "+91 98765 10010", serviceType: "Comprehensive", equipment: "Solar Water Heating System", location: "Rooftop - All Blocks", startDate: "01 Oct 2025", endDate: "30 Sep 2026", contractValue: 84000, paymentFrequency: "Half-Yearly", status: "Expiring Soon", lastRenewalDate: "01 Oct 2025", nextRenewalDate: "01 Oct 2026", remarks: "Negotiating new rates" },
];

const statusColors: Record<AMCStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Expiring Soon": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Expired: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Under Renewal": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const typeColors: Record<ServiceType, string> = {
  Comprehensive: "bg-emerald-50 text-emerald-700", "Non-Comprehensive": "bg-blue-50 text-blue-700",
  "Parts Only": "bg-amber-50 text-amber-700", "Labor Only": "bg-purple-50 text-purple-700",
};

export default function AmcTrackingPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AMCStatus | "All">("All");
  const [contracts, setContracts] = useState<AMCContract[]>(INITIAL_CONTRACTS);
  const [showCreate, setShowCreate] = useState(false);
  const [showDetail, setShowDetail] = useState<AMCContract | null>(null);
  const [newForm, setNewForm] = useState({ vendorName: "", vendorContact: "", vendorPhone: "", serviceType: "Comprehensive" as ServiceType, equipment: "", location: "", startDate: "", endDate: "", contractValue: "", paymentFrequency: "Quarterly" as AMCContract["paymentFrequency"], remarks: "" });

  const activeCount = contracts.filter((c) => c.status === "Active").length;
  const expiringCount = contracts.filter((c) => c.status === "Expiring Soon").length;
  const expiredCount = contracts.filter((c) => c.status === "Expired").length;
  const totalValue = contracts.reduce((acc, c) => acc + c.contractValue, 0);

  const filtered = useMemo(() => {
    return contracts.filter((c) => {
      const mq = `${c.vendorName} ${c.equipment} ${c.location} ${c.vendorContact}`.toLowerCase().includes(query.toLowerCase());
      const ms = statusFilter === "All" || c.status === statusFilter;
      return mq && ms;
    });
  }, [query, statusFilter, contracts]);

  const handleCreate = () => {
    if (!newForm.vendorName || !newForm.equipment || !newForm.contractValue) return;
    const newContract: AMCContract = {
      id: `AMC-${String(contracts.length + 1).padStart(3, "0")}`,
      vendorName: newForm.vendorName, vendorContact: newForm.vendorContact || "N/A",
      vendorPhone: newForm.vendorPhone || "N/A", serviceType: newForm.serviceType,
      equipment: newForm.equipment, location: newForm.location || "N/A",
      startDate: newForm.startDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      endDate: newForm.endDate || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      contractValue: parseInt(newForm.contractValue) || 0, paymentFrequency: newForm.paymentFrequency,
      status: "Active", remarks: newForm.remarks || undefined,
    };
    setContracts((prev) => [newContract, ...prev]);
    setShowCreate(false);
    setNewForm({ vendorName: "", vendorContact: "", vendorPhone: "", serviceType: "Comprehensive", equipment: "", location: "", startDate: "", endDate: "", contractValue: "", paymentFrequency: "Quarterly", remarks: "" });
  };

  const handleStatusUpdate = (id: string, status: AMCStatus) => {
    setContracts((prev) => prev.map((c) => c.id === id ? { ...c, status } : c));
  };

  const handleDelete = (id: string) => {
    setContracts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · AMC Tracking" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<ClipboardList size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Contracts" value={String(contracts.length)} delta="All AMCs" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Active" value={String(activeCount)} delta="In force" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Expiring Soon" value={String(expiringCount)} delta="Needs renewal" deltaTone="neutral" />
        <StatCard icon={<IndianRupee size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Total Value" value={`₹${(totalValue / 1000).toFixed(1)}K`} delta="Annual contracts" deltaTone="neutral" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div><h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">AMC Contracts</h2><p className="mt-0.5 text-[12px] text-slate-500">{filtered.length} contracts</p></div>
          <div className="flex flex-col sm:flex-row gap-2">
            <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition"><Plus size={16} /> Add Contract</button>
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search vendor..." className="w-full sm:w-52 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as AMCStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option><option value="Active">Active</option><option value="Expiring Soon">Expiring Soon</option><option value="Expired">Expired</option><option value="Under Renewal">Under Renewal</option><option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Vendor</th><th className="px-4 py-3 font-semibold">Equipment</th><th className="px-4 py-3 font-semibold">Service Type</th><th className="px-4 py-3 font-semibold">Period</th><th className="px-4 py-3 font-semibold">Value</th><th className="px-4 py-3 font-semibold">Payment</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filtered.map((c) => (
                <tr key={c.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3"><div><p className="font-semibold text-slate-700 dark:text-slate-100">{c.vendorName}</p><p className="text-[11px] text-slate-400 flex items-center gap-1"><Phone size={10} />{c.vendorPhone}</p></div></td>
                  <td className="px-4 py-3"><p className="font-medium text-slate-700 dark:text-slate-200">{c.equipment}</p><p className="text-[11px] text-slate-400">{c.location}</p></td>
                  <td className="px-4 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${typeColors[c.serviceType]}`}>{c.serviceType}</span></td>
                  <td className="px-4 py-3"><p className="text-slate-700 dark:text-slate-200">{c.startDate}</p><p className="text-[11px] text-slate-400">to {c.endDate}</p></td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">₹{c.contractValue.toLocaleString()}</td>
                  <td className="px-4 py-3 text-slate-500">{c.paymentFrequency}</td>
                  <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[c.status]}`}>{c.status === "Active" ? <CheckCircle2 size={12} /> : c.status === "Expiring Soon" ? <AlertTriangle size={12} /> : c.status === "Expired" ? <XCircle size={12} /> : <Clock size={12} />}{c.status}</span></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => setShowDetail(c)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><Eye size={14} className="text-slate-500" /></button>
                      {c.status === "Expired" && <button onClick={() => handleStatusUpdate(c.id, "Under Renewal")} className="rounded-lg border border-blue-200 p-1.5 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-900/20 transition" title="Renew"><AlertTriangle size={14} className="text-blue-600" /></button>}
                      <button onClick={() => handleDelete(c.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20 transition"><XCircle size={14} className="text-rose-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={8} className="px-4 py-10 text-center text-sm text-slate-400">No contracts match the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Add AMC Contract</h3>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Vendor Name</label><input value={newForm.vendorName} onChange={(e) => setNewForm({...newForm, vendorName: e.target.value})} placeholder="Vendor name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Service Type</label>
                  <select value={newForm.serviceType} onChange={(e) => setNewForm({...newForm, serviceType: e.target.value as ServiceType})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Comprehensive">Comprehensive</option><option value="Non-Comprehensive">Non-Comprehensive</option><option value="Parts Only">Parts Only</option><option value="Labor Only">Labor Only</option>
                  </select></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Contact Person</label><input value={newForm.vendorContact} onChange={(e) => setNewForm({...newForm, vendorContact: e.target.value})} placeholder="Contact name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Phone</label><input value={newForm.vendorPhone} onChange={(e) => setNewForm({...newForm, vendorPhone: e.target.value})} placeholder="+91 XXXXXXXXXX" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Equipment / Service</label><input value={newForm.equipment} onChange={(e) => setNewForm({...newForm, equipment: e.target.value})} placeholder="e.g. AC Units" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Start Date</label><input type="date" value={newForm.startDate} onChange={(e) => setNewForm({...newForm, startDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">End Date</label><input type="date" value={newForm.endDate} onChange={(e) => setNewForm({...newForm, endDate: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Contract Value (₹)</label><input type="number" value={newForm.contractValue} onChange={(e) => setNewForm({...newForm, contractValue: e.target.value})} placeholder="0" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
                <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Payment Frequency</label>
                  <select value={newForm.paymentFrequency} onChange={(e) => setNewForm({...newForm, paymentFrequency: e.target.value as AMCContract["paymentFrequency"]})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200">
                    <option value="Monthly">Monthly</option><option value="Quarterly">Quarterly</option><option value="Half-Yearly">Half-Yearly</option><option value="Yearly">Yearly</option>
                  </select></div>
              </div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Location</label><input value={newForm.location} onChange={(e) => setNewForm({...newForm, location: e.target.value})} placeholder="Service location" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200" /></div>
              <div><label className="text-[11px] font-semibold text-slate-500 uppercase">Remarks</label><textarea value={newForm.remarks} onChange={(e) => setNewForm({...newForm, remarks: e.target.value})} rows={2} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200 resize-none" /></div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleCreate} className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">Save Contract</button>
                <button onClick={() => setShowCreate(false)} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Contract Details</h3>
              <button onClick={() => setShowDetail(null)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between"><span className="text-[11px] font-semibold text-slate-500 uppercase">{showDetail.id}</span><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[showDetail.status]}`}>{showDetail.status}</span></div>
              <h4 className="text-[16px] font-semibold text-slate-800 dark:text-white">{showDetail.vendorName}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Contact</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.vendorContact}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Phone</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.vendorPhone}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Equipment</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.equipment}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Service Type</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.serviceType}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Start Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.startDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">End Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.endDate}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Contract Value</p><p className="text-[13px] text-emerald-600 mt-1 font-semibold">₹{showDetail.contractValue.toLocaleString()}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Payment Frequency</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{showDetail.paymentFrequency}</p></div>
              </div>
              {showDetail.remarks && <div><p className="text-[11px] font-semibold text-slate-500 uppercase">Remarks</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3 mt-1">{showDetail.remarks}</p></div>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

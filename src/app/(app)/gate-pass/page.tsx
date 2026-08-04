"use client";

import { useState, useEffect } from "react";
import {
  DoorOpen,
  Plus,
  Search,
  QrCode,
  CheckCircle2,
  XCircle,
  Clock,
  User,
  Calendar,
  ShieldCheck,
  FileText,
  Printer,
  Download,
  RefreshCw,
  AlertTriangle,
  Eye,
  X,
  Loader2,
  Building2,
  LogIn,
  LogOut,
  ScanLine,
} from "lucide-react";

type PassType = "Leave" | "Entry" | "Exit" | "Visitor" | "Emergency";
type PassStatus = "PENDING" | "APPROVED" | "DENIED" | "CHECKED_IN" | "CHECKED_OUT" | "EXPIRED" | "CANCELLED";

interface GatePass {
  id: string;
  passNumber: string;
  residentName: string;
  residentId: string;
  roomNo: string;
  type: PassType;
  purpose: string;
  fromDate: string;
  toDate: string;
  fromTime: string;
  toTime: string;
  status: PassStatus;
  approvedBy: string;
  checkedInAt: string | null;
  checkedOutAt: string | null;
  createdAt: string;
}

const initialPasses: GatePass[] = [
  { id: "GP-001", passNumber: "GP-2026-0001", residentName: "Amit Sharma", residentId: "RST-1001", roomNo: "A-101", type: "Leave", purpose: "Weekend home visit", fromDate: "2026-08-04", toDate: "2026-08-06", fromTime: "17:00", toTime: "20:00", status: "CHECKED_OUT", approvedBy: "Warden Kumar", checkedInAt: null, checkedOutAt: "2026-08-04 17:15", createdAt: "2026-08-03" },
  { id: "GP-002", passNumber: "GP-2026-0002", residentName: "Priya Singh", residentId: "RST-1002", roomNo: "B-204", type: "Entry", purpose: "Doctor appointment outside hostel", fromDate: "2026-08-04", toDate: "2026-08-04", fromTime: "09:00", toTime: "12:00", status: "CHECKED_IN", approvedBy: "Warden Kumar", checkedInAt: "2026-08-04 09:10", checkedOutAt: "2026-08-04 11:45", createdAt: "2026-08-03" },
  { id: "GP-003", passNumber: "GP-2026-0003", residentName: "Rahul Verma", residentId: "RST-1003", roomNo: "C-302", type: "Exit", purpose: "Market shopping", fromDate: "2026-08-04", toDate: "2026-08-04", fromTime: "15:00", toTime: "18:00", status: "APPROVED", approvedBy: "Warden Kumar", checkedInAt: null, checkedOutAt: null, createdAt: "2026-08-04" },
  { id: "GP-004", passNumber: "GP-2026-0004", residentName: "Sneha Patel", residentId: "RST-1004", roomNo: "B-206", type: "Visitor", purpose: "Parents visiting", fromDate: "2026-08-05", toDate: "2026-08-05", fromTime: "11:00", toTime: "16:00", status: "PENDING", approvedBy: "", checkedInAt: null, checkedOutAt: null, createdAt: "2026-08-04" },
  { id: "GP-005", passNumber: "GP-2026-0005", residentName: "Vikram Joshi", residentId: "RST-1005", roomNo: "B-208", type: "Emergency", purpose: "Family emergency - urgent travel", fromDate: "2026-08-04", toDate: "2026-08-05", fromTime: "20:00", toTime: "06:00", status: "APPROVED", approvedBy: "Security Dept", checkedInAt: null, checkedOutAt: null, createdAt: "2026-08-04" },
  { id: "GP-006", passNumber: "GP-2026-0006", residentName: "Neha Gupta", residentId: "RST-1006", roomNo: "A-302", type: "Leave", purpose: "Sick leave - home rest", fromDate: "2026-08-03", toDate: "2026-08-05", fromTime: "14:00", toTime: "10:00", status: "EXPIRED", approvedBy: "Warden Kumar", checkedInAt: "2026-08-03 14:30", checkedOutAt: "2026-08-05 10:20", createdAt: "2026-08-03" },
];

const STATUS_STYLES: Record<PassStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
  APPROVED: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
  DENIED: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
  CHECKED_IN: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
  CHECKED_OUT: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-300",
  EXPIRED: "bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-500/10 dark:text-gray-400",
  CANCELLED: "bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-500/10 dark:text-gray-400",
};

const TYPE_STYLES: Record<PassType, string> = {
  Leave: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300",
  Entry: "bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-300",
  Exit: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-300",
  Visitor: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-300",
  Emergency: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
};

const RESIDENTS = [
  { id: "RST-1001", name: "Amit Sharma", room: "A-101" },
  { id: "RST-1002", name: "Priya Singh", room: "B-204" },
  { id: "RST-1003", name: "Rahul Verma", room: "C-302" },
  { id: "RST-1004", name: "Sneha Patel", room: "B-206" },
  { id: "RST-1005", name: "Vikram Joshi", room: "B-208" },
  { id: "RST-1006", name: "Neha Gupta", room: "A-302" },
  { id: "RST-1007", name: "Rohit Singh", room: "C-101" },
  { id: "RST-1008", name: "Priya Mehta", room: "C-102" },
];

export default function GatePassPage() {
  const [passes, setPasses] = useState<GatePass[]>(initialPasses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [showModal, setShowModal] = useState(false);
  const [showQr, setShowQr] = useState<string | null>(null);
  const [selectedPass, setSelectedPass] = useState<GatePass | null>(null);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({ show: false, msg: "", ok: true });
  const [view, setView] = useState<"list" | "detail">("list");

  // Form state
  const [formResident, setFormResident] = useState("");
  const [formType, setFormType] = useState<PassType>("Exit");
  const [formPurpose, setFormPurpose] = useState("");
  const [formFromDate, setFormFromDate] = useState(new Date().toISOString().split("T")[0]);
  const [formToDate, setFormToDate] = useState(new Date().toISOString().split("T")[0]);
  const [formFromTime, setFormFromTime] = useState("09:00");
  const [formToTime, setFormToTime] = useState("18:00");

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hostelcore-gate-passes");
      if (saved) setPasses(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem("hostelcore-gate-passes", JSON.stringify(passes)); } catch {}
  }, [passes]);

  const filtered = passes.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch = p.residentName.toLowerCase().includes(q) || p.residentId.toLowerCase().includes(q) || p.passNumber.toLowerCase().includes(q) || p.roomNo.toLowerCase().includes(q);
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    const matchType = typeFilter === "ALL" || p.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  const stats = {
    pending: passes.filter((p) => p.status === "PENDING").length,
    approved: passes.filter((p) => p.status === "APPROVED").length,
    checkedIn: passes.filter((p) => p.status === "CHECKED_IN").length,
    checkedOut: passes.filter((p) => p.status === "CHECKED_OUT").length,
    total: passes.length,
  };

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const handleCreate = () => {
    if (!formResident) { showToast("Please select a resident", false); return; }
    const resident = RESIDENTS.find((r) => r.id === formResident)!;
    const newPass: GatePass = {
      id: `GP-${String(passes.length + 1).padStart(3, "0")}`,
      passNumber: `GP-2026-${String(passes.length + 1).padStart(4, "0")}`,
      residentName: resident.name,
      residentId: resident.id,
      roomNo: resident.room,
      type: formType,
      purpose: formPurpose || "General purpose",
      fromDate: formFromDate,
      toDate: formToDate,
      fromTime: formFromTime,
      toTime: formToTime,
      status: "PENDING",
      approvedBy: "",
      checkedInAt: null,
      checkedOutAt: null,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setPasses([newPass, ...passes]);
    showToast(`Gate pass ${newPass.passNumber} created`, true);
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormResident("");
    setFormType("Exit");
    setFormPurpose("");
    setFormFromDate(new Date().toISOString().split("T")[0]);
    setFormToDate(new Date().toISOString().split("T")[0]);
    setFormFromTime("09:00");
    setFormToTime("18:00");
  };

  const handleCheckIn = (id: string) => {
    setPasses((prev) => prev.map((p) => p.id === id ? { ...p, status: "CHECKED_IN", checkedInAt: new Date().toLocaleString() } : p));
    showToast("Resident checked in successfully", true);
  };

  const handleCheckOut = (id: string) => {
    setPasses((prev) => prev.map((p) => p.id === id ? { ...p, status: "CHECKED_OUT", checkedOutAt: new Date().toLocaleString() } : p));
    showToast("Resident checked out successfully", true);
  };

  const openDetail = (p: GatePass) => {
    setSelectedPass(p);
    setView("detail");
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      {toast.show && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${toast.ok ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-red-50 border-red-200 text-red-700"}`}>
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}{toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <DoorOpen size={22} className="text-gold" />
            Gate Pass Management
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Manage resident entry, exit, and leave passes</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => { setSearch(""); setStatusFilter("ALL"); setTypeFilter("ALL"); }} className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-600 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-navy-700 transition-all">
            <RefreshCw size={14} /> Reset
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20 transition-all">
            <Plus size={16} /> New Gate Pass
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        <StatCard label="Total Passes" value={stats.total} icon={<FileText size={16} />} color="text-slate-700 dark:text-white" bg="bg-slate-50 dark:bg-navy-800/60" />
        <StatCard label="Pending" value={stats.pending} icon={<Clock size={16} />} color="text-amber-600" bg="bg-amber-50 dark:bg-amber-500/10" />
        <StatCard label="Approved" value={stats.approved} icon={<CheckCircle2 size={16} />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-500/10" />
        <StatCard label="Checked In" value={stats.checkedIn} icon={<LogIn size={16} />} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-500/10" />
        <StatCard label="Checked Out" value={stats.checkedOut} icon={<LogOut size={16} />} color="text-purple-600" bg="bg-purple-50 dark:bg-purple-500/10" />
        <StatCard label="Today" value={passes.filter((p) => p.fromDate === new Date().toISOString().split("T")[0]).length} icon={<Calendar size={16} />} color="text-gold" bg="bg-gold/10" />
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, ID, room, pass #..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold/50">
            <option value="ALL">All Status</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="CHECKED_IN">Checked In</option>
            <option value="CHECKED_OUT">Checked Out</option>
            <option value="EXPIRED">Expired</option>
            <option value="DENIED">Denied</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold/50">
            <option value="ALL">All Types</option>
            <option value="Leave">Leave</option>
            <option value="Entry">Entry</option>
            <option value="Exit">Exit</option>
            <option value="Visitor">Visitor</option>
            <option value="Emergency">Emergency</option>
          </select>
        </div>
      </div>

      {/* Passes List */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="card p-10 text-center">
            <DoorOpen size={40} className="mx-auto text-slate-300 dark:text-navy-500 mb-3" />
            <p className="text-slate-500 text-[14px]">No gate passes found.</p>
          </div>
        ) : (
          filtered.map((p) => {
            const stc = STATUS_STYLES[p.status];
            const tpc = TYPE_STYLES[p.type];
            return (
              <div key={p.id} className="card p-4 hover:shadow-md transition-all cursor-pointer" onClick={() => openDetail(p)}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0">
                    {p.type === "Leave" ? <Calendar size={18} className="text-indigo-500" /> : p.type === "Entry" ? <LogIn size={18} className="text-green-500" /> : p.type === "Exit" ? <LogOut size={18} className="text-orange-500" /> : p.type === "Visitor" ? <User size={18} className="text-cyan-500" /> : <AlertTriangle size={18} className="text-red-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-mono text-slate-400 bg-slate-50 dark:bg-navy-700 px-1.5 py-0.5 rounded">{p.passNumber}</span>
                      <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">{p.residentName}</h3>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${tpc}`}>{p.type}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${stc}`}>{p.status.replace("_", " ")}</span>
                    </div>
                    <p className="text-[12px] text-slate-500 mt-1">{p.purpose}</p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1"><Building2 size={12} /> {p.roomNo}</span>
                      <span className="flex items-center gap-1"><Calendar size={12} /> {p.fromDate} → {p.toDate}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {p.fromTime} - {p.toTime}</span>
                      {p.checkedInAt && <span className="flex items-center gap-1"><LogIn size={12} /> {p.checkedInAt}</span>}
                      {p.checkedOutAt && <span className="flex items-center gap-1"><LogOut size={12} /> {p.checkedOutAt}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={(e) => { e.stopPropagation(); setShowQr(p.id); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition-all" title="Show QR"><QrCode size={14} /></button>
                    <button onClick={(e) => { e.stopPropagation(); handleCheckIn(p.id); }} disabled={p.status !== "APPROVED"} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-green-500 hover:bg-green-50 disabled:opacity-30 transition-all" title="Check In"><LogIn size={14} /></button>
                    <button onClick={(e) => { e.stopPropagation(); handleCheckOut(p.id); }} disabled={p.status !== "CHECKED_IN"} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-purple-500 hover:bg-purple-50 disabled:opacity-30 transition-all" title="Check Out"><LogOut size={14} /></button>
                    <button onClick={(e) => { e.stopPropagation(); openDetail(p); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-blue-50 transition-all"><Eye size={14} /></button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* QR Modal */}
      {showQr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowQr(null)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-bold text-slate-800 dark:text-white">Gate Pass QR Code</h3>
              <button onClick={() => setShowQr(null)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800"><X size={16} className="text-slate-400" /></button>
            </div>
            <div className="flex flex-col items-center gap-4">
              <div className="w-48 h-48 rounded-xl bg-slate-100 dark:bg-navy-800 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-navy-600">
                <QrCode size={120} className="text-slate-800 dark:text-white" />
              </div>
              <div className="text-center">
                <p className="text-[13px] font-bold text-slate-800 dark:text-white">{passes.find((p) => p.id === showQr)?.passNumber}</p>
                <p className="text-[11px] text-slate-500">{passes.find((p) => p.id === showQr)?.residentName}</p>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gold text-navy-950 text-xs font-semibold"><Printer size={14} /> Print</button>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-600 text-xs font-semibold"><Download size={14} /> Download</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Pass Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-xl w-full max-w-lg mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <h2 className="text-[15px] font-bold text-slate-800 dark:text-white">New Gate Pass</h2>
                <p className="text-[12px] text-slate-500 mt-0.5">Issue a pass for resident movement</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800"><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">Resident</label>
                <select value={formResident} onChange={(e) => setFormResident(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  <option value="">Select Resident</option>
                  {RESIDENTS.map((r) => <option key={r.id} value={r.id}>{r.name} ({r.room})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">Pass Type</label>
                <div className="grid grid-cols-5 gap-1.5">
                  {(["Leave", "Entry", "Exit", "Visitor", "Emergency"] as PassType[]).map((t) => (
                    <button key={t} type="button" onClick={() => setFormType(t)} className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${formType === t ? "bg-gold/10 border-gold text-gold" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:border-slate-300"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">Purpose</label>
                <input value={formPurpose} onChange={(e) => setFormPurpose(e.target.value)} placeholder="e.g. Weekend home visit" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">From Date</label>
                  <input type="date" value={formFromDate} onChange={(e) => setFormFromDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">To Date</label>
                  <input type="date" value={formToDate} onChange={(e) => setFormToDate(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">From Time</label>
                  <input type="time" value={formFromTime} onChange={(e) => setFormFromTime(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">To Time</label>
                  <input type="time" value={formToTime} onChange={(e) => setFormToTime(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 p-5 border-t border-slate-100 dark:border-navy-700/60">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg border border-slate-200 dark:border-navy-600 text-[12px] font-semibold text-slate-600 dark:text-slate-300">Cancel</button>
              <button onClick={handleCreate} className="px-4 py-2 rounded-lg bg-gold text-navy-950 text-[12px] font-semibold">Create Pass</button>
            </div>
          </div>
        </div>
      )}

      <div className="text-center text-[12px] text-slate-400 pt-2 pb-1">{passes.length} total passes | Gate Pass Module</div>
    </main>
  );
}

function StatCard({ label, value, icon, color, bg }: { label: string; value: number; icon: React.ReactNode; color: string; bg: string }) {
  return (
    <div className={`card p-3 ${bg}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{label}</p>
          <p className={`text-xl font-bold mt-0.5 ${color}`}>{value}</p>
        </div>
        <div className={`text-slate-400 dark:text-slate-500`}>{icon}</div>
      </div>
    </div>
  );
}
"use client";

import { useMemo, useState } from "react";
import { Calendar, Clock, CheckCircle2, XCircle, Ban, AlertTriangle, Plus, Eye, X } from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type LeaveType = "Sick Leave" | "Casual Leave" | "Earned Leave" | "Maternity Leave" | "Paternity Leave" | "Unpaid Leave";
type LeaveStatus = "Pending" | "Approved" | "Rejected" | "Cancelled";

interface LeaveRequest {
  id: string;
  leaveType: LeaveType;
  fromDate: string;
  toDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
  approvedBy?: string;
  remarks?: string;
}

const LEAVE_TYPES: LeaveType[] = ["Sick Leave", "Casual Leave", "Earned Leave", "Maternity Leave", "Paternity Leave", "Unpaid Leave"];

const MY_LEAVES: LeaveRequest[] = [
  { id: "LV-001", leaveType: "Casual Leave", fromDate: "25 Jul 2026", toDate: "26 Jul 2026", days: 2, reason: "Personal family event", status: "Approved", appliedOn: "20 Jul 2026", approvedBy: "Hostel Director", remarks: "Approved as per policy" },
  { id: "LV-002", leaveType: "Sick Leave", fromDate: "22 Jul 2026", toDate: "23 Jul 2026", days: 2, reason: "Fever and body pain", status: "Approved", appliedOn: "21 Jul 2026", approvedBy: "Vikram Sharma", remarks: "Medical certificate required" },
  { id: "LV-003", leaveType: "Earned Leave", fromDate: "01 Aug 2026", toDate: "05 Aug 2026", days: 5, reason: "Annual vacation planned", status: "Pending", appliedOn: "21 Jul 2026" },
  { id: "LV-004", leaveType: "Casual Leave", fromDate: "28 Jul 2026", toDate: "28 Jul 2026", days: 1, reason: "Doctor appointment", status: "Pending", appliedOn: "21 Jul 2026" },
  { id: "LV-005", leaveType: "Sick Leave", fromDate: "18 Jul 2026", toDate: "20 Jul 2026", days: 3, reason: "Food poisoning", status: "Rejected", appliedOn: "17 Jul 2026", approvedBy: "Vikram Sharma", remarks: "Insufficient staff coverage during peak hours" },
  { id: "LV-006", leaveType: "Earned Leave", fromDate: "10 Aug 2026", toDate: "20 Aug 2026", days: 11, reason: "Annual leave with family trip", status: "Pending", appliedOn: "21 Jul 2026" },
];

const statusColors: Record<LeaveStatus, string> = {
  Pending: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  Cancelled: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

const statusIcons: Record<LeaveStatus, React.ReactNode> = {
  Pending: <Clock size={14} />,
  Approved: <CheckCircle2 size={14} />,
  Rejected: <XCircle size={14} />,
  Cancelled: <Ban size={14} />,
};

const leaveTypeColors: Record<LeaveType, string> = {
  "Sick Leave": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Casual Leave": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Earned Leave": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Maternity Leave": "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  "Paternity Leave": "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300",
  "Unpaid Leave": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
};

export default function EmployeeLeavePage() {
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState<LeaveRequest | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | "All">("All");
  const [newLeave, setNewLeave] = useState({ leaveType: "Casual Leave" as LeaveType, fromDate: "", toDate: "", reason: "" });

  const pendingCount = MY_LEAVES.filter((l) => l.status === "Pending").length;
  const approvedCount = MY_LEAVES.filter((l) => l.status === "Approved").length;
  const totalDays = MY_LEAVES.filter((l) => l.status === "Approved").reduce((acc, l) => acc + l.days, 0);

  const filteredLeaves = useMemo(() => {
    return MY_LEAVES.filter((l) => {
      const matchesQuery = `${l.leaveType} ${l.reason}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || l.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  const openDetail = (l: LeaveRequest) => {
    setSelectedLeave(l);
    setShowDetail(true);
  };

  const handleApply = () => {
    setShowApplyForm(false);
    setNewLeave({ leaveType: "Casual Leave", fromDate: "", toDate: "", reason: "" });
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="Employee Self Service · My Leave" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<Calendar size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Leaves" value={String(MY_LEAVES.length)} delta="All time" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pendingCount)} delta="Awaiting approval" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Approved" value={String(approvedCount)} delta={`${totalDays} days total`} deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Rejected" value={String(MY_LEAVES.filter((l) => l.status === "Rejected").length)} delta="Not approved" deltaTone="down" />
      </div>

      <section className="card p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">My Leave Balance</h2>
          <button onClick={() => setShowApplyForm(true)} className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[12px] font-semibold px-4 py-2 rounded-lg hover:brightness-105 transition">
            <Plus size={14} /> Apply Leave
          </button>
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Sick Leave</p>
            <p className="text-lg font-bold text-rose-600 dark:text-rose-400">6</p>
            <p className="text-[10px] text-slate-400">days remaining</p>
          </div>
          <div className="p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Casual Leave</p>
            <p className="text-lg font-bold text-blue-600 dark:text-blue-400">8</p>
            <p className="text-[10px] text-slate-400">days remaining</p>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/30">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Earned Leave</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">15</p>
            <p className="text-[10px] text-slate-400">days remaining</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-800/30">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Unpaid Leave</p>
            <p className="text-lg font-bold text-slate-600 dark:text-slate-400">0</p>
            <p className="text-[10px] text-slate-400">days remaining</p>
          </div>
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">My Leave History</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredLeaves.length} record(s)</p>
          </div>
          <div className="flex gap-2">
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search leaves..." className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as LeaveStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Leave Type</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
                <th className="px-4 py-3 font-semibold">Days</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Applied On</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredLeaves.map((l) => (
                <tr key={l.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${leaveTypeColors[l.leaveType]}`}>{l.leaveType}</span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-slate-700 dark:text-slate-200">{l.fromDate}</p>
                    <p className="text-[11px] text-slate-400">to {l.toDate}</p>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{l.days}</td>
                  <td className="px-4 py-3 max-w-[200px] truncate text-slate-500 dark:text-slate-400">{l.reason}</td>
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{l.appliedOn}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[l.status]}`}>
                      {statusIcons[l.status]} {l.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => openDetail(l)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details">
                      <Eye size={14} className="text-slate-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {showApplyForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Apply for Leave</h3>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Leave Type</label>
                <select value={newLeave.leaveType} onChange={(e) => setNewLeave({ ...newLeave, leaveType: e.target.value as LeaveType })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                  {LEAVE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">From Date</label>
                  <input type="date" value={newLeave.fromDate} onChange={(e) => setNewLeave({ ...newLeave, fromDate: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">To Date</label>
                  <input type="date" value={newLeave.toDate} onChange={(e) => setNewLeave({ ...newLeave, toDate: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reason</label>
                <textarea value={newLeave.reason} onChange={(e) => setNewLeave({ ...newLeave, reason: e.target.value })} rows={3} className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200 resize-none" placeholder="Enter reason for leave..." />
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 dark:border-navy-700/60 flex gap-3 justify-end">
              <button onClick={() => setShowApplyForm(false)} className="px-4 py-2 text-[12px] font-semibold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:text-slate-300 dark:hover:bg-navy-800 transition">Cancel</button>
              <button onClick={handleApply} className="px-4 py-2 text-[12px] font-semibold gold-gradient text-navy-950 rounded-lg hover:brightness-105 transition">Submit Request</button>
            </div>
          </div>
        </div>
      )}

      {showDetail && selectedLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Leave Details</h3>
              <button onClick={() => setShowDetail(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><X size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${leaveTypeColors[selectedLeave.leaveType]}`}>{selectedLeave.leaveType}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedLeave.status]}`}>
                  {statusIcons[selectedLeave.status]} {selectedLeave.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="From Date" value={selectedLeave.fromDate} />
                <ProfileField label="To Date" value={selectedLeave.toDate} />
                <ProfileField label="Total Days" value={`${selectedLeave.days} day${selectedLeave.days > 1 ? "s" : ""}`} />
                <ProfileField label="Applied On" value={selectedLeave.appliedOn} />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Reason</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedLeave.reason}</p>
              </div>
              {selectedLeave.approvedBy && <ProfileField label="Approved By" value={selectedLeave.approvedBy} />}
              {selectedLeave.remarks && (
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Remarks</p>
                  <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedLeave.remarks}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
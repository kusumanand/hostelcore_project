"use client";

import { useMemo, useState } from "react";
import {
  Calendar,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Ban,
  FileText,
  ChevronDown,
  Filter,
  Plus,
  User,
  ThumbsUp,
  ThumbsDown,
  Eye,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";

type LeaveType = "Sick Leave" | "Casual Leave" | "Earned Leave" | "Maternity Leave" | "Paternity Leave" | "Unpaid Leave";
type LeaveStatus = "Pending" | "Approved" | "Rejected" | "Cancelled";

interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  department: string;
  role: string;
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

const LEAVE_TYPES: LeaveType[] = [
  "Sick Leave",
  "Casual Leave",
  "Earned Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Unpaid Leave",
];

const INITIAL_LEAVE_DATA: LeaveRequest[] = [
  { id: "LV-001", staffId: "STF-2001", staffName: "Vikram Sharma", department: "Administration", role: "Warden", leaveType: "Casual Leave", fromDate: "25 Jul 2026", toDate: "26 Jul 2026", days: 2, reason: "Personal family event", status: "Approved", appliedOn: "20 Jul 2026", approvedBy: "Hostel Director", remarks: "Approved as per policy" },
  { id: "LV-002", staffId: "STF-2003", staffName: "Anjali Singh", department: "Operations", role: "Housekeeping", leaveType: "Sick Leave", fromDate: "22 Jul 2026", toDate: "23 Jul 2026", days: 2, reason: "Fever and body pain", status: "Approved", appliedOn: "21 Jul 2026", approvedBy: "Vikram Sharma", remarks: "Medical certificate required" },
  { id: "LV-003", staffId: "STF-2004", staffName: "Mohit Patel", department: "Maintenance", role: "Maintenance", leaveType: "Earned Leave", fromDate: "01 Aug 2026", toDate: "05 Aug 2026", days: 5, reason: "Annual vacation planned", status: "Pending", appliedOn: "21 Jul 2026" },
  { id: "LV-004", staffId: "STF-2005", staffName: "Priya Verma", department: "Administration", role: "Support Staff", leaveType: "Casual Leave", fromDate: "28 Jul 2026", toDate: "28 Jul 2026", days: 1, reason: "Doctor appointment", status: "Pending", appliedOn: "21 Jul 2026" },
  { id: "LV-005", staffId: "STF-2006", staffName: "Deepak Singh", department: "Mess Operations", role: "Cook", leaveType: "Sick Leave", fromDate: "18 Jul 2026", toDate: "20 Jul 2026", days: 3, reason: "Food poisoning", status: "Rejected", appliedOn: "17 Jul 2026", approvedBy: "Vikram Sharma", remarks: "Insufficient staff coverage during peak hours" },
  { id: "LV-006", staffId: "STF-2002", staffName: "Rajesh Kumar", department: "Security", role: "Security Guard", leaveType: "Casual Leave", fromDate: "15 Jul 2026", toDate: "15 Jul 2026", days: 1, reason: "Personal work", status: "Approved", appliedOn: "12 Jul 2026", approvedBy: "Vikram Sharma" },
  { id: "LV-007", staffId: "STF-2001", staffName: "Vikram Sharma", department: "Administration", role: "Warden", leaveType: "Earned Leave", fromDate: "10 Aug 2026", toDate: "20 Aug 2026", days: 11, reason: "Annual leave with family trip", status: "Pending", appliedOn: "21 Jul 2026" },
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

function getLeaveBalance(staffId: string, data: LeaveRequest[]) {
  return {
    sick: 6,
    casual: 8,
    earned: 15,
    unpaid: 0,
    totalUsed: data.filter((l) => l.staffId === staffId && l.status === "Approved").reduce((acc, l) => acc + l.days, 0),
  };
}

export default function LeaveManagementPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeaveStatus | "All">("All");
  const [typeFilter, setTypeFilter] = useState<LeaveType | "All">("All");
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(STAFF[0].id);
  const [leaveData, setLeaveData] = useState<LeaveRequest[]>(INITIAL_LEAVE_DATA);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const pendingCount = leaveData.filter((l) => l.status === "Pending").length;
  const approvedCount = leaveData.filter((l) => l.status === "Approved").length;
  const rejectedCount = leaveData.filter((l) => l.status === "Rejected").length;
  const totalDays = leaveData.filter((l) => l.status === "Approved").reduce((acc, l) => acc + l.days, 0);

  const filteredRequests = useMemo(() => {
    return leaveData.filter((req) => {
      const matchesQuery = `${req.staffName} ${req.staffId} ${req.leaveType} ${req.department} ${req.reason}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || req.status === statusFilter;
      const matchesType = typeFilter === "All" || req.leaveType === typeFilter;
      return matchesQuery && matchesStatus && matchesType;
    });
  }, [query, statusFilter, typeFilter, leaveData]);

  const handleApprove = (id: string) => {
    setLeaveData(prev => prev.map(req =>
      req.id === id ? { ...req, status: "Approved", approvedBy: "Admin", remarks: "Approved by management" } : req
    ));
    if (selectedRequest?.id === id) {
      setSelectedRequest(prev => prev ? { ...prev, status: "Approved", approvedBy: "Admin", remarks: "Approved by management" } : null);
    }
  };

  const handleReject = () => {
    if (rejectingId) {
      setLeaveData(prev => prev.map(req =>
        req.id === rejectingId ? { ...req, status: "Rejected", approvedBy: "Admin", remarks: rejectReason || "Rejected by management" } : req
      ));
      if (selectedRequest?.id === rejectingId) {
        setSelectedRequest(prev => prev ? { ...prev, status: "Rejected", approvedBy: "Admin", remarks: rejectReason || "Rejected by management" } : null);
      }
    }
    setShowRejectModal(false);
    setRejectingId(null);
    setRejectReason("");
  };

  const openDetail = (req: LeaveRequest) => {
    setSelectedRequest(req);
    setShowDetailModal(true);
  };

  const openRejectModal = (id: string) => {
    setRejectingId(id);
    setShowRejectModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · HR · Leave Management" />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<FileText size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Requests" value={String(leaveData.length)} delta="Current month" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pendingCount)} delta="Awaiting approval" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Approved" value={String(approvedCount)} delta={`${totalDays} days total`} deltaTone="up" />
        <StatCard icon={<XCircle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Rejected" value={String(rejectedCount)} delta="Not approved" deltaTone="down" />
      </div>

      {/* Reject Reason Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Reject Leave Request</h3>
              <button onClick={() => { setShowRejectModal(false); setRejectingId(null); }} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reason for Rejection</label>
                <textarea
                  value={rejectReason}
                  onChange={e => setRejectReason(e.target.value)}
                  placeholder="Enter reason for rejection..."
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
                  rows={4}
                />
              </div>
              <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                <button onClick={handleReject} className="flex-1 flex items-center justify-center gap-2 bg-rose-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-700 transition">
                  <ThumbsDown size={16} />
                  Confirm Reject
                </button>
                <button onClick={() => { setShowRejectModal(false); setRejectingId(null); }} className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Leave Requests Table */}
        <section className="card overflow-hidden lg:col-span-2">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Leave Requests</h2>
              <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">Showing {filteredRequests.length} of {leaveData.length} requests</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="relative">
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search employee or reason..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as LeaveStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as LeaveType | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
                <option value="All">All Types</option>
                {LEAVE_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Employee</th>
                  <th className="px-4 py-3 font-semibold">Leave Type</th>
                  <th className="px-4 py-3 font-semibold">Duration</th>
                  <th className="px-4 py-3 font-semibold">Days</th>
                  <th className="px-4 py-3 font-semibold">Reason</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filteredRequests.map((req) => (
                  <tr key={req.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {req.staffName.split(" ").map((p) => p[0]).join("")}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-100">{req.staffName}</p>
                          <p className="text-[11px] text-slate-400">{req.staffId} · {req.department}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${leaveTypeColors[req.leaveType]}`}>{req.leaveType}</span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-700 dark:text-slate-200">{req.fromDate}</p>
                      <p className="text-[11px] text-slate-400">to {req.toDate}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{req.days}</span>
                    </td>
                    <td className="px-4 py-3 max-w-[200px] truncate text-slate-500 dark:text-slate-400">{req.reason}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[req.status]}`}>
                        {statusIcons[req.status]}
                        {req.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openDetail(req)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details">
                          <Eye size={14} className="text-slate-500" />
                        </button>
                        {req.status === "Pending" && (
                          <>
                            <button onClick={() => handleApprove(req.id)} className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Approve">
                              <ThumbsUp size={14} className="text-emerald-600" />
                            </button>
                            <button onClick={() => openRejectModal(req.id)} className="rounded-lg border border-rose-200 p-1.5 hover:bg-rose-50 dark:border-rose-700/30 dark:hover:bg-rose-900/20 transition" title="Reject">
                              <ThumbsDown size={14} className="text-rose-600" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {!filteredRequests.length && (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No leave requests match the selected filters.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Leave Balances Sidebar */}
        <section className="card p-5">
          <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <User size={16} className="text-gold" />
            Leave Balances
          </h2>
          <div className="space-y-3">
            <select value={selectedStaff} onChange={(e) => setSelectedStaff(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              {STAFF.map((staff) => (
                <option key={staff.id} value={staff.id}>{staff.name} ({staff.id})</option>
              ))}
            </select>
            {(() => {
              const staff = STAFF.find((s) => s.id === selectedStaff);
              const balance = getLeaveBalance(selectedStaff, leaveData);
              return (
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-rose-50/50 dark:bg-rose-900/10 border border-rose-100 dark:border-rose-800/30">
                    <span className="text-[13px] text-slate-700 dark:text-slate-200">Sick Leave</span>
                    <span className="text-[13px] font-bold text-rose-600 dark:text-rose-400">{balance.sick} days</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30">
                    <span className="text-[13px] text-slate-700 dark:text-slate-200">Casual Leave</span>
                    <span className="text-[13px] font-bold text-blue-600 dark:text-blue-400">{balance.casual} days</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-800/30">
                    <span className="text-[13px] text-slate-700 dark:text-slate-200">Earned Leave</span>
                    <span className="text-[13px] font-bold text-emerald-600 dark:text-emerald-400">{balance.earned} days</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50/50 dark:bg-slate-900/10 border border-slate-100 dark:border-slate-800/30">
                    <span className="text-[13px] text-slate-700 dark:text-slate-200">Unpaid Leave</span>
                    <span className="text-[13px] font-bold text-slate-600 dark:text-slate-400">{balance.unpaid} days</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-navy-700/60">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">Total Used</span>
                      <span className="text-[13px] font-bold text-gold-dark dark:text-gold">{balance.totalUsed} days</span>
                    </div>
                    {staff && <p className="mt-2 text-[11px] text-slate-400">{staff.name} has used {balance.totalUsed} leave days this year</p>}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      </div>

      {/* Leave Detail Modal */}
      {showDetailModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Leave Request Details</h3>
              <button onClick={() => setShowDetailModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition">
                <XCircle size={16} className="text-slate-500" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
                  {selectedRequest.staffName.split(" ").map((p) => p[0]).join("")}
                </span>
                <div>
                  <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedRequest.staffName}</h4>
                  <p className="text-[12px] text-slate-500">{selectedRequest.staffId} · {selectedRequest.role}</p>
                </div>
                <span className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedRequest.status]}`}>
                  {statusIcons[selectedRequest.status]}
                  {selectedRequest.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <ProfileField label="Leave Type" value={selectedRequest.leaveType} />
                <ProfileField label="Department" value={selectedRequest.department} />
                <ProfileField label="From Date" value={selectedRequest.fromDate} />
                <ProfileField label="To Date" value={selectedRequest.toDate} />
                <ProfileField label="Total Days" value={`${selectedRequest.days} day${selectedRequest.days > 1 ? "s" : ""}`} />
                <ProfileField label="Applied On" value={selectedRequest.appliedOn} />
              </div>
              <div className="pt-2">
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Reason</p>
                <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedRequest.reason}</p>
              </div>
              {selectedRequest.approvedBy && (
                <div className="pt-2">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Approved By</p>
                  <p className="text-[13px] text-slate-700 dark:text-slate-200">{selectedRequest.approvedBy}</p>
                </div>
              )}
              {selectedRequest.remarks && (
                <div className="pt-2">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Remarks</p>
                  <p className="text-[13px] text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-navy-800/50 rounded-lg p-3">{selectedRequest.remarks}</p>
                </div>
              )}
              {selectedRequest.status === "Pending" && (
                <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  <button onClick={() => { handleApprove(selectedRequest.id); setShowDetailModal(false); }} className="flex-1 flex items-center justify-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition">
                    <ThumbsUp size={16} />
                    Approve
                  </button>
                  <button onClick={() => { setShowDetailModal(false); openRejectModal(selectedRequest.id); }} className="flex-1 flex items-center justify-center gap-2 border border-rose-200 text-rose-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-50 dark:border-rose-700/30 dark:hover:bg-rose-900/20 transition">
                    <ThumbsDown size={16} />
                    Reject
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
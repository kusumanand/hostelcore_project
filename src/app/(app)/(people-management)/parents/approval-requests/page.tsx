"use client";

import { useState, useMemo } from "react";
import {
  ClipboardCheck,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  X,
  ChevronRight,
  Calendar,
  User,
  FileText,
  AlertCircle,
  CheckCheck,
  MessageSquare,
  Eye,
  ThumbsUp,
  ThumbsDown,
  Plus,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

interface ApprovalRequest {
  id: string;
  parentId: string;
  parentName: string;
  student: string;
  type: "Weekend Outing" | "Leave" | "Medical" | "Room Change" | "Document Request" | "Fee Extension" | "Other";
  description: string;
  submittedDate: string;
  status: "Pending" | "Approved" | "Rejected";
  approvedBy?: string;
  approvedDate?: string;
  rejectionReason?: string;
  priority: "Normal" | "High" | "Urgent";
  documents: number;
}

const initialRequests: ApprovalRequest[] = [
  { id: "APR-001", parentId: "PAR001", parentName: "Rajesh Sharma", student: "Aarav Sharma", type: "Weekend Outing", description: "Requesting permission for Aarav to visit home this weekend (16-17 July).", submittedDate: "14 Jul 2026", status: "Pending", priority: "Normal", documents: 0 },
  { id: "APR-002", parentId: "PAR003", parentName: "Anil Gupta", student: "Ananya Gupta", type: "Medical", description: "Ananya has a scheduled doctor's appointment on 18 July. Requesting leave from 9 AM to 2 PM.", submittedDate: "13 Jul 2026", status: "Approved", approvedBy: "Hostel Director", approvedDate: "13 Jul 2026", priority: "High", documents: 1 },
  { id: "APR-003", parentId: "PAR005", parentName: "Rakesh Verma", student: "Neha Verma", type: "Room Change", description: "Requesting to change Neha's room from G-105 to G-108 due to noise issues.", submittedDate: "12 Jul 2026", status: "Pending", priority: "Normal", documents: 0 },
  { id: "APR-004", parentId: "PAR002", parentName: "Priya Sharma", student: "Aarav Sharma", type: "Document Request", description: "Requesting a copy of Aarav's hostel fee receipt for the current academic year.", submittedDate: "11 Jul 2026", status: "Approved", approvedBy: "Accounts Dept", approvedDate: "12 Jul 2026", priority: "Normal", documents: 0 },
  { id: "APR-005", parentId: "PAR004", parentName: "Sunita Gupta", student: "Ananya Gupta", type: "Fee Extension", description: "Requesting a 1-week extension for the July fee payment due to financial constraints.", submittedDate: "10 Jul 2026", status: "Rejected", rejectionReason: "Extension policy requires application at least 2 weeks before due date.", priority: "Urgent", documents: 1 },
  { id: "APR-006", parentId: "PAR006", parentName: "Kavita Singh", student: "Rohan Singh", type: "Leave", description: "Rohan needs to attend a family wedding from 20-25 July. Requesting leave for 5 days.", submittedDate: "09 Jul 2026", status: "Pending", priority: "High", documents: 1 },
  { id: "APR-007", parentId: "PAR001", parentName: "Rajesh Sharma", student: "Aarav Sharma", type: "Medical", description: "Aarav has been advised physiotherapy sessions twice a week. Requesting permission for external visits.", submittedDate: "08 Jul 2026", status: "Approved", approvedBy: "Health Center", approvedDate: "09 Jul 2026", priority: "High", documents: 2 },
  { id: "APR-008", parentId: "PAR005", parentName: "Rakesh Verma", student: "Neha Verma", type: "Other", description: "Requesting permission for Neha to participate in an inter-hostel debate competition on 19 July.", submittedDate: "07 Jul 2026", status: "Rejected", rejectionReason: "Event clashes with scheduled academic activities.", priority: "Normal", documents: 0 },
];

const typeStyle: Record<string, string> = {
  "Weekend Outing": "bg-blue-50 text-blue-700",
  "Leave": "bg-amber-50 text-amber-700",
  "Medical": "bg-rose-50 text-rose-700",
  "Room Change": "bg-purple-50 text-purple-700",
  "Document Request": "bg-cyan-50 text-cyan-700",
  "Fee Extension": "bg-orange-50 text-orange-700",
  "Other": "bg-slate-50 text-slate-700",
};

const statusStyle: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Rejected: "bg-rose-50 text-rose-700",
};

const priorityStyle: Record<string, string> = {
  Normal: "bg-slate-50 text-slate-600",
  High: "bg-orange-50 text-orange-700",
  Urgent: "bg-rose-50 text-rose-700",
};

export default function ApprovalRequestsPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedRequest, setSelectedRequest] = useState<ApprovalRequest | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const q = search.toLowerCase();
      const matchesSearch = !q || r.parentName.toLowerCase().includes(q) || r.student.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
      const matchesType = typeFilter === "All" || r.type === typeFilter;
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [requests, search, typeFilter, statusFilter]);

  const stats = [
    { label: "Total Requests", value: requests.length, icon: ClipboardCheck, color: "#4338CA", bg: "#EEF0FD" },
    { label: "Pending", value: requests.filter(r => r.status === "Pending").length, icon: Clock, color: "#D97706", bg: "#FEF3C7" },
    { label: "Approved", value: requests.filter(r => r.status === "Approved").length, icon: CheckCircle, color: "#059669", bg: "#E6F7EF" },
    { label: "Rejected", value: requests.filter(r => r.status === "Rejected").length, icon: XCircle, color: "#E11D48", bg: "#FDE9ED" },
  ];

  const handleApprove = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: "Approved" as const, approvedBy: "Hostel Director", approvedDate: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) } : r));
  };

  const handleReject = (id: string) => {
    const reason = prompt("Enter rejection reason:");
    if (reason) {
      setRequests(prev => prev.map(r => r.id === id ? { ...r, status: "Rejected" as const, rejectionReason: reason } : r));
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Approval Requests" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} icon={<s.icon size={18} />} iconColor={s.color} iconBg={s.bg} label={s.label} value={String(s.value)} delta="" deltaTone="neutral" />
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by parent, student, or description..." className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40" />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Types</option>
            <option>Weekend Outing</option>
            <option>Leave</option>
            <option>Medical</option>
            <option>Room Change</option>
            <option>Document Request</option>
            <option>Fee Extension</option>
            <option>Other</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="text-[12px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-500 dark:text-slate-400">
            <option>All Status</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {filteredRequests.map((req) => (
            <div key={req.id} className="p-4 hover:bg-gold/5 dark:hover:bg-navy-700/30 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0" onClick={() => { setSelectedRequest(req); setShowDetail(true); }}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950 shrink-0">
                      {req.parentName.split(" ").map(n => n[0]).slice(0, 2).join("")}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[14px] text-slate-800 dark:text-white">{req.parentName}</h3>
                      <p className="text-[11px] text-slate-400">{req.student} · {req.id}</p>
                    </div>
                  </div>
                  <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200 mt-2">{req.type}</p>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{req.description}</p>
                  <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${typeStyle[req.type]}`}>{req.type}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusStyle[req.status]}`}>{req.status}</span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${priorityStyle[req.priority]}`}>{req.priority}</span>
                    <span className="text-[11px] text-slate-400"><Calendar size={12} className="inline mr-1" />{req.submittedDate}</span>
                    {req.documents > 0 && <span className="text-[11px] text-slate-400">{req.documents} document(s)</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1 ml-2 shrink-0">
                  {req.status === "Pending" && (
                    <>
                      <button onClick={() => handleApprove(req.id)} className="p-2 hover:bg-emerald-50 rounded dark:hover:bg-emerald-900/20" title="Approve">
                        <ThumbsUp size={16} className="text-emerald-500" />
                      </button>
                      <button onClick={() => handleReject(req.id)} className="p-2 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20" title="Reject">
                        <ThumbsDown size={16} className="text-rose-500" />
                      </button>
                    </>
                  )}
                  <button onClick={() => { setSelectedRequest(req); setShowDetail(true); }} className="p-2 hover:bg-slate-100 rounded dark:hover:bg-navy-700" title="View Details">
                    <Eye size={16} className="text-slate-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredRequests.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-400">No approval requests found.</div>
          )}
        </div>
      </div>

      {/* Detail Drawer */}
      {showDetail && selectedRequest && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={() => setShowDetail(false)}>
          <div onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
              <div>
                <p className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedRequest.parentName}</p>
                <p className="text-[12px] text-slate-400">{selectedRequest.id}</p>
              </div>
              <button onClick={() => setShowDetail(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100"><X size={16} /></button>
            </div>
            <div className="p-4 space-y-5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${typeStyle[selectedRequest.type]}`}>{selectedRequest.type}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${statusStyle[selectedRequest.status]}`}>{selectedRequest.status}</span>
                <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${priorityStyle[selectedRequest.priority]}`}>{selectedRequest.priority}</span>
              </div>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Parent</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium mt-1">{selectedRequest.parentName}</p>
                <p className="text-[12px] text-slate-400">Student: {selectedRequest.student}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Description</h4>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/60 rounded-lg p-3 border border-slate-100 dark:border-navy-700/60 mt-1">{selectedRequest.description}</p>
              </section>
              <section>
                <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Timeline</h4>
                <div className="mt-2 space-y-2 text-[12px]">
                  <div className="flex items-center gap-2 text-slate-500"><Calendar size={14} /> Submitted on {selectedRequest.submittedDate}</div>
                  {selectedRequest.status === "Approved" && (
                    <div className="flex items-center gap-2 text-emerald-600"><CheckCircle size={14} /> Approved by {selectedRequest.approvedBy} on {selectedRequest.approvedDate}</div>
                  )}
                  {selectedRequest.status === "Rejected" && (
                    <div className="flex items-center gap-2 text-rose-600"><XCircle size={14} /> Rejected: {selectedRequest.rejectionReason}</div>
                  )}
                </div>
              </section>
              {selectedRequest.documents > 0 && (
                <section>
                  <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Documents ({selectedRequest.documents})</h4>
                  <div className="mt-2 flex items-center gap-2 text-[12px] text-slate-500"><FileText size={14} /> Medical_Certificate.pdf</div>
                </section>
              )}
              {selectedRequest.status === "Pending" && (
                <div className="flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
                  <button onClick={() => { handleApprove(selectedRequest.id); setShowDetail(false); }} className="flex-1 bg-emerald-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-emerald-700 transition flex items-center justify-center gap-2">
                    <ThumbsUp size={16} /> Approve
                  </button>
                  <button onClick={() => { handleReject(selectedRequest.id); setShowDetail(false); }} className="flex-1 bg-rose-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-700 transition flex items-center justify-center gap-2">
                    <ThumbsDown size={16} /> Reject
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
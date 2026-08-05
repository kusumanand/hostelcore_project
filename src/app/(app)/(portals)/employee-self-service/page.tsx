"use client";

import { useMemo, useState } from "react";
import { FileText, CheckCircle, Clock, AlertCircle, ArrowRight, User, Calendar, DollarSign, ListChecks, Camera, FileSpreadsheet, ThumbsUp, ThumbsDown, XCircle } from "lucide-react";
import { SELF_SERVICE_REQUESTS, EMPLOYEE_PROFILES, type EmployeeSelfServiceRequest } from "@/lib/data/self-service-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import ProfileField from "@/components/ui/ProfileField";
import Link from "next/link";

const requestStatusStyle: Record<string, string> = {
  "Submitted": "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "Under Review": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  "Approved": "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Rejected": "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
  "Completed": "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
};

const QUICK_ACTIONS = [
  { label: "Self Attendance", href: "/employee-self-service/self-attendance", icon: Camera, description: "Mark your daily attendance" },
  { label: "Apply Leave", href: "/employee-self-service/leave", icon: Calendar, description: "Request time off" },
  { label: "My Profile", href: "/employee-self-service/profile", icon: User, description: "View personal details" },
  { label: "My Documents", href: "/employee-self-service/documents", icon: FileText, description: "Access your documents" },
  { label: "Salary Slip", href: "/employee-self-service/salary-slip", icon: DollarSign, description: "View payslips" },
  { label: "My Tasks", href: "/employee-self-service/assigned-tasks", icon: ListChecks, description: "Track assigned work" },
];

export default function EmployeeSelfServicePage() {
  const [query, setQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string | "All">("All");
  const [selectedRequestId, setSelectedRequestId] = useState(SELF_SERVICE_REQUESTS[0].id);
  const [requests, setRequests] = useState<EmployeeSelfServiceRequest[]>(SELF_SERVICE_REQUESTS);

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      const matchesQuery = `${req.staffName} ${req.id} ${req.requestType}`.toLowerCase().includes(query.toLowerCase());
      return matchesQuery && (filterStatus === "All" || req.status === filterStatus);
    });
  }, [filterStatus, query, requests]);

  const selectedRequest = requests.find((r) => r.id === selectedRequestId) || requests[0];
  const submitted = requests.filter((r) => r.status === "Submitted").length;
  const underReview = requests.filter((r) => r.status === "Under Review").length;
  const approved = requests.filter((r) => r.status === "Approved").length;

  const statuses = Array.from(new Set(requests.map((r) => r.status))) as string[];

  const handleApprove = (id: string) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, status: "Approved", comments: "Approved by admin" } : r
    ));
  };

  const handleReject = (id: string) => {
    setRequests(prev => prev.map(r => 
      r.id === id ? { ...r, status: "Rejected", comments: "Rejected by admin" } : r
    ));
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Employee Self Service" />

      {/* Quick Actions */}
      <section>
        <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.label} href={action.href} className="card p-4 hover:bg-gold/5 dark:hover:bg-navy-700/30 transition cursor-pointer group">
                <div className="flex flex-col items-center text-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg gold-gradient/10 group-hover:gold-gradient/20 transition">
                    <Icon size={20} className="text-navy-950 dark:text-white" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">{action.label}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{action.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<FileText size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Requests"
          value={String(requests.length)}
          delta="All request types"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Under Review"
          value={String(underReview)}
          delta="Pending action"
          deltaTone="up"
        />
        <StatCard
          icon={<CheckCircle size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Approved"
          value={String(approved)}
          delta="This month"
          deltaTone="neutral"
        />
      </div>

      {/* Selected Request Details */}
      <section className="card p-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-navy-700/60">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">{selectedRequest.requestType}</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">
              {selectedRequest.id} · {selectedRequest.staffName} · {selectedRequest.priority} Priority
            </p>
          </div>
          <span className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ${requestStatusStyle[selectedRequest.status]}`}>
            {selectedRequest.status}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ProfileField label="Request ID" value={selectedRequest.id} />
          <ProfileField label="Staff Name" value={selectedRequest.staffName} />
          <ProfileField label="Role" value={selectedRequest.role} />
          <ProfileField label="Request Type" value={selectedRequest.requestType} />
          <ProfileField label="Submitted Date" value={selectedRequest.submittedDate} />
          <ProfileField label="Priority" value={selectedRequest.priority} />
          {selectedRequest.assignedTo && <ProfileField label="Assigned To" value={selectedRequest.assignedTo} />}
          {selectedRequest.targetDate && <ProfileField label="Target Date" value={selectedRequest.targetDate} />}
          <div className="sm:col-span-2">
            <ProfileField label="Description" value={selectedRequest.description} />
          </div>
          <div className="sm:col-span-2">
            <ProfileField label="Comments" value={selectedRequest.comments} />
          </div>
        </div>

        {/* Approve/Reject Actions for selected request */}
        {(selectedRequest.status === "Submitted" || selectedRequest.status === "Under Review") && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-navy-700/60 flex gap-3">
            <button
              onClick={() => handleApprove(selectedRequest.id)}
              className="flex items-center gap-2 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition"
            >
              <ThumbsUp size={16} />
              Approve Request
            </button>
            <button
              onClick={() => handleReject(selectedRequest.id)}
              className="flex items-center gap-2 border border-rose-200 text-rose-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-50 dark:border-rose-700/30 dark:hover:bg-rose-900/20 transition"
            >
              <ThumbsDown size={16} />
              Reject Request
            </button>
          </div>
        )}
      </section>

      {/* Requests List */}
      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">All Employee Requests</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredRequests.length} request(s) found</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search requests..."
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {filteredRequests.map((request) => (
            <div
              key={request.id}
              onClick={() => setSelectedRequestId(request.id)}
              className={`p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 ${selectedRequest.id === request.id ? "bg-gold/10" : ""}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-800 dark:text-white">{request.requestType}</h3>
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${requestStatusStyle[request.status]}`}>
                      {request.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">
                    {request.id} · {request.staffName} · {request.role}
                  </p>
                  <p className="text-[12px] text-slate-600 dark:text-slate-300 mt-2">{request.description}</p>
                  <div className="mt-2 flex flex-wrap gap-3 text-[12px]">
                    <span className="text-slate-600 dark:text-slate-300">Submitted {request.submittedDate}</span>
                    <span className={`font-semibold ${request.priority === "High" ? "text-rose-600" : request.priority === "Medium" ? "text-amber-600" : "text-slate-600"}`}>
                      {request.priority} Priority
                    </span>
                  </div>
                </div>
                {/* Approve/Reject actions for pending requests */}
                {(request.status === "Submitted" || request.status === "Under Review") && (
                  <div className="ml-4 flex gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => handleApprove(request.id)}
                      className="p-1.5 hover:bg-emerald-50 rounded dark:hover:bg-emerald-900/20"
                      title="Approve"
                    >
                      <ThumbsUp size={14} className="text-emerald-600" />
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      className="p-1.5 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20"
                      title="Reject"
                    >
                      <ThumbsDown size={14} className="text-rose-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
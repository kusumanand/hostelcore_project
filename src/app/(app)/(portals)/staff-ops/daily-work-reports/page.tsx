"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Edit3,
  Filter,
  Download,
  Printer,
  ThumbsUp,
  User,
  CalendarDays,
  BarChart3,
} from "lucide-react";
import { STAFF } from "@/lib/data/staff-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

type ReportStatus = "Draft" | "Submitted" | "Reviewed" | "Approved" | "Rejected";

interface DailyReport {
  id: string;
  staffId: string;
  staffName: string;
  role: string;
  department: string;
  date: string;
  shiftType: string;
  tasksCompleted: number;
  tasksAssigned: number;
  hoursWorked: string;
  highlights: string;
  challenges: string;
  status: ReportStatus;
  submittedAt: string;
  reviewedBy?: string;
  reviewComments?: string;
}

const REPORTS: DailyReport[] = [
  { id: "RPT-001", staffId: "STF-2001", staffName: "Vikram Sharma", role: "Warden", department: "Administration", date: "24 Jul 2026", shiftType: "General", tasksCompleted: 8, tasksAssigned: 10, hoursWorked: "9h 00m", highlights: "Completed staff meeting, resolved 2 resident complaints, inspected Block A and B", challenges: "Staff shortage in evening shift", status: "Approved", submittedAt: "24 Jul 2026 05:15 PM", reviewedBy: "Hostel Director", reviewComments: "Good work. Continue monitoring staff attendance." },
  { id: "RPT-002", staffId: "STF-2002", staffName: "Rajesh Kumar", role: "Security Guard", department: "Security", date: "24 Jul 2026", shiftType: "Night", tasksCompleted: 6, tasksAssigned: 6, hoursWorked: "12h 00m", highlights: "Night patrol completed, all entry logs updated, no incidents reported", challenges: "None", status: "Submitted", submittedAt: "24 Jul 2026 06:10 AM" },
  { id: "RPT-003", staffId: "STF-2003", staffName: "Anjali Singh", role: "Housekeeping", department: "Operations", date: "24 Jul 2026", shiftType: "Morning", tasksCompleted: 5, tasksAssigned: 7, hoursWorked: "8h 00m", highlights: "Cleaned Block A corridors, Block B common room, Kitchen area", challenges: "Could not complete Block C bathrooms due to time constraint", status: "Submitted", submittedAt: "24 Jul 2026 03:20 PM" },
  { id: "RPT-004", staffId: "STF-2004", staffName: "Mohit Patel", role: "Maintenance", department: "Maintenance", date: "24 Jul 2026", shiftType: "General", tasksCompleted: 4, tasksAssigned: 5, hoursWorked: "8h 00m", highlights: "Fixed leaking taps in Block C, inspected fire extinguishers, repaired bathroom flush", challenges: "Required spare parts not available for AC repair", status: "Reviewed", submittedAt: "24 Jul 2026 04:00 PM", reviewedBy: "Vikram Sharma", reviewComments: "Order spare parts urgently." },
  { id: "RPT-005", staffId: "STF-2005", staffName: "Priya Verma", role: "Support Staff", department: "Administration", date: "24 Jul 2026", shiftType: "General", tasksCompleted: 7, tasksAssigned: 8, hoursWorked: "8h 30m", highlights: "Updated visitor logs, filed monthly reports, assisted with admission paperwork", challenges: "Printer malfunction delayed report printing", status: "Draft", submittedAt: "24 Jul 2026 05:00 PM" },
  { id: "RPT-006", staffId: "STF-2006", staffName: "Deepak Singh", role: "Cook", department: "Mess Operations", date: "24 Jul 2026", shiftType: "Morning", tasksCompleted: 6, tasksAssigned: 6, hoursWorked: "8h 00m", highlights: "Prepared breakfast, lunch and snacks. Food inventory updated. Kitchen cleaned.", challenges: "None", status: "Approved", submittedAt: "24 Jul 2026 02:15 PM", reviewedBy: "Vikram Sharma", reviewComments: "Excellent. Keep up the good work." },
  { id: "RPT-007", staffId: "STF-2001", staffName: "Vikram Sharma", role: "Warden", department: "Administration", date: "23 Jul 2026", shiftType: "General", tasksCompleted: 9, tasksAssigned: 10, hoursWorked: "9h 00m", highlights: "Conducted room inspection, met with parents, approved leave requests", challenges: "Water supply issue in Block B resolved", status: "Approved", submittedAt: "23 Jul 2026 05:30 PM", reviewedBy: "Hostel Director", reviewComments: "Well handled." },
  { id: "RPT-008", staffId: "STF-2004", staffName: "Mohit Patel", role: "Maintenance", department: "Maintenance", date: "23 Jul 2026", shiftType: "General", tasksCompleted: 5, tasksAssigned: 5, hoursWorked: "8h 00m", highlights: "Completed all scheduled maintenance tasks", challenges: "None", status: "Approved", submittedAt: "23 Jul 2026 04:10 PM", reviewedBy: "Vikram Sharma" },
  { id: "RPT-009", staffId: "STF-2002", staffName: "Rajesh Kumar", role: "Security Guard", department: "Security", date: "23 Jul 2026", shiftType: "Evening", tasksCompleted: 6, tasksAssigned: 6, hoursWorked: "12h 00m", highlights: "Day patrol completed, visitor entries verified, no security breaches", challenges: "None", status: "Approved", submittedAt: "23 Jul 2026 06:20 PM", reviewedBy: "Vikram Sharma" },
  { id: "RPT-010", staffId: "STF-2005", staffName: "Priya Verma", role: "Support Staff", department: "Administration", date: "23 Jul 2026", shiftType: "General", tasksCompleted: 6, tasksAssigned: 7, hoursWorked: "8h 00m", highlights: "Completed data entry, organized files, assisted visitors", challenges: "Phone system was down for 2 hours", status: "Reviewed", submittedAt: "23 Jul 2026 05:00 PM", reviewedBy: "Vikram Sharma", reviewComments: "Please follow up on phone system repair." },
];

const statusColors: Record<ReportStatus, string> = {
  Draft: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Submitted: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  Reviewed: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const statusIcons: Record<ReportStatus, React.ReactNode> = {
  Draft: <Clock size={12} />,
  Submitted: <FileText size={12} />,
  Reviewed: <Eye size={12} />,
  Approved: <CheckCircle2 size={12} />,
  Rejected: <XCircle size={12} />,
};

export default function DailyWorkReportsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ReportStatus | "All">("All");
  const [selectedReport, setSelectedReport] = useState<DailyReport | null>(null);
  const [showModal, setShowModal] = useState(false);

  const submittedCount = REPORTS.filter((r) => r.status === "Submitted").length;
  const reviewedCount = REPORTS.filter((r) => r.status === "Reviewed").length;
  const approvedCount = REPORTS.filter((r) => r.status === "Approved").length;
  const draftCount = REPORTS.filter((r) => r.status === "Draft").length;

  const totalTasksCompleted = REPORTS.reduce((acc, r) => acc + r.tasksCompleted, 0);
  const totalTasksAssigned = REPORTS.reduce((acc, r) => acc + r.tasksAssigned, 0);
  const completionRate = totalTasksAssigned > 0 ? Math.round((totalTasksCompleted / totalTasksAssigned) * 100) : 0;

  const filteredReports = useMemo(() => {
    return REPORTS.filter((r) => {
      const matchesQuery = `${r.staffName} ${r.role} ${r.department} ${r.id} ${r.date} ${r.highlights}`.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  const openDetail = (report: DailyReport) => {
    setSelectedReport(report);
    setShowModal(true);
  };

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Staff Operations · Daily Work Reports" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<FileText size={18} />} iconColor="#4338CA" iconBg="#EEF0FD" label="Total Reports" value={String(REPORTS.length)} delta={`${completionRate}% completion`} deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Draft / Submitted" value={String(draftCount + submittedCount)} delta="Pending review" deltaTone="neutral" />
        <StatCard icon={<Eye size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Reviewed" value={String(reviewedCount)} delta="Awaiting approval" deltaTone="up" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Approved" value={String(approvedCount)} delta={`${Math.round((approvedCount / REPORTS.length) * 100)}% rate`} deltaTone="up" />
      </div>

      <section className="card overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-navy-700/60 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Daily Work Reports</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredReports.length} of {REPORTS.length} reports</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <label className="relative">
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reports..." className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200" />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as ReportStatus | "All")} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200">
              <option value="All">All Status</option>
              <option value="Draft">Draft</option>
              <option value="Submitted">Submitted</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 dark:bg-navy-800/70">
              <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-semibold">Employee</th>
                <th className="px-4 py-3 font-semibold">Date</th>
                <th className="px-4 py-3 font-semibold">Shift</th>
                <th className="px-4 py-3 font-semibold">Tasks</th>
                <th className="px-4 py-3 font-semibold">Hours</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
              {filteredReports.map((report) => (
                <tr key={report.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full gold-gradient text-[9px] font-bold text-navy-950">
                        {report.staffName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-200">{report.staffName}</p>
                        <p className="text-[10px] text-slate-400">{report.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{report.date}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300">{report.shiftType}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{report.tasksCompleted}</span>
                      <span className="text-slate-400">/ {report.tasksAssigned}</span>
                      <div className="w-16 h-1.5 bg-slate-100 dark:bg-navy-800 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(report.tasksCompleted / Math.max(report.tasksAssigned, 1)) * 100}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{report.hoursWorked}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[report.status]}`}>
                      {statusIcons[report.status]} {report.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openDetail(report)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="View Details"><Eye size={14} className="text-slate-500" /></button>
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Edit"><Edit3 size={14} className="text-slate-500" /></button>
                      {report.status === "Submitted" && (
                        <button className="rounded-lg border border-emerald-200 p-1.5 hover:bg-emerald-50 dark:border-emerald-700/30 dark:hover:bg-emerald-900/20 transition" title="Approve"><ThumbsUp size={14} className="text-emerald-600" /></button>
                      )}
                      <button className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition" title="Download"><Download size={14} className="text-slate-500" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filteredReports.length && (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">No reports match the selected filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto">
            <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">Daily Work Report</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"><XCircle size={16} className="text-slate-500" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{selectedReport.id}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusColors[selectedReport.status]}`}>{selectedReport.status}</span>
              </div>
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
                <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">{selectedReport.staffName.split(" ").map((p) => p[0]).join("")}</span>
                <div><h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">{selectedReport.staffName}</h4><p className="text-[12px] text-slate-500">{selectedReport.role} · {selectedReport.department}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Date</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedReport.date}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Shift</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedReport.shiftType}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Tasks Completed</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedReport.tasksCompleted} / {selectedReport.tasksAssigned}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Hours Worked</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedReport.hoursWorked}</p></div>
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Submitted At</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedReport.submittedAt}</p></div>
                {selectedReport.reviewedBy && <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">Reviewed By</p><p className="text-[13px] text-slate-700 dark:text-slate-200 mt-1">{selectedReport.reviewedBy}</p></div>}
              </div>
              <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Highlights</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg p-3">{selectedReport.highlights}</p></div>
              <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Challenges</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-amber-50 dark:bg-amber-900/10 rounded-lg p-3">{selectedReport.challenges}</p></div>
              {selectedReport.reviewComments && (
                <div><p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1">Review Comments</p><p className="text-[13px] text-slate-600 dark:text-slate-300 bg-blue-50 dark:bg-blue-900/10 rounded-lg p-3">{selectedReport.reviewComments}</p></div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
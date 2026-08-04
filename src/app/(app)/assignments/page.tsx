"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  Upload,
  CheckCircle2,
  Clock,
  Search,
  Download,
  Filter,
  Plus,
  FolderOpen,
  BookOpen,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import UploadAssignmentModal from "@/components/dashboard/UploadAssignmentModal";

interface AssignmentItem {
  id: string;
  title: string;
  subject: string;
  uploadedBy: string;
  date: string;
  size: string;
  status: "Submitted" | "Pending" | "Graded";
  submissions: number;
  dueDate: string;
}

const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  { id: "ASG-01", title: "Data Structures — Assignment 4", subject: "CS301", uploadedBy: "Ritu Sharma", date: "27 Jul 2026", size: "1.2 MB", status: "Submitted", submissions: 38, dueDate: "05 Aug 2026" },
  { id: "ASG-02", title: "Shared Notes — OS Unit 3", subject: "CS302", uploadedBy: "Aman Verma", date: "25 Jul 2026", size: "860 KB", status: "Pending", submissions: 21, dueDate: "10 Aug 2026" },
  { id: "ASG-03", title: "DBMS — ER Diagram Lab", subject: "CS404", uploadedBy: "Priya Singh", date: "22 Jul 2026", size: "2.4 MB", status: "Graded", submissions: 40, dueDate: "28 Jul 2026" },
  { id: "ASG-04", title: "Python Programming — Mini Project", subject: "CS201", uploadedBy: "Kabir Sen", date: "20 Jul 2026", size: "1.8 MB", status: "Submitted", submissions: 33, dueDate: "08 Aug 2026" },
  { id: "ASG-05", title: "Computer Networks — Assignment 2", subject: "CS305", uploadedBy: "Ritu Sharma", date: "18 Jul 2026", size: "640 KB", status: "Pending", submissions: 15, dueDate: "12 Aug 2026" },
];

const statusBadge: Record<AssignmentItem["status"], string> = {
  Submitted: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  Pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  Graded: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
};

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [showUpload, setShowUpload] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | "Submitted" | "Pending" | "Graded">("All");

  const filtered = useMemo(() => {
    return assignments.filter((a) => {
      const matchesQuery =
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.subject.toLowerCase().includes(query.toLowerCase()) ||
        a.uploadedBy.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "All" || a.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [assignments, query, filter]);

  const submittedCount = assignments.filter((a) => a.status === "Submitted").length;
  const pendingCount = assignments.filter((a) => a.status === "Pending").length;
  const gradedCount = assignments.filter((a) => a.status === "Graded").length;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Assignments · Manage submissions & study material" />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard icon={<FileText size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Total Assignments" value={String(assignments.length)} delta="All batches" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#0D9488" iconBg="#E7F8F5" label="Submitted" value={String(submittedCount)} delta="Active" deltaTone="up" />
        <StatCard icon={<Clock size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Pending" value={String(pendingCount)} delta="Awaiting" deltaTone="neutral" />
        <StatCard icon={<BookOpen size={18} />} iconColor="#7C3AED" iconBg="#F1E9FE" label="Graded" value={String(gradedCount)} delta="Completed" deltaTone="neutral" />
      </div>

      {/* Toolbar */}
      <div className="card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative flex-1 w-full sm:w-auto">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, subject, or uploader..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-800 text-sm text-slate-700 dark:text-slate-200 outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/60 transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={15} className="text-slate-400" />
          {(["All", "Submitted", "Pending", "Graded"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${
                filter === f
                  ? "gold-gradient text-navy-950"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-1.5 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg shadow-sm hover:brightness-105 transition shrink-0"
        >
          <Upload size={15} />
          Upload Assignment
        </button>
      </div>

      {/* List */}
      <div className="card overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            <FolderOpen size={15} className="text-gold" />
            Assignments ({filtered.length})
          </h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-navy-700">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              No assignments match your search.
            </div>
          ) : (
            filtered.map((a) => (
              <div key={a.id} className="p-4 flex items-start gap-4 hover:bg-slate-50 dark:hover:bg-navy-800/50 transition-colors">
                <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">
                  <FileText size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-100">{a.title}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${statusBadge[a.status]}`}>{a.status}</span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">
                    {a.subject} · Uploaded by {a.uploadedBy} · {a.date} · {a.size}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Due {a.dueDate} · {a.submissions} submissions
                  </p>
                </div>
                <button className="flex items-center gap-1.5 text-[12px] font-medium text-gold-dark dark:text-gold hover:underline shrink-0 mt-1">
                  <Download size={14} />
                  Download
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Floating add button for mobile */}
      <button
        onClick={() => setShowUpload(true)}
        className="fixed bottom-6 right-6 sm:hidden w-14 h-14 rounded-full gold-gradient text-navy-950 flex items-center justify-center shadow-lg"
        aria-label="Upload assignment"
      >
        <Plus size={24} />
      </button>

      {showUpload && (
        <UploadAssignmentModal
          onClose={() => setShowUpload(false)}
        />
      )}
    </main>
  );
}

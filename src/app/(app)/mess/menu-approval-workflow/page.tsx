"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  Search,
  Filter,
  FileText,
  User,
  CalendarDays,
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  Send,
  ThumbsUp,
  ThumbsDown,
  Eye,
  MessageSquare,
} from "lucide-react";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import {
  CURRENT_WEEK_PLAN,
  FESTIVAL_MENUS,
  SPECIAL_MENUS,
  MEAL_ICONS,
  getTodayInfo,
  type MealCategory,
} from "@/lib/data/menu-data";
import Link from "next/link";

type ApprovalStatus = "Draft" | "Submitted" | "Under Review" | "Approved" | "Revisions Needed" | "Published";
type MenuType = "Daily" | "Weekly" | "Monthly" | "Festival" | "Special" | "Seasonal";

interface MenuApproval {
  id: string;
  name: string;
  menuType: MenuType;
  date: string;
  submittedBy: string;
  submittedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  status: ApprovalStatus;
  comments: string;
  revisions: {
    by: string;
    at: string;
    comment: string;
  }[];
}

const APPROVALS: MenuApproval[] = [
  {
    id: "MA-001",
    name: "Week 4 - July 2026",
    menuType: "Weekly",
    date: "2026-07-20",
    submittedBy: "Chef Sharma",
    submittedAt: "2026-07-18",
    reviewedBy: "Mess Manager",
    reviewedAt: "2026-07-19",
    status: "Published",
    comments: "Approved with minor adjustments to Friday lunch",
    revisions: [],
  },
  {
    id: "MA-002",
    name: "August Week 1 Plan",
    menuType: "Weekly",
    date: "2026-07-27",
    submittedBy: "Chef Patel",
    submittedAt: "2026-07-22",
    status: "Under Review",
    comments: "Please review the protein options for Wednesday dinner",
    revisions: [],
  },
  {
    id: "MA-003",
    name: "Independence Day Special",
    menuType: "Festival",
    date: "2026-08-15",
    submittedBy: "Chef Sharma",
    submittedAt: "2026-07-20",
    status: "Submitted",
    comments: "Tri-color themed menu for Independence Day",
    revisions: [],
  },
  {
    id: "MA-004",
    name: "Diwali Festival Menu",
    menuType: "Festival",
    date: "2026-10-28",
    submittedBy: "Chef Verma",
    submittedAt: "2026-07-15",
    status: "Revisions Needed",
    comments: "Need to add more Jain-friendly options",
    revisions: [
      {
        by: "Mess Manager",
        at: "2026-07-17",
        comment: "Please include at least 2 Jain-friendly dishes for each meal slot",
      },
    ],
  },
  {
    id: "MA-005",
    name: "Today's Menu - Review",
    menuType: "Daily",
    date: getTodayInfo().date,
    submittedBy: "Chef Patel",
    submittedAt: getTodayInfo().date,
    status: "Approved",
    comments: "All items approved for today",
    revisions: [],
  },
];

const STATUS_STYLES: Record<ApprovalStatus, string> = {
  Draft: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-500/10 dark:text-slate-300",
  Submitted: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-300",
  "Under Review": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300",
  "Revisions Needed": "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-300",
  Published: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-300",
};

const STATUS_ICONS: Record<ApprovalStatus, React.ReactNode> = {
  Draft: <FileText size={12} />,
  Submitted: <Send size={12} />,
  "Under Review": <Eye size={12} />,
  Approved: <ThumbsUp size={12} />,
  "Revisions Needed": <ThumbsDown size={12} />,
  Published: <ShieldCheck size={12} />,
};

const WORKFLOW_STEPS: ApprovalStatus[] = ["Draft", "Submitted", "Under Review", "Approved", "Published"];

export default function MenuApprovalWorkflowPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [selectedApproval, setSelectedApproval] = useState<string | null>(null);
  const [toast, setToast] = useState<{ show: boolean; msg: string; ok: boolean }>({
    show: false,
    msg: "",
    ok: true,
  });
  const [approvals, setApprovals] = useState(APPROVALS);

  const showToast = (msg: string, ok: boolean) => {
    setToast({ show: true, msg, ok });
    setTimeout(() => setToast({ show: false, msg: "", ok: true }), 3000);
  };

  const filtered = useMemo(
    () =>
      approvals.filter(
        (a) =>
          (a.name.toLowerCase().includes(search.toLowerCase()) ||
            a.submittedBy.toLowerCase().includes(search.toLowerCase())) &&
          (statusFilter === "All" || a.status === statusFilter) &&
          (typeFilter === "All" || a.menuType === typeFilter)
      ),
    [search, statusFilter, typeFilter, approvals]
  );

  const stats = useMemo(
    () => ({
      total: approvals.length,
      pending: approvals.filter((a) => a.status === "Submitted" || a.status === "Under Review").length,
      approved: approvals.filter((a) => a.status === "Approved" || a.status === "Published").length,
      revisions: approvals.filter((a) => a.status === "Revisions Needed").length,
    }),
    [approvals]
  );

  const handleStatusChange = (id: string, newStatus: ApprovalStatus) => {
    setApprovals(
      approvals.map((a) =>
        a.id === id
          ? {
              ...a,
              status: newStatus,
              reviewedBy: newStatus === "Approved" || newStatus === "Published" ? "Mess Manager" : a.reviewedBy,
              reviewedAt: newStatus === "Approved" || newStatus === "Published" ? new Date().toISOString().split("T")[0] : a.reviewedAt,
            }
          : a
      )
    );
    showToast(`Status updated to "${newStatus}"`, true);
  };

  const selectedData = selectedApproval
    ? approvals.find((a) => a.id === selectedApproval)
    : null;

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Mess · Menu Approval Workflow" />

      {toast.show && (
        <div
          className={`fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
            toast.ok
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {toast.ok ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          {toast.msg}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard
          icon={<FileText size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Total Submissions"
          value={String(stats.total)}
          delta="All menus"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Clock size={18} />}
          iconColor="#D97706"
          iconBg="#FEF3C7"
          label="Pending Review"
          value={String(stats.pending)}
          delta="Awaiting approval"
          deltaTone="neutral"
        />
        <StatCard
          icon={<CheckCircle2 size={18} />}
          iconColor="#059669"
          iconBg="#D1FAE5"
          label="Approved"
          value={String(stats.approved)}
          delta="Published & active"
          deltaTone="up"
        />
        <StatCard
          icon={<AlertCircle size={18} />}
          iconColor="#DC2626"
          iconBg="#FEE2E2"
          label="Revisions Needed"
          value={String(stats.revisions)}
          delta="Changes requested"
          deltaTone="down"
        />
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-2">
            <label className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search menus..."
                className="w-full sm:w-48 rounded-lg border border-slate-200 bg-white px-3 py-2 pl-9 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              />
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Types</option>
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
              <option value="Festival">Festival</option>
              <option value="Special">Special</option>
              <option value="Seasonal">Seasonal</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="All">All Status</option>
              <option value="Draft">Draft</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Revisions Needed">Revisions Needed</option>
              <option value="Published">Published</option>
            </select>
          </div>
          <Link
            href="/mess/menu-planning"
            className="flex items-center gap-1.5 text-[12px] font-medium text-gold hover:text-gold-dark transition-colors"
          >
            Menu Planning Hub <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Workflow Overview / Timeline */}
      <section className="card p-5">
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">
          Approval Workflow
        </h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {WORKFLOW_STEPS.map((step, i) => (
            <div key={step} className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
                <span className="text-gold">{STATUS_ICONS[step]}</span>
                <span className="text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  {step}
                </span>
              </div>
              {i < WORKFLOW_STEPS.length - 1 && (
                <ChevronRight size={16} className="text-slate-300" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Approval Cards */}
      <div className="space-y-4">
        {filtered.map((approval) => (
          <div
            key={approval.id}
            className={`card p-5 cursor-pointer transition-all ${
              selectedApproval === approval.id ? "ring-2 ring-gold" : "hover:shadow-md"
            }`}
            onClick={() =>
              setSelectedApproval(
                selectedApproval === approval.id ? null : approval.id
              )
            }
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg gold-gradient/10 flex items-center justify-center shrink-0">
                  <FileText size={20} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-[14px] font-semibold text-slate-700 dark:text-slate-200">
                    {approval.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={11} /> {approval.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <User size={11} /> {approval.submittedBy}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300">
                      {approval.menuType}
                    </span>
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold border ${STATUS_STYLES[approval.status]}`}
              >
                {STATUS_ICONS[approval.status]}
                {approval.status}
              </span>
            </div>

            {approval.comments && (
              <p className="mt-3 text-[12px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/50 p-3 rounded-lg">
                <MessageSquare size={12} className="inline mr-1 text-slate-400" />
                {approval.comments}
              </p>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
              {approval.status === "Submitted" && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(approval.id, "Under Review");
                    }}
                    className="flex items-center gap-1 rounded-lg border border-amber-200 px-3 py-1.5 text-[11px] text-amber-700 hover:bg-amber-50 transition"
                  >
                    <Eye size={12} /> Start Review
                  </button>
                </>
              )}
              {approval.status === "Under Review" && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(approval.id, "Approved");
                    }}
                    className="flex items-center gap-1 rounded-lg border border-emerald-200 px-3 py-1.5 text-[11px] text-emerald-700 hover:bg-emerald-50 transition"
                  >
                    <ThumbsUp size={12} /> Approve
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(approval.id, "Revisions Needed");
                    }}
                    className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-[11px] text-red-700 hover:bg-red-50 transition"
                  >
                    <ThumbsDown size={12} /> Request Changes
                  </button>
                </>
              )}
              {approval.status === "Approved" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleStatusChange(approval.id, "Published");
                  }}
                  className="flex items-center gap-1 rounded-lg bg-gold px-3 py-1.5 text-[11px] font-semibold text-navy-950 hover:bg-gold-dark transition"
                >
                  <ShieldCheck size={12} /> Publish Menu
                </button>
              )}
              {approval.revisions.length > 0 && (
                <span className="text-[11px] text-slate-400 ml-auto">
                  {approval.revisions.length} revision(s)
                </span>
              )}
            </div>

            {/* Revisions */}
            {selectedApproval === approval.id && approval.revisions.length > 0 && (
              <div className="mt-3 space-y-2">
                <p className="text-[12px] font-medium text-slate-600 dark:text-slate-300">
                  Revision History
                </p>
                {approval.revisions.map((rev, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20"
                  >
                    <div className="flex items-center gap-2 text-[11px] text-amber-700 dark:text-amber-300">
                      <MessageSquare size={11} />
                      <span className="font-medium">{rev.by}</span>
                      <span>{rev.at}</span>
                    </div>
                    <p className="text-[12px] text-amber-800 dark:text-amber-200 mt-0.5">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {!filtered.length && (
          <div className="card p-10 text-center">
            <FileText size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
            <p className="text-[14px] font-medium text-slate-500 dark:text-slate-400">
              No approval requests match the filters
            </p>
          </div>
        )}
      </div>
    </main>
  );
}


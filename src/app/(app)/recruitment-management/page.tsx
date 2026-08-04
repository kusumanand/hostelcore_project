"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Briefcase,
  Users,
  FileText,
  Edit2,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Calendar,
  UserCheck,
  ArrowRight,
  Search,
  Filter,
  X,
  BarChart3,
  Workflow,
  UserPlus,
  CheckCircle2,
  Ban,
  User,
  Phone,
  Mail,
  Star,
  ChevronRight,
  BadgeCheck,
  Clock,
  ClipboardCheck,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  RECRUITMENT_POSITIONS,
  JOB_APPLICANTS,
  APPLICATION_FLOW_STAGES,
  type RecruitmentPosition,
  type JobApplicant,
} from "@/lib/data/recruitment-data";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";

/* ── Style maps ──── */

const statusStyle: Record<string, string> = {
  Open: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "In Progress": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Closed: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  Filled: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
};

const applicantStatusStyle: Record<string, string> = {
  Applied: "bg-slate-50 text-slate-700 dark:bg-slate-500/10 dark:text-slate-300",
  "Under Review": "bg-purple-50 text-purple-700 dark:bg-purple-500/10 dark:text-purple-300",
  Shortlisted: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300",
  "Interview Scheduled": "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300",
  Selected: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  Rejected: "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300",
};

const POSITION_STATUS_FILTERS = ["All", "Open", "In Progress", "Closed", "Filled"] as const;
const APPLICANT_STATUS_FILTERS = [
  "All",
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Selected",
  "Rejected",
] as const;
const PIE_COLORS = ["#94A3B8", "#7C3AED", "#3B82F6", "#F59E0B", "#10B981", "#EF4444"];

const TABS = [
  { key: "positions", label: "Open Positions", icon: Briefcase },
  { key: "applicants", label: "All Applicants", icon: Users },
  { key: "pipeline", label: "Application Pipeline", icon: Workflow },
  { key: "analytics", label: "Analytics", icon: BarChart3 },
] as const;

type TabKey = (typeof TABS)[number]["key"];
type ApplicantStatusFilter = (typeof APPLICANT_STATUS_FILTERS)[number];
type PositionStatusFilter = (typeof POSITION_STATUS_FILTERS)[number];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
}

function generateId(prefix: string, existing: string[]) {
  const nums = existing.map((id) => parseInt(id.split("-")[1], 10)).filter((n) => !isNaN(n));
  const max = nums.length > 0 ? Math.max(...nums) : 0;
  return `${prefix}-${String(max + 1).padStart(3, "0")}`;
}

/* ── Root Page ──── */

export default function RecruitmentManagementPage() {
  const [positions, setPositions] = useState<RecruitmentPosition[]>(RECRUITMENT_POSITIONS);
  const [applicants, setApplicants] = useState<JobApplicant[]>(JOB_APPLICANTS);
  const [activeTab, setActiveTab] = useState<TabKey>("positions");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedPositionId, setSelectedPositionId] = useState<string | null>(null);

  const [showAddPosition, setShowAddPosition] = useState(false);
  const [showEditPosition, setShowEditPosition] = useState(false);
  const [editingPosition, setEditingPosition] = useState<RecruitmentPosition | null>(null);
  const [showAddApplicant, setShowAddApplicant] = useState(false);
  const [showAssignInterview, setShowAssignInterview] = useState(false);
  const [assigningApplicant, setAssigningApplicant] = useState<JobApplicant | null>(null);
  const [interviewDate, setInterviewDate] = useState("");
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewer, setInterviewer] = useState("");
  const [showApplicantDetail, setShowApplicantDetail] = useState(false);
  const [detailApplicant, setDetailApplicant] = useState<JobApplicant | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectingApplicant, setRejectingApplicant] = useState<JobApplicant | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const [newPosition, setNewPosition] = useState({
    jobTitle: "",
    role: "Warden",
    department: "",
    positionsCount: 1,
    salary: "",
    shift: "Day Shift",
    description: "",
    requirements: "",
  });

  const [newApplicant, setNewApplicant] = useState({
    positionId: "",
    name: "",
    email: "",
    phone: "",
    experience: "",
    qualification: "",
    rating: "3/5",
    notes: "",
  });

  /* ── Derived Data ──── */

  const filteredPositions = useMemo(() => {
    return positions.filter((pos) => {
      const matchesStatus = statusFilter === "All" || pos.status === statusFilter;
      const q = query.toLowerCase().trim();
      const matchesQuery =
        !q ||
        pos.jobTitle.toLowerCase().includes(q) ||
        pos.id.toLowerCase().includes(q) ||
        pos.role.toLowerCase().includes(q) ||
        pos.department.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [positions, query, statusFilter]);

  const filteredApplicants = useMemo(() => {
    return applicants.filter((a) => {
      const matchesStatus = statusFilter === "All" || a.status === statusFilter;
      const q = query.toLowerCase().trim();
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.phone.includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [applicants, query, statusFilter]);

  const openPositionsCount = positions.filter(
    (p) => p.status === "Open" || p.status === "In Progress"
  ).length;
  const totalApplicants = applicants.length;
  const selectedCount = applicants.filter((a) => a.status === "Selected").length;
  const rejectedCount = applicants.filter((a) => a.status === "Rejected").length;

  const applicantStatusBreakdown = useMemo(() => {
    return APPLICATION_FLOW_STAGES.concat("Rejected").map((status) => ({
      status,
      count: applicants.filter((a) => a.status === status).length,
    }));
  }, [applicants]);

  const applicationsByPosition = useMemo(() => {
    return positions.map((p) => ({
      name: p.jobTitle,
      applicants: applicants.filter((a) => a.positionId === p.id).length,
      shortlisted: p.shortlisted,
    }));
  }, [positions, applicants]);

  /* ── Handlers ──── */

  const handleAddPosition = () => {
    if (!newPosition.jobTitle || !newPosition.department) return;
    const id = generateId(
      "POS",
      positions.map((p) => p.id)
    );
    const pos: RecruitmentPosition = {
      id,
      jobTitle: newPosition.jobTitle,
      role: newPosition.role,
      department: newPosition.department,
      positions: newPosition.positionsCount,
      salary: newPosition.salary || "—",
      shift: newPosition.shift,
      description: newPosition.description,
      requirements: newPosition.requirements.split("\n").filter((r) => r.trim()),
      status: "Open",
      postedDate: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      closingDate: "",
      applicants: 0,
      shortlisted: 0,
    };
    setPositions((prev) => [pos, ...prev]);
    setShowAddPosition(false);
    setNewPosition({
      jobTitle: "",
      role: "Warden",
      department: "",
      positionsCount: 1,
      salary: "",
      shift: "Day Shift",
      description: "",
      requirements: "",
    });
  };

  const handleEditPosition = () => {
    if (!editingPosition) return;
    setPositions((prev) =>
      prev.map((p) => (p.id === editingPosition.id ? editingPosition : p))
    );
    setShowEditPosition(false);
    setEditingPosition(null);
  };

  const handleDeletePosition = (id: string) => {
    if (confirm("Are you sure you want to delete this position?")) {
      setPositions((prev) => prev.filter((p) => p.id !== id));
      if (selectedPositionId === id) setSelectedPositionId(null);
    }
  };

  const handleAddApplicant = () => {
    if (!newApplicant.name || !newApplicant.email || !newApplicant.positionId) return;
    const id = generateId(
      "APP",
      applicants.map((a) => a.id)
    );
    const applicant: JobApplicant = {
      id,
      positionId: newApplicant.positionId,
      name: newApplicant.name,
      email: newApplicant.email,
      phone: newApplicant.phone,
      experience: newApplicant.experience,
      qualification: newApplicant.qualification,
      appliedDate: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Applied",
      rating: newApplicant.rating || "3/5",
      notes: newApplicant.notes,
    };
    setApplicants((prev) => [applicant, ...prev]);
    setPositions((prev) =>
      prev.map((p) =>
        p.id === newApplicant.positionId ? { ...p, applicants: p.applicants + 1 } : p
      )
    );
    setShowAddApplicant(false);
    setNewApplicant({
      positionId: "",
      name: "",
      email: "",
      phone: "",
      experience: "",
      qualification: "",
      rating: "3/5",
      notes: "",
    });
  };

  /* ── Application Flow Handlers ──── */

  const moveToStatus = (applicant: JobApplicant, newStatus: string) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === applicant.id ? { ...a, status: newStatus } : a))
    );
    if (newStatus === "Shortlisted") {
      setPositions((prev) =>
        prev.map((p) =>
          p.id === applicant.positionId ? { ...p, shortlisted: p.shortlisted + 1 } : p
        )
      );
    }
  };

  const handleMoveToUnderReview = (applicant: JobApplicant) => {
    moveToStatus(applicant, "Under Review");
  };

  const handleShortlistApplicant = (applicant: JobApplicant) => {
    moveToStatus(applicant, "Shortlisted");
  };

  const handleAssignInterview = () => {
    if (!assigningApplicant || !interviewDate || !interviewTime || !interviewer) return;
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === assigningApplicant.id
          ? {
              ...a,
              status: "Interview Scheduled",
              interviewDate,
              interviewTime,
              interviewer,
              notes: `Interview scheduled on ${interviewDate} at ${interviewTime} with ${interviewer}`,
            }
          : a
      )
    );
    setShowAssignInterview(false);
    setAssigningApplicant(null);
    setInterviewDate("");
    setInterviewTime("");
    setInterviewer("");
  };

  const handleSelectApplicant = (applicant: JobApplicant) => {
    moveToStatus(applicant, "Selected");
  };

  const handleRejectApplicant = () => {
    if (!rejectingApplicant) return;
    setApplicants((prev) =>
      prev.map((a) =>
        a.id === rejectingApplicant.id
          ? { ...a, status: "Rejected", rejectionReason, notes: `Rejected: ${rejectionReason}` }
          : a
      )
    );
    setShowRejectModal(false);
    setRejectingApplicant(null);
    setRejectionReason("");
  };

  const openRejectModal = (applicant: JobApplicant) => {
    setRejectingApplicant(applicant);
    setRejectionReason("");
    setShowRejectModal(true);
  };

  const viewApplicantDetail = (applicant: JobApplicant) => {
    setDetailApplicant(applicant);
    setShowApplicantDetail(true);
  };

  const clearFilters = () => {
    setQuery("");
    setStatusFilter("All");
  };

  const hasActiveFilters = query !== "" || statusFilter !== "All";

  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · People Management · Recruitment" />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard
          icon={<Briefcase size={18} />}
          iconColor="#4338CA"
          iconBg="#EEF0FD"
          label="Open Positions"
          value={String(openPositionsCount)}
          delta="Currently recruiting"
          deltaTone="neutral"
        />
        <StatCard
          icon={<Users size={18} />}
          iconColor="#059669"
          iconBg="#E6F7EF"
          label="Total Applicants"
          value={String(totalApplicants)}
          delta="Across all positions"
          deltaTone="up"
        />
        <StatCard
          icon={<CheckCircle2 size={18} />}
          iconColor="#B6852A"
          iconBg="#FBF1DD"
          label="Selected"
          value={String(selectedCount)}
          delta="Approved candidates"
          deltaTone="up"
        />
        <StatCard
          icon={<Ban size={18} />}
          iconColor="#E11D48"
          iconBg="#FDE9ED"
          label="Total Positions"
          value={String(positions.length)}
          delta={`${rejectedCount} rejected`}
          deltaTone="neutral"
        />
      </div>

      <div className="card border-gold/50 bg-white/95 p-2 flex items-center gap-2 overflow-x-auto dark:bg-navy-800">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 flex items-center gap-1.5 text-[12.5px] px-3 py-2 rounded-lg border-2 transition-all whitespace-nowrap ${
                active
                  ? "gold-gradient border-gold-dark text-navy-950 font-semibold"
                  : "border-slate-300 bg-slate-50 text-slate-700 hover:border-gold/60 hover:bg-gold/10 dark:border-navy-600 dark:bg-navy-700/50 dark:text-slate-200 dark:hover:border-gold/60 dark:hover:bg-navy-700"
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "positions" && (
        <PositionsTab
          positions={filteredPositions}
          query={query}
          setQuery={setQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          selectedPositionId={selectedPositionId}
          onSelectPosition={setSelectedPositionId}
          onAddPosition={() => setShowAddPosition(true)}
          onEditPosition={(pos) => {
            setEditingPosition({ ...pos });
            setShowEditPosition(true);
          }}
          onDeletePosition={handleDeletePosition}
          onViewPosition={(pos) => {
            setSelectedPositionId(pos.id);
            setActiveTab("pipeline");
          }}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      )}

      {activeTab === "applicants" && (
        <AllApplicantsTab
          applicants={filteredApplicants}
          positions={positions}
          query={query}
          setQuery={setQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onViewDetail={viewApplicantDetail}
          onMoveToUnderReview={handleMoveToUnderReview}
          onShortlist={handleShortlistApplicant}
          onAssignInterview={(a) => {
            setAssigningApplicant(a);
            setShowAssignInterview(true);
          }}
          onSelect={handleSelectApplicant}
          onReject={openRejectModal}
          onAddApplicant={() => setShowAddApplicant(true)}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      )}

      {activeTab === "pipeline" && (
        <PipelineTab
          positions={positions}
          applicants={applicants}
          selectedPositionId={selectedPositionId}
          onSelectPosition={setSelectedPositionId}
        />
      )}

      {activeTab === "analytics" && (
        <AnalyticsTab
          applicantStatusBreakdown={applicantStatusBreakdown}
          applicationsByPosition={applicationsByPosition}
          totalApplicants={totalApplicants}
        />
      )}

      {/* ── Modals ──── */}

      {showAddPosition && (
        <Modal title="Add New Recruitment Position" onClose={() => setShowAddPosition(false)}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Job Title *"
              value={newPosition.jobTitle}
              onChange={(e) => setNewPosition({ ...newPosition, jobTitle: e.target.value })}
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={newPosition.role}
              onChange={(e) => setNewPosition({ ...newPosition, role: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option>Warden</option>
              <option>Security Guard</option>
              <option>Housekeeping</option>
              <option>Maintenance</option>
              <option>Support Staff</option>
              <option>Cook</option>
            </select>
            <input
              type="text"
              placeholder="Department *"
              value={newPosition.department}
              onChange={(e) => setNewPosition({ ...newPosition, department: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="number"
              placeholder="Number of Positions"
              value={newPosition.positionsCount}
              onChange={(e) =>
                setNewPosition({ ...newPosition, positionsCount: parseInt(e.target.value) || 1 })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="text"
              placeholder="Salary Range"
              value={newPosition.salary}
              onChange={(e) => setNewPosition({ ...newPosition, salary: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={newPosition.shift}
              onChange={(e) => setNewPosition({ ...newPosition, shift: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option>Day Shift</option>
              <option>Night Shift</option>
              <option>Rotating Shift</option>
              <option>Flexible</option>
            </select>
            <textarea
              placeholder="Job Description"
              value={newPosition.description}
              onChange={(e) => setNewPosition({ ...newPosition, description: e.target.value })}
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              rows={2}
            />
            <textarea
              placeholder="Requirements (one per line)"
              value={newPosition.requirements}
              onChange={(e) => setNewPosition({ ...newPosition, requirements: e.target.value })}
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              rows={2}
            />
          </div>
          <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
            <button
              onClick={handleAddPosition}
              disabled={!newPosition.jobTitle || !newPosition.department}
              className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-40"
            >
              Post Position
            </button>
            <button
              onClick={() => setShowAddPosition(false)}
              className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition"
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}

      {showEditPosition && editingPosition && (
        <Modal
          title={`Edit Position - ${editingPosition.id}`}
          onClose={() => setShowEditPosition(false)}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Job Title"
              value={editingPosition.jobTitle}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, jobTitle: e.target.value })
              }
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={editingPosition.role}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, role: e.target.value })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option>Warden</option>
              <option>Security Guard</option>
              <option>Housekeeping</option>
              <option>Maintenance</option>
              <option>Support Staff</option>
              <option>Cook</option>
            </select>
            <input
              type="text"
              placeholder="Department"
              value={editingPosition.department}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, department: e.target.value })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="number"
              value={editingPosition.positions}
              onChange={(e) =>
                setEditingPosition({
                  ...editingPosition,
                  positions: parseInt(e.target.value) || 1,
                })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="text"
              placeholder="Salary Range"
              value={editingPosition.salary}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, salary: e.target.value })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="text"
              placeholder="Shift"
              value={editingPosition.shift}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, shift: e.target.value })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={editingPosition.status}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, status: e.target.value })
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Closed</option>
              <option>Filled</option>
            </select>
            <textarea
              placeholder="Job Description"
              value={editingPosition.description}
              onChange={(e) =>
                setEditingPosition({ ...editingPosition, description: e.target.value })
              }
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              rows={2}
            />
            <textarea
              placeholder="Requirements (one per line)"
              value={editingPosition.requirements.join("\n")}
              onChange={(e) =>
                setEditingPosition({
                  ...editingPosition,
                  requirements: e.target.value.split("\n").filter((r) => r.trim()),
                })
              }
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              rows={2}
            />
          </div>
          <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
            <button
              onClick={handleEditPosition}
              className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition"
            >
              Save Changes
            </button>
            <button
              onClick={() => setShowEditPosition(false)}
              className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition"
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}

      {showAddApplicant && (
        <Modal title="Add New Applicant" onClose={() => setShowAddApplicant(false)}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <select
              value={newApplicant.positionId}
              onChange={(e) => setNewApplicant({ ...newApplicant, positionId: e.target.value })}
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              <option value="">Select Position *</option>
              {positions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.jobTitle} ({p.id})
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Full Name *"
              value={newApplicant.name}
              onChange={(e) => setNewApplicant({ ...newApplicant, name: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="email"
              placeholder="Email *"
              value={newApplicant.email}
              onChange={(e) => setNewApplicant({ ...newApplicant, email: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="text"
              placeholder="Phone"
              value={newApplicant.phone}
              onChange={(e) => setNewApplicant({ ...newApplicant, phone: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="text"
              placeholder="Experience"
              value={newApplicant.experience}
              onChange={(e) => setNewApplicant({ ...newApplicant, experience: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <input
              type="text"
              placeholder="Qualification"
              value={newApplicant.qualification}
              onChange={(e) => setNewApplicant({ ...newApplicant, qualification: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            />
            <select
              value={newApplicant.rating}
              onChange={(e) => setNewApplicant({ ...newApplicant, rating: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n}>{n}/5</option>
              ))}
            </select>
            <textarea
              placeholder="Notes"
              value={newApplicant.notes}
              onChange={(e) => setNewApplicant({ ...newApplicant, notes: e.target.value })}
              className="col-span-1 sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-800 dark:text-slate-200"
              rows={2}
            />
          </div>
          <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
            <button
              onClick={handleAddApplicant}
              disabled={!newApplicant.name || !newApplicant.email || !newApplicant.positionId}
              className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-40"
            >
              Add Applicant
            </button>
            <button
              onClick={() => setShowAddApplicant(false)}
              className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition"
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}

      {showAssignInterview && assigningApplicant && (
        <Modal title="Assign Interview" onClose={() => setShowAssignInterview(false)}>
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
            <span className="flex h-10 w-10 items-center justify-center rounded-full gold-gradient text-sm font-bold text-navy-950">
              {initials(assigningApplicant.name)}
            </span>
            <div>
              <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">
                {assigningApplicant.name}
              </h4>
              <p className="text-[12px] text-slate-500">
                {assigningApplicant.email} · {assigningApplicant.phone}
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                Interview Date
              </label>
              <input
                type="date"
                value={interviewDate}
                onChange={(e) => setInterviewDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                Interview Time
              </label>
              <input
                type="time"
                value={interviewTime}
                onChange={(e) => setInterviewTime(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                Interviewer
              </label>
              <select
                value={interviewer}
                onChange={(e) => setInterviewer(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
              >
                <option value="">Select Interviewer</option>
                <option value="Hostel Director">Hostel Director</option>
                <option value="HR Manager">HR Manager</option>
                <option value="Department Head">Department Head</option>
                <option value="Senior Warden">Senior Warden</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
            <button
              onClick={handleAssignInterview}
              disabled={!interviewDate || !interviewTime || !interviewer}
              className="flex-1 gold-gradient text-navy-950 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:brightness-105 transition disabled:opacity-40"
            >
              <Calendar size={16} className="inline mr-1" />
              Schedule Interview
            </button>
            <button
              onClick={() => setShowAssignInterview(false)}
              className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition"
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}

      {showRejectModal && rejectingApplicant && (
        <Modal title="Reject Application" onClose={() => setShowRejectModal(false)}>
          <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-navy-700/60">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-600">
              {initials(rejectingApplicant.name)}
            </span>
            <div>
              <h4 className="text-[14px] font-semibold text-slate-800 dark:text-white">
                {rejectingApplicant.name}
              </h4>
              <p className="text-[12px] text-slate-500">
                Current Status: {rejectingApplicant.status}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
              Rejection Reason *
            </label>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Provide a reason for rejection..."
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-[12px] outline-none focus:border-gold dark:border-navy-600 dark:bg-navy-700 dark:text-slate-200"
              rows={3}
            />
          </div>
          <div className="mt-4 flex gap-3 pt-3 border-t border-slate-100 dark:border-navy-700/60">
            <button
              onClick={handleRejectApplicant}
              disabled={!rejectionReason.trim()}
              className="flex-1 bg-rose-600 text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-rose-700 transition disabled:opacity-40"
            >
              <XCircle size={16} className="inline mr-1" />
              Confirm Rejection
            </button>
            <button
              onClick={() => setShowRejectModal(false)}
              className="flex-1 border border-slate-200 text-slate-600 text-[13px] font-semibold px-4 py-2.5 rounded-lg hover:bg-slate-50 dark:border-navy-600 dark:hover:bg-navy-700 transition"
            >
              Cancel
            </button>
          </div>
        </Modal>
      )}

      {showApplicantDetail && detailApplicant && (
        <ApplicantDetailDrawer
          applicant={detailApplicant}
          position={positions.find((p) => p.id === detailApplicant.positionId) ?? null}
          onClose={() => {
            setShowApplicantDetail(false);
            setDetailApplicant(null);
          }}
        />
      )}
    </main>
  );
}

/* ── Reusable Modal ──── */

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-navy-900 rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
        <div className="p-5 border-b border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-navy-600 dark:hover:bg-navy-700 transition"
          >
            <XCircle size={16} className="text-slate-500" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

/* ── Applicant Detail Drawer ──── */

function ApplicantDetailDrawer({
  applicant,
  position,
  onClose,
}: {
  applicant: JobApplicant;
  position: RecruitmentPosition | null;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full max-w-md bg-white dark:bg-navy-900 shadow-2xl overflow-y-auto"
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-navy-700/60">
          <div>
            <p className="text-[15px] font-semibold text-slate-800 dark:text-white">
              {applicant.name}
            </p>
            <p className="text-[12px] text-slate-400">{applicant.id}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4 space-y-5">
          <span
            className={`inline-block text-[11px] font-medium px-2.5 py-1 rounded-full ${applicantStatusStyle[applicant.status]}`}
          >
            {applicant.status}
          </span>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Position
            </h4>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 font-medium">
              {position?.jobTitle ?? "Unknown Position"}
            </p>
            <p className="text-[12px] text-slate-400">{applicant.positionId}</p>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Contact
            </h4>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
              <Phone size={14} className="text-slate-400" /> {applicant.phone || "—"}
            </div>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
              <Mail size={14} className="text-slate-400" /> {applicant.email}
            </div>
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Profile
            </h4>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
              <User size={14} className="text-slate-400" />{" "}
              <span className="font-medium">Experience:</span> {applicant.experience}
            </div>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
              <BadgeCheck size={14} className="text-slate-400" />{" "}
              <span className="font-medium">Qualification:</span> {applicant.qualification}
            </div>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
              <Star size={14} className="text-slate-400" />{" "}
              <span className="font-medium">Rating:</span> {applicant.rating}
            </div>
            <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
              <Calendar size={14} className="text-slate-400" />{" "}
              <span className="font-medium">Applied:</span> {applicant.appliedDate}
            </div>
            {applicant.reviewedBy && (
              <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
                <ClipboardCheck size={14} className="text-slate-400" />{" "}
                <span className="font-medium">Reviewed By:</span> {applicant.reviewedBy}
                {applicant.reviewedDate && ` on ${applicant.reviewedDate}`}
              </div>
            )}
            {applicant.interviewDate && (
              <div className="flex items-center gap-2 text-[13px] text-slate-600 dark:text-slate-300">
                <Calendar size={14} className="text-amber-500" />{" "}
                <span className="font-medium">Interview:</span> {applicant.interviewDate} at{" "}
                {applicant.interviewTime} with {applicant.interviewer}
              </div>
            )}
            {applicant.rejectionReason && (
              <div className="flex items-center gap-2 text-[13px] text-rose-600 dark:text-rose-400">
                <AlertCircle size={14} />{" "}
                <span className="font-medium">Rejection Reason:</span>{" "}
                {applicant.rejectionReason}
              </div>
            )}
          </section>

          <section className="space-y-2">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Notes
            </h4>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-navy-800/60 rounded-lg p-3 border border-slate-100 dark:border-navy-700/60">
              {applicant.notes || "No notes recorded."}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ── Positions Tab ──── */

function PositionsTab({
  positions,
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
  selectedPositionId,
  onSelectPosition,
  onAddPosition,
  onEditPosition,
  onDeletePosition,
  onViewPosition,
  hasActiveFilters,
  onClearFilters,
}: {
  positions: RecruitmentPosition[];
  query: string;
  setQuery: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  selectedPositionId: string | null;
  onSelectPosition: (id: string) => void;
  onAddPosition: () => void;
  onEditPosition: (pos: RecruitmentPosition) => void;
  onDeletePosition: (id: string) => void;
  onViewPosition: (pos: RecruitmentPosition) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search positions by title, role, or department..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          {POSITION_STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`shrink-0 text-[12px] px-3 py-1.5 rounded-full border transition-colors ${
                statusFilter === f
                  ? "gold-gradient border-2 border-gold-dark text-navy-950 font-semibold"
                  : "border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800"
              }`}
            >
              {f}
            </button>
          ))}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="shrink-0 flex items-center gap-1 text-[12px] px-2 py-1.5 rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>
        <button
          onClick={onAddPosition}
          className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-2 rounded-lg gold-gradient text-navy-950"
        >
          <Plus size={14} /> New Position
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {positions.map((position) => (
            <div
              key={position.id}
              onClick={() => onSelectPosition(position.id)}
              className={`p-4 cursor-pointer hover:bg-gold/5 dark:hover:bg-navy-700/30 transition-colors ${
                selectedPositionId === position.id ? "bg-gold/10 border-l-4 border-gold-dark" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-[14px] text-slate-800 dark:text-white">
                      {position.jobTitle}
                    </h3>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusStyle[position.status]}`}
                    >
                      {position.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1">
                    {position.id} · {position.role} · {position.department}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
                    <span className="text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-white">
                        {position.positions}
                      </span>{" "}
                      Position{position.positions !== 1 ? "s" : ""}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-slate-800 dark:text-white">
                        {position.applicants}
                      </span>{" "}
                      Applicant{position.applicants !== 1 ? "s" : ""}
                    </span>
                    <span className="text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-blue-600 dark:text-blue-300">
                        {position.shortlisted}
                      </span>{" "}
                      Shortlisted
                    </span>
                    {position.closingDate && (
                      <span className="text-slate-600 dark:text-slate-300">
                        Closes on {position.closingDate}
                      </span>
                    )}
                  </div>
                </div>
                <div className="ml-4 flex gap-1 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewPosition(position);
                    }}
                    className="p-2 hover:bg-slate-100 rounded dark:hover:bg-navy-700 transition-colors"
                    title="View Pipeline"
                  >
                    <Eye size={16} className="text-slate-500" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditPosition(position);
                    }}
                    className="p-2 hover:bg-slate-100 rounded dark:hover:bg-navy-700 transition-colors"
                    title="Edit Position"
                  >
                    <Edit2 size={16} className="text-slate-500" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePosition(position.id);
                    }}
                    className="p-2 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20 transition-colors"
                    title="Delete Position"
                  >
                    <Trash2 size={16} className="text-rose-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {positions.length === 0 && (
            <div className="p-8 text-center text-sm text-slate-400 flex flex-col items-center gap-2">
              <Briefcase size={24} className="text-slate-300" />
              {hasActiveFilters
                ? "No positions match your search or filters."
                : "No recruitment positions yet. Click 'New Position' to create one."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── All Applicants Tab ──── */

function AllApplicantsTab({
  applicants,
  positions,
  query,
  setQuery,
  statusFilter,
  setStatusFilter,
  onViewDetail,
  onMoveToUnderReview,
  onShortlist,
  onAssignInterview,
  onSelect,
  onReject,
  onAddApplicant,
  hasActiveFilters,
  onClearFilters,
}: {
  applicants: JobApplicant[];
  positions: RecruitmentPosition[];
  query: string;
  setQuery: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  onViewDetail: (a: JobApplicant) => void;
  onMoveToUnderReview: (a: JobApplicant) => void;
  onShortlist: (a: JobApplicant) => void;
  onAssignInterview: (a: JobApplicant) => void;
  onSelect: (a: JobApplicant) => void;
  onReject: (a: JobApplicant) => void;
  onAddApplicant: () => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search applicants by name, email, or phone..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-[13px] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold/40"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-slate-400 shrink-0" />
          {APPLICANT_STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`shrink-0 text-[12px] px-3 py-1.5 rounded-full border transition-colors ${
                statusFilter === f
                  ? "gold-gradient border-2 border-gold-dark text-navy-950 font-semibold"
                  : "border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800"
              }`}
            >
              {f}
            </button>
          ))}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="shrink-0 flex items-center gap-1 text-[12px] px-2 py-1.5 rounded-full text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
            >
              <X size={12} /> Clear
            </button>
          )}
        </div>
        <button
          onClick={onAddApplicant}
          className="shrink-0 flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-2 rounded-lg gold-gradient text-navy-950"
        >
          <UserPlus size={14} /> Add Applicant
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-700/60 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-4 py-3 font-medium">Applicant</th>
                <th className="px-4 py-3 font-medium">Position</th>
                <th className="px-4 py-3 font-medium">Experience</th>
                <th className="px-4 py-3 font-medium">Rating</th>
                <th className="px-4 py-3 font-medium">Applied On</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map((applicant) => {
                const pos = positions.find((p) => p.id === applicant.positionId);
                return (
                  <tr
                    key={applicant.id}
                    className="border-b last:border-0 border-slate-50 dark:border-navy-800 hover:bg-slate-50/70 dark:hover:bg-navy-800/40 cursor-pointer transition-colors"
                    onClick={() => onViewDetail(applicant)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full gold-gradient flex items-center justify-center text-navy-950 font-semibold text-[12px] shrink-0">
                          {initials(applicant.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-slate-700 dark:text-slate-100 truncate">
                            {applicant.name}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">{applicant.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">
                      {pos?.jobTitle ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400">
                      {applicant.experience}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-[12px] font-medium text-amber-600 dark:text-amber-400">
                        {applicant.rating}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[13px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {applicant.appliedDate}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${
                          applicantStatusStyle[applicant.status]
                        }`}
                      >
                        {applicant.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div
                        className="flex items-center justify-end gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* Applied → can move to Under Review or Reject */}
                        {applicant.status === "Applied" && (
                          <>
                            <button
                              onClick={() => onMoveToUnderReview(applicant)}
                              className="p-1.5 hover:bg-purple-50 rounded dark:hover:bg-purple-900/20"
                              title="Move to Under Review"
                            >
                              <Clock size={14} className="text-purple-500" />
                            </button>
                            <button
                              onClick={() => onReject(applicant)}
                              className="p-1.5 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20"
                              title="Reject"
                            >
                              <XCircle size={14} className="text-rose-500" />
                            </button>
                          </>
                        )}

                        {/* Under Review → can Shortlist or Reject */}
                        {applicant.status === "Under Review" && (
                          <>
                            <button
                              onClick={() => onShortlist(applicant)}
                              className="p-1.5 hover:bg-blue-50 rounded dark:hover:bg-blue-900/20"
                              title="Shortlist"
                            >
                              <UserCheck size={14} className="text-blue-500" />
                            </button>
                            <button
                              onClick={() => onReject(applicant)}
                              className="p-1.5 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20"
                              title="Reject"
                            >
                              <XCircle size={14} className="text-rose-500" />
                            </button>
                          </>
                        )}

                        {/* Shortlisted → can Schedule Interview or Reject */}
                        {applicant.status === "Shortlisted" && (
                          <>
                            <button
                              onClick={() => onAssignInterview(applicant)}
                              className="p-1.5 hover:bg-amber-50 rounded dark:hover:bg-amber-900/20"
                              title="Schedule Interview"
                            >
                              <Calendar size={14} className="text-amber-500" />
                            </button>
                            <button
                              onClick={() => onReject(applicant)}
                              className="p-1.5 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20"
                              title="Reject"
                            >
                              <XCircle size={14} className="text-rose-500" />
                            </button>
                          </>
                        )}

                        {/* Interview Scheduled → can Select or Reject */}
                        {applicant.status === "Interview Scheduled" && (
                          <>
                            <button
                              onClick={() => onSelect(applicant)}
                              className="p-1.5 hover:bg-emerald-50 rounded dark:hover:bg-emerald-900/20"
                              title="Select Applicant"
                            >
                              <CheckCircle size={14} className="text-emerald-500" />
                            </button>
                            <button
                              onClick={() => onReject(applicant)}
                              className="p-1.5 hover:bg-rose-50 rounded dark:hover:bg-rose-900/20"
                              title="Reject"
                            >
                              <XCircle size={14} className="text-rose-500" />
                            </button>
                          </>
                        )}

                        {/* Selected or Rejected → no actions needed */}

                        <button
                          onClick={() => onViewDetail(applicant)}
                          className="p-1.5 hover:bg-slate-100 rounded dark:hover:bg-navy-700"
                          title="View Details"
                        >
                          <ChevronRight size={14} className="text-slate-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {applicants.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-10 text-center text-[13px] text-slate-400"
                  >
                    {hasActiveFilters
                      ? "No applicants match your search or filters."
                      : "No applicants yet. Click 'Add Applicant' to add one."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── Pipeline Tab ──── */

function PipelineTab({
  positions,
  applicants,
  selectedPositionId,
  onSelectPosition,
}: {
  positions: RecruitmentPosition[];
  applicants: JobApplicant[];
  selectedPositionId: string | null;
  onSelectPosition: (id: string) => void;
}) {
  const activePosition =
    positions.find((p) => p.id === selectedPositionId) ?? positions[0];
  const positionApplicants = applicants.filter(
    (a) => a.positionId === activePosition?.id
  );

  const getFlowStageIndex = (status: string) =>
    APPLICATION_FLOW_STAGES.indexOf(status);

  return (
    <div className="space-y-6">
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-[12px] font-medium text-slate-500 dark:text-slate-400">
            Select Position:
          </span>
          <div className="flex gap-1.5 flex-wrap">
            {positions.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectPosition(p.id)}
                className={`shrink-0 text-[12px] px-3 py-1.5 rounded-full border transition-colors ${
                  activePosition?.id === p.id
                    ? "gold-gradient border-2 border-gold-dark text-navy-950 font-semibold"
                    : "border-slate-200 dark:border-navy-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-800"
                }`}
              >
                {p.jobTitle}
              </button>
            ))}
          </div>
        </div>
      </div>

      {activePosition && (
        <>
          <div className="card p-6 rounded-xl bg-slate-50 dark:bg-navy-800/50 border border-slate-100 dark:border-navy-700/60">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white mb-4">
              {activePosition.jobTitle} — Application Pipeline
            </h3>
            <div className="grid grid-cols-5 gap-3">
              {APPLICATION_FLOW_STAGES.map((stage, idx) => {
                const count = positionApplicants.filter(
                  (a) => a.status === stage
                ).length;
                const isActive = count > 0;
                return (
                  <div key={stage} className="flex flex-col items-center">
                    <div
                      className={`w-full p-3 rounded-lg border-2 text-center transition-all ${
                        isActive
                          ? "border-gold bg-gold/10 dark:bg-gold/5"
                          : "border-slate-200 dark:border-navy-600"
                      }`}
                    >
                      <span
                        className={`text-[24px] font-bold ${
                          isActive
                            ? "text-gold-dark dark:text-gold"
                            : "text-slate-400"
                        }`}
                      >
                        {count}
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-2 text-center">
                      {stage}
                    </span>
                    {idx < APPLICATION_FLOW_STAGES.length - 1 && (
                      <div className="w-full flex justify-center mt-2">
                        <ArrowRight
                          size={16}
                          className="text-slate-300 dark:text-slate-600"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
              {/* Rejected column */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-full p-3 rounded-lg border-2 text-center transition-all ${
                    positionApplicants.filter((a) => a.status === "Rejected").length > 0
                      ? "border-rose-400 bg-rose-50 dark:bg-rose-500/10"
                      : "border-slate-200 dark:border-navy-600"
                  }`}
                >
                  <span
                    className={`text-[24px] font-bold ${
                      positionApplicants.filter((a) => a.status === "Rejected").length > 0
                        ? "text-rose-500"
                        : "text-slate-400"
                    }`}
                  >
                    {positionApplicants.filter((a) => a.status === "Rejected").length}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mt-2 text-center">
                  Rejected
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-[14px] font-semibold text-slate-800 dark:text-white">
              Applicant Progress ({positionApplicants.length})
            </h3>
            {positionApplicants.length === 0 ? (
              <div className="card p-10 text-center">
                <Users size={24} className="text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-500">
                  No applicants for this position yet.
                </p>
              </div>
            ) : (
              positionApplicants.map((applicant) => {
                const currentStageIdx = getFlowStageIndex(applicant.status);
                const isRejected = applicant.status === "Rejected";
                return (
                  <div
                    key={applicant.id}
                    className="border border-slate-100 rounded-lg p-4 dark:border-navy-700/60 hover:border-gold/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full gold-gradient text-[10px] font-bold text-navy-950">
                          {initials(applicant.name)}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                            {applicant.name}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {applicant.appliedDate}
                          </p>
                        </div>
                      </div>
                      {isRejected ? (
                        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
                          <XCircle size={12} />
                          Rejected
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            applicantStatusStyle[applicant.status]
                          }`}
                        >
                          {applicant.status}
                        </span>
                      )}
                    </div>

                    {!isRejected && (
                      <div className="flex items-center gap-1 mt-2">
                        {APPLICATION_FLOW_STAGES.map((stage, idx) => {
                          const isCompleted = idx <= currentStageIdx;
                          const isCurrent = idx === currentStageIdx;
                          return (
                            <div
                              key={stage}
                              className="flex-1 flex flex-col items-center relative"
                            >
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold transition-all ${
                                  isCompleted
                                    ? "gold-gradient text-navy-950"
                                    : "bg-slate-100 text-slate-400 dark:bg-navy-800 dark:text-slate-500"
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle size={14} />
                                ) : (
                                  idx + 1
                                )}
                              </div>
                              <span
                                className={`text-[9px] mt-1 text-center ${
                                  isCurrent
                                    ? "text-gold-dark dark:text-gold font-semibold"
                                    : "text-slate-400"
                                }`}
                              >
                                {stage}
                              </span>
                              {idx < APPLICATION_FLOW_STAGES.length - 1 && (
                                <div
                                  className={`absolute h-0.5 ${
                                    isCompleted
                                      ? "bg-gold"
                                      : "bg-slate-200 dark:bg-navy-700"
                                  }`}
                                  style={{
                                    width: "calc(100% - 16px)",
                                    top: "16px",
                                    left: "calc(50% + 8px)",
                                  }}
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ── Analytics Tab ──── */

function AnalyticsTab({
  applicantStatusBreakdown,
  applicationsByPosition,
  totalApplicants,
}: {
  applicantStatusBreakdown: { status: string; count: number }[];
  applicationsByPosition: { name: string; applicants: number; shortlisted: number }[];
  totalApplicants: number;
}) {
  const pipelineFunnel = useMemo(() => {
    return APPLICATION_FLOW_STAGES.map((stage) => ({
      stage,
      count: applicantStatusBreakdown.find((s) => s.status === stage)?.count ?? 0,
    }));
  }, [applicantStatusBreakdown]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="card p-4 lg:col-span-2">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
          Applicants by Status
        </h3>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={applicantStatusBreakdown}
              margin={{ top: 4, right: 4, left: -18, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="status"
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                }}
              />
              <Bar dataKey="count" fill="#4338CA" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-4">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
          Applicant Distribution
        </h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={applicantStatusBreakdown}
                dataKey="count"
                nameKey="status"
                cx="50%"
                cy="50%"
                innerRadius={42}
                outerRadius={64}
                paddingAngle={2}
              >
                {applicantStatusBreakdown.map((_, idx) => (
                  <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-3 space-y-1.5">
          {applicantStatusBreakdown.map((item, idx) => (
            <div key={item.status} className="flex items-center justify-between text-[12px]">
              <span className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                {item.status}
              </span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-4 lg:col-span-3">
        <h3 className="text-[13px] font-semibold text-slate-700 dark:text-slate-100 mb-2">
          Applications by Position
        </h3>
        <div style={{ height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={applicationsByPosition}
              margin={{ top: 4, right: 4, left: -18, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#94A3B8" }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  fontSize: 12,
                  borderRadius: 8,
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                }}
              />
              <Bar dataKey="applicants" fill="#4338CA" radius={[4, 4, 0, 0]} name="Applicants" />
              <Bar dataKey="shortlisted" fill="#F5B544" radius={[4, 4, 0, 0]} name="Shortlisted" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect, useCallback, type ReactNode } from "react";
import {
  MessageSquareWarning,
  Plus,
  X,
  Search,
  Eye,
  Edit3,
  Trash2,
  AlertTriangle,
  AlertCircle,
  Info,
  Clock,
  Loader2,
  Filter,
  CheckCircle2,
  FileText,
  Play,
  RotateCcw,
  Lock,
  Zap,
  Droplets,
  UtensilsCrossed,
  Sparkles,
  Shirt,
  Shield,
  Stethoscope,
  VolumeX,
  Bug,
  Wrench,
  Wifi,
  Building2,
  UserCheck,
  Calendar,
  ImageIcon,
  Send,
  TrendingUp,
  Camera,
  Mic,
  ChevronRight,
  Link2,
} from "lucide-react";
import Link from "next/link";
import WelcomeHeader from "@/components/dashboard/WelcomeHeader";
import StatCard from "@/components/ui/StatCard";
import EmptyState from "@/components/ui/EmptyState";
import {
  OPS_TICKETS,
  type OpsTicket,
  type OpsTicketPriority,
  type OpsTicketStatus,
} from "@/lib/data/ops-complaint-data";

// ─── Categories ────────────────────────────────────────────────────
const CATEGORIES = [
  { label: "Room Maintenance", icon: <Wrench size={14} /> },
  { label: "Electrical Issues", icon: <Zap size={14} /> },
  { label: "Plumbing Issues", icon: <Droplets size={14} /> },
  { label: "Water Supply", icon: <Droplets size={14} /> },
  { label: "Wi-Fi & Internet", icon: <Wifi size={14} /> },
  { label: "Mess/Food", icon: <UtensilsCrossed size={14} /> },
  { label: "Housekeeping", icon: <Sparkles size={14} /> },
  { label: "Laundry", icon: <Shirt size={14} /> },
  { label: "Security", icon: <Shield size={14} /> },
  { label: "Medical", icon: <Stethoscope size={14} /> },
  { label: "Noise Complaint", icon: <VolumeX size={14} /> },
  { label: "Pest Control", icon: <Bug size={14} /> },
  { label: "General Complaint", icon: <FileText size={14} /> },
];

const DEPARTMENTS = [
  "Maintenance", "Electrical", "Plumbing", "IT Support", "Housekeeping",
  "Security", "Medical", "Mess/Food", "Administration", "Accounts",
];

const STAFF_NAMES = [
  "Rajesh Kumar", "Amit Sharma", "Priya Singh", "Vikram Patel",
  "Sneha Reddy", "Anil Verma", "Neha Gupta", "Sunil Joshi",
];

// ─── Priority Config ───────────────────────────────────────────────
const priorityConfig: Record<OpsTicketPriority, { label: string; color: string; bg: string; icon: ReactNode }> = {
  Low: { label: "Low", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20", icon: <Info size={14} /> },
  Medium: { label: "Medium", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20", icon: <AlertCircle size={14} /> },
  High: { label: "High", color: "text-orange-600 dark:text-orange-400", bg: "bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20", icon: <AlertTriangle size={14} /> },
  Critical: { label: "Critical", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20", icon: <AlertTriangle size={14} /> },
};

const statusConfig: Record<OpsTicketStatus, { label: string; color: string; bg: string }> = {
  Open: { label: "Open", color: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-50 dark:bg-yellow-500/10" },
  "In Progress": { label: "In Progress", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
  Resolved: { label: "Resolved", color: "text-green-600 dark:text-green-400", bg: "bg-green-50 dark:bg-green-500/10" },
  Closed: { label: "Closed", color: "text-gray-600 dark:text-gray-400", bg: "bg-gray-50 dark:bg-gray-500/10" },
  Escalated: { label: "Escalated", color: "text-red-600 dark:text-red-400", bg: "bg-red-50 dark:bg-red-500/10" },
};

const priorityIcons: Record<OpsTicketPriority, ReactNode> = {
  Low: <Info size={14} />,
  Medium: <AlertCircle size={14} />,
  High: <AlertTriangle size={14} />,
  Critical: <AlertTriangle size={14} />,
};

// ─── LocalStorage ──────────────────────────────────────────────────
const STORAGE_KEY = "hostelcore-complaints";

function loadComplaints(): OpsTicket[] {
  if (typeof window === "undefined") return [];
  try {
    const d = localStorage.getItem(STORAGE_KEY);
    if (d) return JSON.parse(d);
  } catch { /* ignore */ }
  return OPS_TICKETS;
}

function saveComplaints(c: OpsTicket[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
}

function generateTicketId(index: number): string {
  return `TKT-${String(index + 1).padStart(3, "0")}`;
}

function getCatIcon(label: string): ReactNode {
  const found = CATEGORIES.find((c) => c.label === label);
  return found ? found.icon : <FileText size={14} />;
}

const fmtDate = (d: string) => {
  const date = new Date(d);
  if (isNaN(date.getTime())) return d;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

const QUICK_LINKS = [
  { label: "Photo Upload", href: "/ops/photo-upload", icon: <Camera size={16} />, description: "Attach visual evidence to tickets." },
  { label: "Voice Complaint", href: "/ops/voice-complaint", icon: <Mic size={16} />, description: "Capture spoken issue reports." },
  { label: "Ticket Priority", href: "/ops/ticket-priority", icon: <AlertTriangle size={16} />, description: "Prioritize high-impact tickets." },
  { label: "Ticket Timeline", href: "/ops/ticket-timeline", icon: <Clock size={16} />, description: "Trace ticket status history." },
  { label: "Escalation", href: "/ops/escalation", icon: <TrendingUp size={16} />, description: "Handle escalated tickets." },
  { label: "Resolution Tracking", href: "/ops/resolution-tracking", icon: <CheckCircle2 size={16} />, description: "Monitor ticket closures." },
  { label: "Service Requests", href: "/ops/service-requests", icon: <FileText size={16} />, description: "Manage service-level requests." },
  { label: "SLA Monitoring", href: "/ops/sla-monitoring", icon: <Link2 size={16} />, description: "Track SLA compliance." },
];

// ─── Main Page ─────────────────────────────────────────────────────
export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<OpsTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "priority">("newest");
  const [showFilters, setShowFilters] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<OpsTicket | null>(null);
  const [selected, setSelected] = useState<OpsTicket | null>(null);

  const [formTitle, setFormTitle] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formCategory, setFormCategory] = useState("General Complaint");
  const [formPriority, setFormPriority] = useState<OpsTicketPriority>("Medium");
  const [formDepartment, setFormDepartment] = useState("");
  const [formStaff, setFormStaff] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { setComplaints(loadComplaints()); setLoading(false); }, []);
  useEffect(() => { if (!loading) saveComplaints(complaints); }, [complaints, loading]);

  const filteredComplaints = complaints
    .filter((c) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!c.title.toLowerCase().includes(q) && !c.ticketId.toLowerCase().includes(q) && !c.category.toLowerCase().includes(q)) return false;
      }
      if (filterPriority !== "ALL" && c.priority !== filterPriority) return false;
      if (filterStatus !== "ALL" && c.status !== filterStatus) return false;
      if (filterCategory !== "ALL" && c.category !== filterCategory) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.updatedOn).getTime() - new Date(a.updatedOn).getTime();
      if (sortBy === "oldest") return new Date(a.updatedOn).getTime() - new Date(b.updatedOn).getTime();
      const order: Record<OpsTicketPriority, number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };
      return order[a.priority] - order[b.priority];
    });

  const openCount = complaints.filter((c) => c.status === "Open").length;
  const inProgressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount = complaints.filter((c) => c.status === "Resolved" || c.status === "Closed").length;
  const criticalCount = complaints.filter((c) => c.priority === "Critical" && c.status !== "Closed").length;
  const escalatedCount = complaints.filter((c) => c.status === "Escalated").length;

  const resetForm = () => {
    setFormTitle(""); setFormDescription(""); setFormCategory("General Complaint");
    setFormPriority("Medium"); setFormDepartment(""); setFormStaff("");
  };

  const openCreate = () => {
    resetForm();
    setEditing(null);
    setShowModal(true);
  };

  const openEdit = (c: OpsTicket) => {
    setEditing(c);
    setFormTitle(c.title);
    setFormDescription(c.lastUpdate);
    setFormCategory(c.category);
    setFormPriority(c.priority);
    setFormDepartment(c.department);
    setFormStaff(c.assignedTo);
    setShowModal(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDescription.trim()) return;
    setSubmitting(true);
    if (editing) {
      setComplaints((prev) => prev.map((c) =>
        c.id === editing.id
          ? { ...c, title: formTitle.trim(), category: formCategory, priority: formPriority, department: formDepartment, assignedTo: formStaff, updatedOn: new Date().toISOString(), lastUpdate: formDescription.trim() }
          : c
      ));
    } else {
      const nc: OpsTicket = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        ticketId: generateTicketId(complaints.length),
        title: formTitle.trim(),
        category: formCategory,
        department: formDepartment || "Unassigned",
        assignedTo: formStaff || "Unassigned",
        priority: formPriority,
        status: "Open",
        slaHours: formPriority === "Critical" ? 6 : formPriority === "High" ? 24 : formPriority === "Medium" ? 48 : 72,
        createdOn: new Date().toISOString(),
        updatedOn: new Date().toISOString(),
        lastUpdate: formDescription.trim(),
        timeline: [{ time: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }), note: "Ticket created.", status: "Open" }],
        photoCount: 0,
        voiceCount: 0,
        escalationLevel: 0,
      };
      setComplaints((prev) => [nc, ...prev]);
    }
    resetForm();
    setShowModal(false);
    setSubmitting(false);
  };

  const changeStatus = useCallback((id: string, status: OpsTicketStatus) => {
    setComplaints((prev) => prev.map((c) => {
      if (c.id !== id) return c;
      const note = status === "In Progress" ? "Started processing." : status === "Resolved" ? "Issue resolved." : status === "Closed" ? "Ticket closed." : status === "Escalated" ? `Escalated to level ${c.escalationLevel + 1}.` : "Ticket reopened.";
      return {
        ...c,
        status,
        escalationLevel: status === "Escalated" ? c.escalationLevel + 1 : c.escalationLevel,
        updatedOn: new Date().toISOString(),
        lastUpdate: note,
        timeline: [...c.timeline, { time: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }), note, status }],
      };
    }));
  }, []);

  const handleDelete = (id: string) => {
    if (!confirm("Delete this ticket?")) return;
    setComplaints((prev) => prev.filter((c) => c.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  // ─── View Ticket ─────────────────────────────────────────────────
  if (selected) {
    const sc = selected;
    const pc = priorityConfig[sc.priority] || priorityConfig.Medium;
    const stc = statusConfig[sc.status] || statusConfig.Open;
    return (
      <main className="flex-1 overflow-y-auto p-5 space-y-5">
        <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-slate-500 text-[13px] hover:text-gold transition-all">← Back to Tickets</button>
        <div className="card p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center text-slate-500">{getCatIcon(sc.category)}</div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[12px] font-mono text-slate-400 bg-slate-50 dark:bg-navy-700 dark:text-slate-500 px-2 py-0.5 rounded">{sc.ticketId}</span>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12px] font-medium border ${pc.bg} ${pc.color}`}>{pc.icon} {pc.label}</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium ${stc.bg} ${stc.color}`}>{stc.label}</span>
                  {sc.escalationLevel > 0 && <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400"><TrendingUp size={12} /> Level {sc.escalationLevel}</span>}
                </div>
                <h2 className="text-lg font-bold text-slate-800 dark:text-white mt-1">{sc.title}</h2>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button onClick={() => openEdit(sc)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-navy-600 text-xs font-medium hover:bg-slate-50 dark:hover:bg-navy-700 transition-all"><Edit3 size={12} /> Edit</button>
              <button onClick={() => handleDelete(sc.id)} className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-500/20 text-red-600 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"><Trash2 size={12} /> Delete</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {sc.status === "Open" && <button onClick={() => { changeStatus(sc.id, "In Progress"); setSelected({ ...sc, status: "In Progress" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 text-xs font-medium border border-blue-200 dark:border-blue-500/20 hover:bg-blue-100 transition-all"><Play size={12} /> Start Progress</button>}
            {sc.status === "In Progress" && <button onClick={() => { changeStatus(sc.id, "Resolved"); setSelected({ ...sc, status: "Resolved" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 dark:bg-green-500/10 text-green-600 text-xs font-medium border border-green-200 dark:border-green-500/20 hover:bg-green-100 transition-all"><CheckCircle2 size={12} /> Resolve</button>}
            {sc.status === "Resolved" && <button onClick={() => { changeStatus(sc.id, "Closed"); setSelected({ ...sc, status: "Closed" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-500/10 text-gray-600 text-xs font-medium border border-gray-200 dark:border-gray-500/20 hover:bg-gray-100 transition-all"><Lock size={12} /> Close</button>}
            <button onClick={() => { changeStatus(sc.id, "Escalated"); setSelected({ ...sc, status: "Escalated", escalationLevel: sc.escalationLevel + 1 }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 dark:bg-red-500/10 text-red-600 text-xs font-medium border border-red-200 dark:border-red-500/20 hover:bg-red-100 transition-all"><TrendingUp size={12} /> Escalate</button>
            {(sc.status === "Closed" || sc.status === "Resolved" || sc.status === "Escalated") && <button onClick={() => { changeStatus(sc.id, "Open"); setSelected({ ...sc, status: "Open" }); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-50 dark:bg-yellow-500/10 text-yellow-600 text-xs font-medium border border-yellow-200 dark:border-yellow-500/20 hover:bg-yellow-100 transition-all"><RotateCcw size={12} /> Reopen</button>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <DetailField icon={<FileText size={14} />} label="Ticket ID" value={sc.ticketId} />
            <DetailField icon={<AlertCircle size={14} />} label="Category" value={sc.category} />
            <DetailField icon={<Building2 size={14} />} label="Department" value={sc.department || "Not assigned"} />
            <DetailField icon={<UserCheck size={14} />} label="Staff" value={sc.assignedTo || "Not assigned"} />
            <DetailField icon={<Clock size={14} />} label="SLA Hours" value={`${sc.slaHours} hrs`} />
            <DetailField icon={<Calendar size={14} />} label="Created" value={fmtDate(sc.createdOn)} />
            <DetailField icon={<Clock size={14} />} label="Updated" value={fmtDate(sc.updatedOn)} />
            <DetailField icon={<ImageIcon size={14} />} label="Attachments" value={`${sc.photoCount} photo · ${sc.voiceCount} voice`} />
          </div>
          <div>
            <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-2">Description / Last Update</h4>
            <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">{sc.lastUpdate}</p>
          </div>
          <div>
            <h4 className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 mb-3">Timeline</h4>
            <div className="space-y-0">
              {sc.timeline.map((t, i) => {
                const ts = statusConfig[t.status] || statusConfig.Open;
                return (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${ts.bg} ring-2 ${ts.color.replace("text-", "ring-")}`} />
                      {i < sc.timeline.length - 1 && <div className="w-px flex-1 bg-slate-200 dark:bg-navy-600" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-[13px] text-slate-700 dark:text-slate-200">{t.note}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] text-slate-400">{t.time}</span>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${ts.bg} ${ts.color}`}>{t.status}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ─── List View ───────────────────────────────────────────────────
  return (
    <main className="flex-1 overflow-y-auto p-5 space-y-5">
      <WelcomeHeader subtitle="HostelCore · Operations · Complaint & Helpdesk" />

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <MessageSquareWarning size={22} className="text-gold" />
            Complaints & Helpdesk
          </h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-1">Manage, track, and resolve resident complaints</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 shadow-lg shadow-gold/20 transition-all"><Plus size={16} /> Create Ticket</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={<AlertCircle size={18} />} iconColor="#B6852A" iconBg="#FBF1DD" label="Open" value={String(openCount)} delta="Awaiting action" deltaTone="neutral" />
        <StatCard icon={<Clock size={18} />} iconColor="#2563EB" iconBg="#DBEAFE" label="In Progress" value={String(inProgressCount)} delta="Active" deltaTone="neutral" />
        <StatCard icon={<CheckCircle2 size={18} />} iconColor="#059669" iconBg="#E6F7EF" label="Resolved" value={String(resolvedCount)} delta="Closed successfully" deltaTone="up" />
        <StatCard icon={<AlertTriangle size={18} />} iconColor="#DC2626" iconBg="#FEE2E2" label="Critical / Escalated" value={String(criticalCount + escalatedCount)} delta="Needs attention" deltaTone="down" />
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search tickets..." className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 px-3 h-9 rounded-lg border text-xs font-medium transition-all ${showFilters ? "bg-gold/10 border-gold text-gold" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:bg-slate-50"}`}><Filter size={14} /> Filters</button>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-gold/50">
            <option value="newest">Newest</option><option value="oldest">Oldest</option><option value="priority">Priority</option>
          </select>
        </div>
        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
              <option value="ALL">All Priorities</option>
              <option value="Critical">Critical</option><option value="High">High</option><option value="Medium">Medium</option><option value="Low">Low</option>
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
              <option value="ALL">All Statuses</option>
              <option value="Open">Open</option><option value="In Progress">In Progress</option><option value="Resolved">Resolved</option><option value="Closed">Closed</option><option value="Escalated">Escalated</option>
            </select>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="h-9 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-xs focus:outline-none focus:ring-2 focus:ring-gold/50">
              <option value="ALL">All Categories</option>
              {CATEGORIES.map((c) => <option key={c.label} value={c.label}>{c.label}</option>)}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center py-16"><Loader2 size={24} className="animate-spin text-gold" /></div>
      ) : filteredComplaints.length === 0 ? (
        <EmptyState
          icon={<MessageSquareWarning size={22} />}
          title="No tickets found"
          description="No complaints match the current filters. Try adjusting your search or create a new ticket."
          action={<button onClick={openCreate} className="mt-2 px-4 py-2 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 transition-all"><Plus size={14} className="inline mr-1" /> Create Ticket</button>}
        />
      ) : (
        <section className="card overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-navy-700/60">
            <h2 className="text-[15px] font-semibold text-slate-800 dark:text-white">Tickets</h2>
            <p className="mt-0.5 text-[12px] text-slate-500 dark:text-slate-400">{filteredComplaints.length} of {complaints.length} tickets</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 dark:bg-navy-800/70">
                <tr className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className="px-4 py-3 font-semibold">Ticket</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Department</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">SLA</th>
                  <th className="px-4 py-3 font-semibold">Updated</th>
                  <th className="px-4 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
                {filteredComplaints.map((c) => {
                  const pc = priorityConfig[c.priority] || priorityConfig.Medium;
                  const stc = statusConfig[c.status] || statusConfig.Open;
                  return (
                    <tr key={c.id} className="text-[12px] text-slate-600 hover:bg-gold/5 dark:text-slate-300 dark:hover:bg-navy-700/30 transition cursor-pointer" onClick={() => setSelected(c)}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-navy-700 flex items-center justify-center shrink-0 text-slate-500">{getCatIcon(c.category)}</div>
                          <div>
                            <p className="font-semibold text-slate-700 dark:text-slate-100 truncate max-w-[220px]">{c.title}</p>
                            <p className="text-[11px] font-mono text-slate-400">{c.ticketId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-500">{c.category}</td>
                      <td className="px-4 py-3 text-slate-500">{c.department}</td>
                      <td className="px-4 py-3"><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${pc.bg} ${pc.color}`}>{pc.icon} {pc.label}</span></td>
                      <td className="px-4 py-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${stc.bg} ${stc.color}`}>{stc.label}</span></td>
                      <td className="px-4 py-3 text-slate-500">{c.slaHours}h</td>
                      <td className="px-4 py-3 text-slate-500">{fmtDate(c.updatedOn)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 justify-end">
                          <button onClick={(e) => { e.stopPropagation(); setSelected(c); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all"><Eye size={14} /></button>
                          <button onClick={(e) => { e.stopPropagation(); openEdit(c); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-gold hover:bg-gold/10 transition-all"><Edit3 size={14} /></button>
                          <button onClick={(e) => { e.stopPropagation(); handleDelete(c.id); }} className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ─── Quick Links ──────────────────────────────────────────── */}
      <section>
        <h3 className="text-[15px] font-semibold text-slate-800 dark:text-white mb-4">Complaint & Helpdesk Modules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUICK_LINKS.map((link, i) => (
            <Link key={i} href={link.href} className="flex items-center gap-3 p-4 rounded-xl border border-slate-100 dark:border-navy-700/60 hover:border-gold/50 dark:hover:border-gold/50 hover:shadow-sm transition-all group">
              <div className="w-9 h-9 rounded-lg gold-gradient/10 flex items-center justify-center shrink-0 text-navy-950 dark:text-white">{link.icon}</div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200 group-hover:text-gold transition-colors">{link.label}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">{link.description}</p>
              </div>
              <ChevronRight size={14} className="shrink-0 text-slate-300 group-hover:text-gold transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      <div className="text-center text-[12px] text-slate-400 dark:text-slate-500 pt-2 pb-1">
        {complaints.length} total tickets | Complaint & Helpdesk Module · Part of HostelCore Operations
      </div>

      {/* ─── Create/Edit Modal ────────────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white dark:bg-navy-900 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-navy-700/60">
              <h3 className="text-[15px] font-bold text-slate-800 dark:text-white">{editing ? `Edit Ticket ${editing.ticketId}` : "Create New Ticket"}</h3>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-700"><X size={16} /></button>
            </div>
            <form onSubmit={handleCreate} className="p-5 space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Title <span className="text-red-500">*</span></label>
                <input type="text" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="Brief title" required className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold" />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Description <span className="text-red-500">*</span></label>
                <textarea value={formDescription} onChange={(e) => setFormDescription(e.target.value)} placeholder="Describe in detail" required rows={3} className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold resize-none" />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-40 overflow-y-auto p-2 rounded-lg border border-slate-200 dark:border-navy-600">
                  {CATEGORIES.map((cat) => (
                    <button key={cat.label} type="button" onClick={() => setFormCategory(cat.label)} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${formCategory === cat.label ? "bg-gold/10 border-gold text-gold" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:border-slate-300"}`}>
                      {getCatIcon(cat.label)} {cat.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Priority</label>
                <div className="flex flex-wrap gap-2">
                  {(["Low", "Medium", "High", "Critical"] as const).map((p) => {
                    const cfg = priorityConfig[p];
                    return (
                      <button key={p} type="button" onClick={() => setFormPriority(p)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all ${formPriority === p ? cfg.bg + " ring-2 ring-offset-1" : "border-slate-200 dark:border-navy-600 text-slate-500 hover:border-slate-300"}`}>
                        {priorityIcons[p]} {cfg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Department</label>
                  <select value={formDepartment} onChange={(e) => setFormDepartment(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold">
                    <option value="">Select department</option>
                    {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-slate-600 mb-1.5">Staff</label>
                  <select value={formStaff} onChange={(e) => setFormStaff(e.target.value)} className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-navy-600 bg-white dark:bg-navy-800 text-[13px] focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold">
                    <option value="">Select staff</option>
                    {STAFF_NAMES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-navy-600 text-sm font-medium hover:bg-slate-50 dark:hover:bg-navy-700 transition-all">Cancel</button>
                <button type="submit" disabled={submitting || !formTitle.trim() || !formDescription.trim()} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-navy-950 text-sm font-semibold hover:bg-gold/90 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-gold/20">
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {submitting ? "Saving..." : editing ? "Update Ticket" : "Submit Ticket"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function DetailField({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <div className="mt-0.5 text-slate-400 dark:text-slate-500">{icon}</div>
      <div>
        <p className="text-[11px] text-slate-400 dark:text-slate-500">{label}</p>
        <p className="text-[13px] font-medium text-slate-700 dark:text-slate-200">{value}</p>
      </div>
    </div>
  );
}

